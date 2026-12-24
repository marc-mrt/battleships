{
  description = "battleships: development shell";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }: {
    devShells = nixpkgs.lib.genAttrs [ "x86_64-linux" ] (system:
      let
        pkgs = nixpkgs.legacyPackages.${system};
        # The exact version of package.json's engines.pnpm: bump them together.
        # New hash: nix store prefetch-file <url>
        pnpm = pkgs.stdenvNoCC.mkDerivation (finalAttrs: {
          pname = "pnpm";
          version = "12.26.0";
          src = pkgs.fetchurl {
            url = "https://registry.npmjs.org/@pnpm/exe.linux-x64/-/exe.linux-x64-${finalAttrs.version}.tgz";
            hash = "sha256-Zy9oQsxn8hQbHUUvRW2NyyYtCR5Gca+qPGEmZ4BuVM4=";
          };
          nativeBuildInputs = [ pkgs.autoPatchelfHook ];
          buildInputs = [ pkgs.stdenv.cc.cc.lib ];
          installPhase = "install -Dm755 pnpm $out/bin/pnpm";
        });
      in {
        default = pkgs.mkShellNoCC {
          packages = [
            pkgs.nodejs_24
            pnpm
          ];
        };
      });
  };
}
