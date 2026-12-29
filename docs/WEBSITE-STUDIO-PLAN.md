# Shopora Website Studio — Product & Technical Plan

## Current implementation status

This branch adds:
- An original Shopora Website Studio SVG product mark.
- An original SVG illustration for the Tools directory card.
- A dedicated /tools/website-studio/ editor interface.
- A Tools directory card linking to the editor.
- A first browser-only editor prototype with selectable sections, basic content/style controls, section insertion, duplication/deletion, device-width preview, local draft persistence, undo/redo and standalone HTML export.

This is a front-end prototype, not yet a hosted multi-user SaaS. It does not provide cloud accounts, remote project storage, production publishing, custom domains, or AI generation.

## Product principles
1. Build the editor and publishing system as Shopora-owned product code.
2. Do not copy another builder's UI, templates, source code, brand assets or proprietary components.
3. Third-party open-source libraries may be used only after license review and compliance checks.
4. Every visible control must work or be clearly marked unavailable; no fake buttons.
5. Preserve the existing Shopora Labs editorial site and its current theme.
6. Test desktop, tablet, mobile, keyboard access, export output, data validation and security before public release.

## Target architecture

### Frontend
- Keep the existing static Shopora Labs website and Tools directory.
- Build Website Studio as a separate app route under /tools/website-studio/.
- Move the editor to modular components as the product grows.
- Use a structured page schema (sections, blocks, styles, assets) rather than arbitrary HTML as canonical project data.
- Add responsive breakpoints, reusable components, design tokens, undo/redo command history, asset management and accessible controls.

### Backend required for SaaS
A static GitHub Pages deployment cannot securely provide multi-user accounts, private cloud projects, server-side publishing or secret API keys by itself. A production deployment needs a backend service.

Recommended service boundaries:
- Authentication: managed auth provider with email verification, password reset and session security.
- Database: relational project metadata, ownership, revisions, plan limits and publishing records.
- Object storage: uploaded images, fonts and generated assets with signed upload/download URLs.
- API: authorization checks on every project, asset and publish operation; input validation; rate limiting; audit events.
- Publishing: isolated build worker that validates a project schema and produces static site output; per-site routing and HTTPS.
- Domains: DNS ownership verification, certificate provisioning and safe domain mapping.
- AI: optional server-side provider integration; never expose provider keys in browser JavaScript.
- Observability: error reporting, structured logs, uptime checks, backup/restore and abuse monitoring.

Provider selection is intentionally not hard-coded. Compare pricing, data region, quotas, exportability, security, and long-term portability before choosing.

## Release checklist

### Editor foundation
- [ ] Block schema and migration/versioning
- [ ] Drag-and-drop reordering with keyboard alternative
- [ ] Text, image, button, layout, grid and reusable component blocks
- [ ] Rich text editing and link management
- [ ] Responsive controls per breakpoint
- [ ] Typography, color, spacing, border, shadow and background controls
- [ ] Undo/redo across all editor operations
- [ ] Asset upload, replacement, alt text and optimization
- [ ] Multi-page navigation and global header/footer
- [ ] Template library with original, licensed assets
- [ ] Import/export with schema validation
- [ ] Autosave conflict handling and recovery

### SaaS platform
- [ ] Sign-up, sign-in, email verification and password reset
- [ ] Account settings and project dashboard
- [ ] Cloud save, revisions, restore and deletion
- [ ] Quotas and fair-use limits for free accounts
- [ ] Abuse prevention, rate limits and secure upload validation
- [ ] Server-side publish pipeline and rollback
- [ ] Free subdomain routing and HTTPS
- [ ] Custom domain connection and DNS verification
- [ ] SEO metadata, sitemap, robots and social previews
- [ ] Forms with spam protection and safe delivery
- [ ] Analytics and consent/privacy controls
- [ ] Backup/restore and incident recovery

### Quality gates
- [ ] Browser compatibility tests
- [ ] Mobile/tablet/desktop visual regression
- [ ] Keyboard and screen-reader accessibility checks
- [ ] Exported HTML/CSS validation
- [ ] Performance and Core Web Vitals checks
- [ ] Security review for XSS, uploads, authorization and tenant isolation
- [ ] Privacy policy, terms, retention and deletion workflow
- [ ] Load tests for editor, storage and publishing workers

## Important deployment note

The repository currently contains a static HTML/CSS/JavaScript website and GitHub Pages configuration. GitHub Pages can host the public marketing pages and the static editor shell, but it is not the complete backend for the intended SaaS. Do not advertise cloud sync, user accounts, live publishing or custom domains until those services are implemented, configured and tested.
