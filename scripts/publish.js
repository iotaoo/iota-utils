#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import readline from 'readline';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packagePath = path.join(__dirname, '../package.json');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// 解析版本号并增加最后一位
function incrementVersion(version) {
  const parts = version.split('.');
  parts[2] = parseInt(parts[2]) + 1;
  return parts.join('.');
}

// 验证版本号格式
function isValidVersion(version) {
  return /^\d+\.\d+\.\d+$/.test(version);
}

async function publish() {
  const currentVersion = packageJson.version;
  console.log(`Current version: ${currentVersion}`);
  
  let selectedVersion = '';
  
  try {
    // 检查是否有未提交的更改
    try {
      execSync('git diff --quiet && git diff --staged --quiet');
    } catch (e) {
      console.error('\x1b[31m%s\x1b[0m', '错误: 有未提交的更改，请先提交或存储您的更改。');
      process.exit(1);
    }

    // 获取新版本号
    const newVersion = await new Promise((resolve) => {
      rl.question(`Enter new version (press Enter for ${incrementVersion(currentVersion)}): `, (input) => {
        const version = input.trim() || incrementVersion(currentVersion);
        if (!isValidVersion(version)) {
          console.error('\x1b[31m%s\x1b[0m', '错误: 版本号格式无效，请使用 x.x.x 格式');
          rl.close();
          process.exit(1);
        }
        resolve(version);
      });
    });

    // 检查标签是否已存在，如果已存在则自动递增版本号直到找到可用的
    let finalVersion = newVersion;
    while (true) {
      let exists = false;
      try {
        const list = execSync(`git tag --list v${finalVersion}`, {
          stdio: ['pipe', 'pipe', 'ignore']
        }).toString().trim();
        exists = !!list;
      } catch (e) {
        // git 不可用或者命令失败时跳出循环，后续步骤会报错
        break;
      }
      if (!exists) break;
      const bumped = incrementVersion(finalVersion);
      console.warn('\x1b[33m%s\x1b[0m', `版本 ${finalVersion} 的标签已存在，自动升级到 ${bumped}`);
      finalVersion = bumped;
    }

    if (finalVersion !== newVersion) {
      console.log('\x1b[36m%s\x1b[0m', `使用新的版本号 ${finalVersion}`);
    }
    
    selectedVersion = finalVersion;
    
    console.log('\x1b[36m%s\x1b[0m', `\n正在发布版本 ${selectedVersion}...`);

    // 执行生产构建
    console.log('\x1b[36m%s\x1b[0m', '\n1. 执行生产构建...');
    execSync('npm run build:prod', { stdio: 'inherit' });

    // 发布到 npm（先发布，确保成功后再修改本地文件）
    console.log('\x1b[36m%s\x1b[0m', '\n2. 发布到 npm...');
    execSync('npm publish', { stdio: 'inherit' });
    
    console.log('\x1b[32m%s\x1b[0m', `\n✨ 成功发布版本 ${selectedVersion}！`);
    
    // 发布成功后，才开始修改本地文件和 git 操作
    // 更新 package.json 到发布版本
    packageJson.version = selectedVersion;
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');
    
    console.log('\x1b[36m%s\x1b[0m', '\n3. 提交版本更新...');
    execSync('git add package.json');
    execSync(`git commit -m "chore: release v${selectedVersion}"`);
    
    // 创建标签
    console.log('\x1b[36m%s\x1b[0m', '\n4. 创建 Git 标签...');
    execSync(`git tag v${selectedVersion}`);
    
    // 推送到远程仓库
    console.log('\x1b[36m%s\x1b[0m', '\n5. 推送到远程仓库...');
    execSync('git push');
    execSync('git push --tags');
    
    // 发布成功后，自动递增版本号为下次发布做准备
    const nextVersion = incrementVersion(selectedVersion);
    packageJson.version = nextVersion;
    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');
    
    console.log('\x1b[36m%s\x1b[0m', `\n6. 递增版本号到 ${nextVersion}...`);
    execSync('git add package.json');
    execSync(`git commit -m "chore: bump version to ${nextVersion}"`);
    execSync('git push');
    
    console.log('\x1b[32m%s\x1b[0m', `\n🎉 版本 ${selectedVersion} 发布完成，下次发布将使用 ${nextVersion}！`);
  } catch (error) {
    console.error('\x1b[31m%s\x1b[0m', '\n发布失败：', error.message);
    // 发布失败时，不进行任何文件修改操作，确保本地状态不变
    console.log('\x1b[33m%s\x1b[0m', '本地文件和 git 状态保持不变，请修复问题后重试。');
    process.exit(1);
  } finally {
    rl.close();
  }
}

publish();
