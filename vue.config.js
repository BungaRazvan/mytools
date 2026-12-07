const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  lintOnSave: false,
  transpileDependencies: true,
  pluginOptions: {
    electronBuilder: {
      externals: ["@sentry/electron"],
      preload: "src/lib/electron/preload.js",
      mainProcessTypeCheck: false,
      chainWebpackMainProcess: (config) => {
        const existingExternals = config.get("externals") || [];
        config.externals([
          ...(Array.isArray(existingExternals)
            ? existingExternals
            : [existingExternals]),
          (context, request, callback) => {
            // Externalize all @sentry/* packages (including @sentry/electron/main)
            // so Webpack 4 doesn't try to parse ES2020 syntax (`?.`, `??`) inside node_modules
            if (request && request.startsWith("@sentry/")) {
              return callback(null, `commonjs ${request}`);
            }

            if (request && request.startsWith("node:")) {
              return callback(null, `commonjs ${request.slice(5)}`);
            }

            callback();
          },
        ]);
      },
      builderOptions: {
        productName: "MyTools",
        appId: "e080f96c-d23f-11ed-afa1-0242ac120002",
        win: {
          target: ["nsis"],
          icon: "src/assets/img/icon310x310.ico",
          extraFiles: [
            {
              from: "dist_python/star_rail_items/",
              to: "./resources/scripts/star_rail_items",
            },
            {
              from: "public/data/",
              to: "./resources/data",
            },
          ],
        },
        nsis: {
          installerIcon: "src/assets/img/icon310x310.ico",
          uninstallerIcon: "src/assets/img/icon310x310.ico",
          oneClick: false,
          allowToChangeInstallationDirectory: true,
          createDesktopShortcut: true,
        },
        extraResources: [{ from: "./src/assets/img/", to: "./img/" }],
      },
    },
  },
});
