import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";

const workspaceId = createHash("sha256").update(process.cwd()).digest("hex").slice(0, 16);

export const testTokensPath = join(tmpdir(), `costa-rica-breeze-${workspaceId}-test-tokens.json`);
