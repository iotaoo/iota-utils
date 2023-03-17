// ./`rollup.config.js`
import babel from "@rollup/plugin-babel";
import commonjs from "rollup-plugin-commonjs";
import sourceMaps from "rollup-plugin-sourcemaps";
import resolve from "@rollup/plugin-node-resolve";
import typescript from "rollup-plugin-typescript2";

export default {
  input: "./src/main.ts",

  output: [
    {
      format: "cjs",
      file: "lib/bundle.cjs.js",
      sourcemap: true,
    },
    {
      format: "es",
      file: "lib/bundle.esm.js",
      sourcemap: true,
    },
  ],

  plugins: [
    resolve({
      // 将自定义选项传递给解析插件
      customResolveOptions: {
        moduleDirectory: "node_modules",
      },
    }),
    commonjs(),
    typescript(),
    sourceMaps(),
    babel({
      runtimeHelpers: true,
      // 只转换源代码，不运行外部依赖
      exclude: "node_modules/**",
      babelHelpers: "bundled",
    }),
  ],
};
