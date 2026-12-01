module.exports = (api) => {
  const config = require("@wordpress/babel-preset-default")(api);
  let found = false;

  config.plugins = config.plugins.map((plugin) => {
    if (
      Array.isArray(plugin) &&
      String(plugin[0]).includes("plugin-transform-react-jsx")
    ) {
      found = true;
      return [
        plugin[0],
        {
          runtime: "classic",
          pragma: "wp.element.createElement",
          pragmaFrag: "wp.element.Fragment",
        },
      ];
    }

    return plugin;
  });

  if (!found) {
    throw new Error("plugin-transform-react-jsx not found in @wordpress/babel-preset-default");
  }

  return config;
};
