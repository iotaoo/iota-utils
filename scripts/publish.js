#!/usr/bin/env node

import { execSync } from "child_process";
import fs from "fs";

// 检查是否在项目根目录
if (!fs.existsSync("package.json")) {
  console.error("Error: package.json not found. Please run this script in the project root directory.");
  process.exit(1);
}

// 读取 package.json
const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
const currentVersion = packageJson.version;
const packageName = packageJson.name;

console.log(`📦 ${packageName} Release Script`);
console.log("=".repeat(40));
console.log(`Current version: ${currentVersion}`);
console.log("");

// 检查代码是否有更新
function checkCodeUpdates() {
  console.log("🔍 Checking for code updates...");
  try {
    const status = execSync("git status --porcelain", { encoding: "utf8" }).trim();
    if (status) {
      console.log("❌ Uncommitted changes found:");
      console.log(status);
      console.log("Please commit or stash changes before releasing.");
      process.exit(1);
    }
    console.log("✅ No uncommitted changes.");
  } catch (error) {
    console.error("❌ Error checking git status:", error.message);
    process.exit(1);
  }
}

// 检查 npm 是否登录
function checkNpmLogin() {
  console.log("🔍 Checking npm login status...");
  try {
    const username = execSync("npm whoami", { encoding: "utf8" }).trim();
    console.log(`✅ Logged in to npm as: ${username}`);
  } catch (error) {
    console.error("❌ Not logged in to npm. Please run npm login.");
    process.exit(1);
  }
}

// 显示当前仓库版本
function showRepoVersion() {
  console.log("🔍 Checking repository version...");
  try {
    const latestTag = execSync('git describe --tags --abbrev=0 2>/dev/null || echo "No tags found"', {
      encoding: "utf8",
    }).trim();
    console.log(`Repository latest tag: ${latestTag}`);
  } catch (error) {
    console.log("⚠️  No git tags found.");
  }
}

// 选择版本升级类型
function selectVersionType() {
  return new Promise((resolve) => {
    console.log("");
    console.log("📈 Select version upgrade type:");
    console.log("1. Patch (0.0.x) - Bug fixes, backward compatible");
    console.log("2. Minor (0.x.0) - New features, backward compatible");
    console.log("3. Major (x.0.0) - Breaking changes");
    console.log("");

    process.stdout.write("Enter your choice (1-3): ");
    process.stdin.resume();
    process.stdin.setEncoding("utf8");

    process.stdin.on("data", (input) => {
      const choice = input.trim();
      process.stdin.pause();

      switch (choice) {
        case "1":
          resolve("patch");
          break;
        case "2":
          resolve("minor");
          break;
        case "3":
          resolve("major");
          break;
        default:
          console.error("❌ Invalid choice. Please enter 1, 2, or 3.");
          process.exit(1);
      }
    });
  });
}

// 升级版本
function upgradeVersion(type) {
  console.log(`📈 Upgrading version (${type})...`);
  try {
    execSync(`npm version ${type}`, { stdio: "inherit" });
    console.log("✅ Version upgraded successfully.");
  } catch (error) {
    console.error("❌ Error upgrading version:", error.message);
    process.exit(1);
  }
}

// 清理构建产物
function cleanBuild() {
  console.log("🧹 Cleaning previous build...");
  try {
    execSync("rm -rf lib", { stdio: "inherit" });
    console.log("✅ Clean completed successfully.");
  } catch (error) {
    console.error("❌ Error cleaning build:", error.message);
    process.exit(1);
  }
}

// 构建项目
function buildProject() {
  console.log("🔨 Building project...");
  try {
    execSync("npm run build:prod", { stdio: "inherit" });
    console.log("✅ Build completed successfully.");
  } catch (error) {
    console.error("❌ Build failed:", error.message);
    process.exit(1);
  }
}

// 检查构建产物
function checkBuildOutput() {
  console.log("🔍 Checking build output...");
  const libDir = "lib";
  const esDir = `${libDir}/es`;
  const cjsDir = `${libDir}/cjs`;
  
  if (!fs.existsSync(libDir)) {
    console.error("❌ Build output directory not found: lib");
    process.exit(1);
  }
  
  if (!fs.existsSync(esDir)) {
    console.error("❌ ES module output directory not found: lib/es");
    process.exit(1);
  }
  
  if (!fs.existsSync(cjsDir)) {
    console.error("❌ CommonJS output directory not found: lib/cjs");
    process.exit(1);
  }
  
  if (!fs.existsSync(`${esDir}/index.js`)) {
    console.error("❌ Main entry file not found: lib/es/index.js");
    process.exit(1);
  }
  
  if (!fs.existsSync(`${esDir}/index.d.ts`)) {
    console.error("❌ Type definitions not found: lib/es/index.d.ts");
    process.exit(1);
  }
  
  console.log("✅ Build output is valid.");
}

// 发布到 npm
function publishToNpm() {
  console.log("📤 Publishing to npm...");
  try {
    execSync("npm publish", { stdio: "inherit" });
    console.log("✅ Published to npm successfully.");
  } catch (error) {
    console.error("❌ Publish failed:", error.message);
    process.exit(1);
  }
}

// 显示远程包版本
function showRemoteVersion() {
  console.log("🔍 Checking remote package version...");
  try {
    const version = execSync(`npm show ${packageName} version`, { encoding: "utf8" }).trim();
    console.log(`✅ Remote package version: ${version}`);
  } catch (error) {
    console.log("⚠️  Could not check remote package version.");
  }
}

// 推送 git tag
function pushGitTag() {
  console.log("📤 Pushing git tags...");
  try {
    execSync("git push origin --tags", { stdio: "inherit" });
    console.log("✅ Git tags pushed successfully.");
  } catch (error) {
    console.error("❌ Error pushing git tags:", error.message);
    process.exit(1);
  }
}

// 主流程
async function main() {
  try {
    checkCodeUpdates();
    console.log("");

    checkNpmLogin();
    console.log("");

    showRepoVersion();
    console.log("");

    const versionType = await selectVersionType();
    console.log("");

    upgradeVersion(versionType);
    console.log("");

    cleanBuild();
    console.log("");

    buildProject();
    console.log("");

    checkBuildOutput();
    console.log("");

    publishToNpm();
    console.log("");

    pushGitTag();
    console.log("");

    showRemoteVersion();
    console.log("");

    console.log("🎉 Release completed successfully!");
  } catch (error) {
    console.error("❌ Release failed:", error.message);
    process.exit(1);
  }
}

main();
