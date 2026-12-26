---
name: forgejo-builds
description: Configure, dispatch and inspect builds in Forgejo Actions.
---

Inspect the current branch and .forgejo/workflows before dispatch. Check that Actions is enabled, the selected runner is online, and its runs-on label matches. Use the repository's Actions tab to start a workflow and read its job logs. On an Intagri developer Mac, list workflows with `~/.local/bin/intagri-ci workflows REPO --ref BRANCH`, start one with `~/.local/bin/intagri-ci run REPO WORKFLOW --ref BRANCH`, and check its status with `~/.local/bin/intagri-ci runs REPO`.

Retain the project's build host, tools, signing identity, caches, and release destinations when editing CI. Check the recorded source revision and verify package receipts and signatures before promotion. Keep credentials in the project's configured secret store.
