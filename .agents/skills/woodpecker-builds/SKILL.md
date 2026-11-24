---
name: woodpecker-builds
description: Create, update, run and trace a Woodpecker build for a Forgejo repository. Use for workflow changes, build retries, artifact staging and release verification.
---

# Build and update a project

1. Inspect the Git remotes, current branch, package versions, build scripts and existing CI files. Identify which workflow builds the requested artifact and which job publishes it. On Dainvo Desktop, Woodpecker owns release builds and stages signed drafts to Forgejo and GitHub. Dainvo PDF and PDFium have separate release toolchains.
2. Run `woodpecker-cli info` and `woodpecker-cli repo ls` in the configured CLI context. Activate a new project through Woodpecker's **Add repository** page using its Forgejo identity. Check the webhook and available runner labels.
3. Create or edit a workflow in `.woodpecker/`. Call the project's existing build and test commands. Select a runner that provides the target OS, architecture and native dependencies. Use the Docker backend for Linux builds and the native Apple silicon agent for macOS packages. Reuse project-scoped caches. Configure signing and upload secrets in the CI secret store.
4. Lint with `woodpecker-cli lint .woodpecker/` and run the affected package checks. For an update, commit the workflow and source changes and push the intended revision under the repository's Git policy. Compare `git rev-parse HEAD` with the Forgejo branch tip before dispatch.
5. Dispatch a manual workflow with `woodpecker-cli pipeline create --branch BRANCH --workflow WORKFLOW OWNER/REPO`. Inspect the returned run using `woodpecker-cli pipeline show OWNER/REPO NUMBER`, `woodpecker-cli pipeline ps OWNER/REPO NUMBER`, and `woodpecker-cli pipeline log show OWNER/REPO NUMBER STEP`. To build a new revision, create a fresh run from the updated branch.
6. Verify the recorded commit, package version, architecture, signature and destination assets before reporting success. Dainvo Desktop records the staging pipeline as `build-NUMBER` on the Forgejo source commit. Check the signed assets and receipts on both private drafts before an authorized public release.

Consult the repository's release guide for its signing identities, updater feeds, and promotion procedure. Dainvo Desktop also carries the `woodpecker-ci` operations runbook.
