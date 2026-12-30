import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const action = fileURLToPath(new URL("../dist/index.js", import.meta.url));

function fixture(t, message = "feat: add profile") {
  const root = mkdtempSync(join(tmpdir(), "releaser-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const remote = join(root, "origin.git");
  const cwd = join(root, "workspace");
  const env = {
    ...process.env,
    GIT_ALLOW_PROTOCOL: "file",
    GITHUB_WORKSPACE: cwd,
    GITHUB_REF: "refs/heads/main",
    GITHUB_EVENT_NAME: "push",
    GITHUB_REPOSITORY: "test/profile",
    GITHUB_OUTPUT: join(root, "output"),
    INPUT_TOKEN: "",
    "INPUT_TAG-PREFIX": "v",
  };
  writeFileSync(env.GITHUB_OUTPUT, "");
  const git = (...args) =>
    execFileSync("git", args, { cwd: root, env, encoding: "utf8" }).trim();
  git("init", "-q", "--bare", "-b", "main", remote);
  git("init", "-q", "-b", "main", cwd);
  const local = (...args) => git("-C", cwd, ...args);
  const origin = (...args) => git("-C", remote, ...args);
  const write = (name, contents) => writeFileSync(join(cwd, name), contents);
  write("package.json", '{"version":"1.0.0"}\n');
  write("README.md", "Original\n");
  local("add", "package.json", "README.md");
  local(
    "-c",
    "user.name=Test",
    "-c",
    "user.email=test@example.org",
    "commit",
    "-qm",
    message,
  );
  local("remote", "add", "origin", remote);
  local("push", "-q", "origin", "main");
  const run = (extraFiles = "") => {
    const result = spawnSync(process.execPath, [action], {
      cwd,
      env: { ...env, "INPUT_EXTRA-FILES": extraFiles },
      encoding: "utf8",
    });
    assert.ifError(result.error);
    return { status: result.status, log: result.stdout + result.stderr };
  };
  return { cwd, write, local, origin, run };
}

test("one tagged commit includes generated files without versioning them", (t) => {
  const { write, local, origin, run } = fixture(t);
  const head = origin("rev-parse", "main");
  write("README.md", "Generated\n");
  write("new file [1].json", '{"version":"unchanged"}\n');
  const result = run("README.md\nnew file [1].json");
  assert.equal(result.status, 0, result.log);
  assert.equal(origin("rev-parse", "main^"), head);
  assert.equal(origin("rev-parse", "v1.1.0^{}"), origin("rev-parse", "main"));
  assert.equal(origin("show", "main:README.md"), "Generated");
  assert.equal(
    origin("show", "main:new file [1].json"),
    '{"version":"unchanged"}',
  );
  assert.match(origin("show", "main:package.json"), /1\.1\.0/);
  assert.match(origin("show", "main:CHANGELOG.md"), /add profile/);
  assert.equal(local("status", "--porcelain"), "");
});

test("only explicitly listed unstaged files may be dirty", (t) => {
  const { write, local, run } = fixture(t);
  write("README.md", "Generated\n");
  assert.match(run().log, /clean working tree/);
  local("add", "README.md");
  assert.match(run("README.md").log, /clean working tree/);
  local("restore", "--staged", "README.md");
  write("other.txt", "Unrelated\n");
  assert.match(run("README.md").log, /clean working tree/);
});

test("extra files must be safe regular files separate from release outputs", (t) => {
  const { run, write } = fixture(t);
  assert.match(run("../outside").log, /inside the repository/);
  assert.match(run(".git/config").log, /Protected path/);
  assert.match(run("package.json").log, /cannot overlap/);
  write("CHANGELOG.md", "Generated\n");
  assert.match(run("CHANGELOG.md").log, /cannot overlap/);
});

test("skipping a release leaves generated changes unstaged", (t) => {
  const { run, write, local, origin } = fixture(t, "chore: update docs");
  write("README.md", "Generated\n");
  const result = run("README.md");
  assert.equal(result.status, 0, result.log);
  assert.match(result.log, /skipped/);
  assert.equal(local("diff", "--name-only"), "README.md");
  assert.equal(local("diff", "--cached", "--name-only"), "");
  assert.equal(origin("show", "main:README.md"), "Original");
});

test("a rejected push preserves generated content and restores the index", (t) => {
  const { cwd, run, write, local, origin } = fixture(t);
  origin("config", "receive.denyCurrentBranch", "refuse");
  origin("config", "core.bare", "false");
  write("README.md", "Generated\n");
  const result = run("README.md");
  assert.equal(result.status, 1, result.log);
  assert.match(result.log, /git push failed/);
  assert.equal(readFileSync(join(cwd, "README.md"), "utf8"), "Generated\n");
  assert.equal(local("diff", "--cached", "--name-only"), "");
  assert.equal(local("diff", "--name-only"), "README.md");
  assert.equal(local("rev-parse", "HEAD"), origin("rev-parse", "main"));
  assert.equal(local("tag"), "");
});
