# Modifications

Younes Studio is a modified version of [Reel Studio](https://github.com/mohamedabdou-ai/reel-studio) 4.1.2, Copyright 2026 Mohamed Abdou, Apache License 2.0. Younes El Hafili made these changes in December 2026.

## What changed

- Product name, logo, colours, package name and repository links.
- Usage statistics have no destination, so nothing is recorded or sent. The original sent anonymous counters to its maintainer.
- Links to the original maintainer's paid sessions and social accounts are removed.
- `README.md` is new. `README.ar.md` is adapted from the original Arabic README.
- All README images are new. The original images, showcase clips and promotional media are not included.
- Tests that checked the original name, links and statistics text now check the new ones.
- The five-styles and `*-designs` integration tests now skip cleanly when their gitignored maintainer fixtures (`Projects/v4-style-check`, `docs/superpowers/.../v4-pilots`) are absent, instead of failing on a clean clone. A maintainer checkout that has the fixtures still runs them in full. No assertions changed.
- `/engine/build/` bundle output is git-ignored.

Names that other code depends on are unchanged, such as the `@reel-studio` import alias, the `reel-studio` skill and the `REEL_STUDIO_STATS` variable.

## Changed files

- `.gitignore`
- `.agents/skills/reel-studio/SKILL.md`
- `.agents/skills/social-captions/SKILL.md`
- `.claude/skills/reel-studio/SKILL.md`
- `.claude/skills/social-captions/SKILL.md`
- `AGENTS.md`
- `CHANGELOG.md`
- `CLAUDE.md`
- `CONTRIBUTING.md`
- `NOTICE.md`
- `PROFILE.example.json`
- `README.md`
- `docs/media/README.md`
- `engine/package-lock.json`
- `engine/package.json`
- `engine/src/doctor/Doctor.tsx`
- `engine/src/practice/Practice.tsx`
- `instructions/SETUP.md`
- `instructions/STYLE-AUTHORING.md`
- `scripts/lib/breakdown-layers.mjs`
- `scripts/lib/library-gallery.mjs`
- `scripts/lib/library-gaps.mjs`
- `scripts/lib/library-inventory.mjs`
- `scripts/lib/profile-save-lock.mjs`
- `scripts/lib/review-editor-build.mjs`
- `scripts/lib/studio-git.mjs`
- `scripts/lib/studio-setup.mjs`
- `scripts/lib/studio-stats.mjs`
- `scripts/python/breakdown/shared-install.ps1`
- `scripts/settings-ui/app.css`
- `scripts/settings-ui/app.js`
- `scripts/settings-ui/index.html`
- `scripts/tests/studio-stats.test.mjs`
- `tests/breakdown-layers.test.mjs`
- `tests/calligraphic-receipts-designs.test.mjs`
- `tests/cartoon-docs.test.mjs`
- `tests/creator-cta-keyword.test.mjs`
- `tests/digits-preference.test.mjs`
- `tests/editor-scene-templates.test.mjs`
- `tests/grid-glide-docs.test.mjs`
- `tests/kinetic-paper-designs.test.mjs`
- `tests/library-gaps.test.mjs`
- `tests/library-inventory.test.mjs`
- `tests/liquid-glass-designs.test.mjs`
- `tests/magazine-interview-designs.test.mjs`
- `tests/paper-collage-designs.test.mjs`
- `tests/release-notes.test.mjs`
- `tests/style-docs.test.mjs`
- `tests/update-compatibility.test.mjs`
- `tests/v4-drawing-picture.test.mjs`
- `tests/v4-five-styles-round1.test.mjs`
- `tests/v4-five-styles-round2-styles.test.mjs`
- `versions.lock.json`

## Added files

- `MODIFICATIONS.md`, `README.ar.md`
- `docs/images/`, `docs/media/demo.gif`

The first commit of this repository is the unmodified source without its README images and promotional media, so `git diff` against it shows every change.
