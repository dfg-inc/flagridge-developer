import { join } from "node:path";

export const PLUGINS = [
  {
    id: "flagridge-developer",
    title: "Flagridge Developer",
    src: "plugins/developer",
    role: "developer",
    requiredSkills: [
      "implement-work-package",
      "resume-work-package",
      "resume-work",
      "developer-status",
      "git-status",
      "connect-git",
      "prepare-git-delivery",
      "commit-approved-changes",
      "publish-branch",
      "create-merge-request",
      "check-delivery-status",
      "local-workflow",
    ],
    helpCommands: [["developer", "--help"]],
  },
];

export const PLUGIN_ZIP_FILES = PLUGINS.map((p) => `${p.id}.zip`);
export const MANIFEST_CONTRACT = "flagridge.claude-plugins.manifest";

export function distClaudePluginsDir(root, version) {
  return join(root, "dist", "claude-plugins", version);
}

export function repoClaudePluginsDir(root) {
  return join(root, "claude-plugins");
}
