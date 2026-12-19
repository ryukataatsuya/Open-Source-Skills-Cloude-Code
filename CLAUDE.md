# Claude Repository Guide

## Project

Open-Source-Skills-Cloude-Code adalah project statis untuk skill animasi 2D dan 3D.

## Contribution rules

- Preserve the existing visual direction and lightweight architecture.
- Keep HTML, CSS, JavaScript, and animation code separated.
- Do not add runtime dependencies unless the task explicitly requires them.
- Use responsive, accessible controls and `prefers-reduced-motion`.
- Test files with a static server before finishing.
- Do not commit secrets or API keys.
- Update README.md when public usage or setup changes.

## Validation

Run:

```bash
./scripts/validate-project.sh
```
