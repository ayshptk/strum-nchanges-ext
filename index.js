export default {
  id: "github.ext",
  name: "GitHub Dependency Extension",
  version: "0.1.0",
  description: "Loaded from a GitHub repository dependency without vendoring",
  routes: {
    "GET /ping": () =>
      Response.json({
        extension: "github.ext",
        source: "github-dependency",
        version: "v1",
      }),
  },
  commands: {
    "/github-ping": {
      description: "Ping the GitHub dependency extension",
      run: (args) => ({ source: "github-dependency", args, version: "v1" }),
    },
  },
};
