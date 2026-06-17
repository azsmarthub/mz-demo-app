# mz-demo-app — MZPanel container build-from-git demo

A tiny Node HTTP server (no deps). Build it on MZPanel:
**Apps → Containers → Build from git** → this repo → builds the Dockerfile (or Nixpacks if you delete it).

- `GREETING` env var changes the page text — try the **Env** tab.
- Push a commit (e.g. bump v1→v2 in `server.js`) then **Rebuild** + **Rollback** to test releases.
