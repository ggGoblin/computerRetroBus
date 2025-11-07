
{ pkgs, ... }: {
  # To learn more about how to use Nix to configure your environment
  # see: https://developers.google.com/idx/guides/customize-idx-env

  # Which nixpkgs channel to use.
  channel = "unstable";

  packages = []; # We will install packages manually

  idx = {
    extensions = [
      "Vue.volar",
      "dbaeumer.vscode-eslint"
    ];

    previews = {
      enable = true;
      previews = {
        web = {
          command = ["npm" "run" "dev" "--" "--port" "$PORT"];
          manager = "web";
        };
      };
    };

    workspace = {
      # Runs when a workspace is first created or rebuilt.
      onCreate = {
        # Manually install a specific nodejs version to bypass caching issues.
        install-node = "nix-env -iA nixpkgs.nodejs_22";
        npm-install = "npm install";
      };
    };
  };
}
