# battleships
A 2-player battleships game for the web

## Releases

Publishing a GitHub release builds both Docker images and pushes them to Docker Hub
as `marcmrt/battleships-{server,client}` tagged with the release tag plus `latest`.

The client is built against the repo variable `VITE_SERVER_BASE_URL`, read at build
time (Settings -> Secrets and variables -> Actions -> Variables). Set it to the URL
where the API is reachable before publishing a release.

On `workflow_dispatch` runs only `latest` is pushed (the ref is a branch, so the
tag ref yields nothing).
