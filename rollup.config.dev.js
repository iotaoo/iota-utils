import baseConfig from "./rollup.config.js";
import livereload from "rollup-plugin-livereload";
import serve from "rollup-plugin-serve";

export default {
  ...baseConfig,
  plugins: [
    ...baseConfig.plugins,
    livereload(),
    serve({
      open: true,
      port: 10801,
      contentBase: ["", "./public"],
    }),
  ],
};
