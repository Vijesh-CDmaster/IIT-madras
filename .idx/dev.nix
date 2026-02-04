{ pkgs }:

let
  pythonEnv = pkgs.python311.withPackages (ps: with ps; [
    pip
    uv  icorn
    fastapi
    opencv-python
    ultralytics
  ]);
in

{
  channel = "stable-24.11";

packages = [
  pkgs.python311
  pkgs.python311Packages.pip
  pkgs.python311Packages.virtualenv

  pkgs.xorg.libxcb
  pkgs.xorg.libX11
  pkgs.xorg.libXrandr
  pkgs.xorg.libXcursor
  pkgs.xorg.libXinerama
  pkgs.xorg.libXi

  pkgs.glib
  pkgs.zlib
  pkgs.openssl
];

  env = {};

  services.firebase.emulators = {
    detect = false;
    projectId = "demo-app";
    services = ["auth" "firestore"];
  };

  idx = {
    extensions = [
      # VS Code extensions if needed
    ];

    workspace = {
      onCreate = {
        default.openFiles = [
          "src/app/page.tsx"
        ];
      };
    };

    previews = {
      enable = true;
      previews = {
        web = {
          command = ["npm" "run" "dev" "--" "--port" "$PORT" "--hostname" "0.0.0.0"];
          manager = "web";
        };
      };
    };
  };
}
