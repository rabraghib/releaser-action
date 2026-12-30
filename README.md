# Releaser Action

DONT USE IT IN YOUR REPOS

## Include generated files in a release

Generate the files before running the action and list each repository-relative
path on its own line. Leave the changes unstaged.

```yaml
- run: npm run build:readme
- uses: rabraghib/releaser-action@v2
  with:
    extra-files: |
      README.md
```

The action commits these files as-is alongside the version updates and
changelog. New and modified regular files are supported. Paths are literal,
so globs and directories cannot include additional files. Keep them separate
from `bump-files` and `output-file`.

The index must be clean. Other changes and untracked files still block the
release. If the release is skipped, the generated files stay unstaged.
