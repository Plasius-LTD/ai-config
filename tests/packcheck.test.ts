import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it, vi } from "vitest";

const verifier = fileURLToPath(new URL("../scripts/verify-public-package.cjs", import.meta.url));

function withPackage(files: string[], run: (cwd: string) => void) {
  // Unix paths may contain literal quotes. Keep the equivalent space-path case
  // on Windows, where a double quote cannot be part of a filename.
  const name = process.platform === "win32" ? "pack check space-" : 'pack check " quote-';
  const cwd = mkdtempSync(join(tmpdir(), name));
  try {
    writeFileSync(join(cwd, "package.json"), JSON.stringify({
      name: "packcheck-fixture",
      version: "1.0.0",
      files,
      scripts: { prepare: "node -e \"process.exit(27)\"" },
    }));
    for (const dir of files) {
      mkdirSync(join(cwd, dir), { recursive: true });
      writeFileSync(join(cwd, dir, "index.js"), "export const example = 1;");
    }
    run(cwd);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

function check(cwd: string) {
  return spawnSync(process.execPath, [verifier], {
    cwd,
    encoding: "utf8",
    timeout: 10_000,
  });
}

it("packchecks the actual package from a cwd containing spaces (and quotes on Unix), ignoring lifecycle scripts", () => {
  withPackage(["src"], cwd => {
    const result = check(cwd);
    expect(result.error).toBeUndefined();
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("Public package check passed.");
  });
});

it("still rejects a private runtime path in the packed archive", () => {
  withPackage(["src", "frontend"], cwd => {
    const result = check(cwd);
    expect(result.error).toBeUndefined();
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("Forbidden publish paths found");
    expect(result.stderr).toContain("frontend/index.js");
  });
});

// Exercise the same verifier function in the coverage worker; CLI is tested
// separately above with real subprocesses to preserve its public behavior.
import { main } from "../scripts/verify-public-package.cjs";

it("exercises actual source inspection with the same cwd and excludes only existing generated paths", () => {
  const log = vi.spyOn(console, "log").mockImplementation(() => {});
  const error = vi.spyOn(console, "error").mockImplementation(() => {});
  try {
    withPackage(["src"], cwd => {
      mkdirSync(join(cwd, "src", "nested"));
      mkdirSync(join(cwd, "src", "dist"));
      const forbidden = ["luna", "ri"].join("");
      writeFileSync(join(cwd, "src", "dist", "generated.js"), forbidden);
      writeFileSync(join(cwd, "src", "notes.txt"), forbidden);
      expect(main(cwd)).toBe(0);
      writeFileSync(join(cwd, "src", "nested", "prohibited.js"), forbidden);
      expect(main(cwd)).toBe(1);
      expect(error).toHaveBeenCalledWith(expect.stringContaining("Forbidden private/product code references"));
    });
    withPackage(["src", "frontend"], cwd => {
      expect(main(cwd)).toBe(1);
      expect(error).toHaveBeenCalledWith(expect.stringContaining("Forbidden publish paths found"));
    });
  } finally {
    log.mockRestore();
    error.mockRestore();
  }
});
