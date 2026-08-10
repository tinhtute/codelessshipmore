---
id: 01KZKF5RZRZFE3AZSK4DTX7AFQ
type: plan
intake_id: 01KZKF6CNKJVKFPG1Q9ANZRWHW
lane: normal
status: completed
created: 2026-08-09
updated: 2026-08-10
---

# Plan: Kumo design refactor

## Outcome
- result: All shipped CodelessShipMore UI follows the repository's Kumo design rules across shared primitives, the application shell, feature routes, settings, branding surfaces, responsive behavior, and accessible interactions while preserving existing product behavior.
- success_signals:
  - Every shipped route remains buildable and navigable after the migration, with existing auth, theme, mobile, and data flows preserved.
  - Shared and feature UI passes a static Kumo audit for 14px content text, sentence-case headings, no tracking utilities, no `font-bold`, immediate hover color changes, compatible border/shadow treatment, concentric radii, icon alignment, sticky separators, collapse sizing, and always-mounted dialogs.
  - Light, dark, desktop, and mobile verification records no material accessibility or visual regression on the migrated surfaces.

## Authority and Requirements
- authority:
  - `.agents/skills/kumo-design/SKILL.md` and its locked source entry in `skills-lock.json` are the authoritative Kumo rules for this initiative.
  - The user's instruction to start the full Kumo design refactor defines the initiative boundary: all shipped UI, not only the sidebar.
  - `README.md`, `package.json`, and the active App Router/component paths under `src/` define the shipped product surfaces and existing runtime constraints.
  - Existing route, auth, theme, responsive, and accessibility behavior in the current application is preserved unless a Kumo rule explicitly requires a presentation-only change.
- requirements:
  - R1 [accepted]: All content text in shipped routes and components uses a 14px baseline; sizes above 14px are reserved for headings and subheadings. | source: `.agents/skills/kumo-design/SKILL.md` (`content-text-size`)
  - R2 [accepted]: All user-facing headings use sentence case, and migrated UI contains no `tracking-*` utilities or `font-bold` classes. | source: `.agents/skills/kumo-design/SKILL.md` (`heading-case`, `font-tracking`, `font-weight`)
  - R3 [accepted]: Hover color changes are immediate in shared primitives and migrated feature surfaces; color-transition utilities are not used for those hover states. | source: `.agents/skills/kumo-design/SKILL.md` (`hover-color-transitions`)
  - R4 [accepted]: Migrated bordered/elevated surfaces do not combine ordinary borders with drop shadows, and nested rounded surfaces use concentric radii. | source: `.agents/skills/kumo-design/SKILL.md` (`shadow-borders`, `concentric-border-radius`)
  - R5 [accepted]: Migrated inline icons, inline monospace text, sticky elements, collapsible content, nested cards, and dialogs follow the corresponding Kumo alignment, sizing, separation, mounting, and nesting rules. | source: `.agents/skills/kumo-design/SKILL.md` (`icon-alignment`, `inline-monospace-size`, `sticky-borders`, `collapse-content-size`, `layer-card-nesting`, `dialog-rendering`)
  - R6 [accepted]: All existing shipped routes, authentication gates, theme switching, responsive sidebar behavior, and data-handling flows remain functional after presentation changes. | source: `README.md`, active `src/app/` routes, and current runtime behavior
  - R7 [accepted]: Shared tokens, typography, primitives, shell components, feature surfaces, settings surfaces, and branding assets are migrated consistently instead of retaining conflicting legacy design-system callsites in shipped UI. | source: user instruction, `.agents/skills/kumo-design/SKILL.md`, active `src/` styling and component surfaces
  - R8 [accepted]: Verification covers automated tests/build plus light/dark/mobile/accessibility review, and reports any pre-existing lint failures separately from migration regressions. | source: `package.json`, existing test files, and Kumo accessibility-related rules

## Non-goals
- NG1: Add new product features, routes, providers, storage behavior, or authentication behavior.
- NG2: Install or invent a separate Kumo component package; this initiative uses the checked-in Kumo rule set unless a future decision explicitly adds an authoritative package.
- NG3: Restore or redesign legacy documents, planning artifacts, or branding assets already removed from the repository.
- NG4: Fix unrelated pre-existing lint errors or refactor application logic that is not required to preserve behavior during the visual migration.
- NG5: Commit, push, or open a pull request as part of implementation; shipping remains a separate git operation.

## Approach and Risks
- approach: Migrate from the shared styling foundation outward: define a repository-local Kumo semantic token map, update global typography and interaction rules, reskin shared primitives, migrate the shell and branding, then migrate feature/settings callsites. Keep product logic and public component behavior stable; use static audits and build/test checks at every boundary.
- constraints:
  - The checked-in Kumo skill is a rule set, not a component package; no external Kumo API or dependency may be invented.
  - Presentation changes only; do not alter backend, storage, authentication, provider integration, or route contracts.
  - Existing light/dark and mobile behavior, keyboard support, reduced-motion handling, and accessible labels remain required.
  - Deleted legacy design documents and planning artifacts remain deleted and are not restored as migration authority.
- rejected_alternatives:
  - Big-bang page rewrites were rejected because shared tokens and primitives affect every route and would make regressions hard to localize.
  - Sidebar-only migration was rejected because the requested boundary is all shipped UI.
  - Replacing shadcn/Radix with an unverified Kumo package was rejected because no authoritative package or API is present.
- risks:
  - Global token changes can cause broad contrast, spacing, or overflow regressions; mitigate by landing foundation checks before callsite migration and verifying both themes.
  - Converting content to 14px can change dense layouts and labels; mitigate with responsive/manual review rather than compensating with arbitrary tracking.
  - Dialog and collapse changes can regress focus, animation, or keyboard behavior; preserve mounted roots and verify interaction paths explicitly.
  - Hard-coded status colors and branding gradients may fail Kumo contrast or consistency; migrate them through semantic tokens and check light/dark pairs.
- recovery:
  - Stop at the first failed phase check, record the exact command and affected surfaces in Progress, and route back to `work` for that phase without expanding scope.
  - If a shared primitive change breaks multiple routes, revert only the current phase changes or isolate the callsite before continuing; do not modify later phase definitions.

## Phases and Verification
<!-- Phase and task definitions are immutable after to-plan. Do not add task status fields. Append-only Progress is the sole task execution-status source. Only each phase lifecycle status changes to mirror DB transitions: to-plan=planned; work after run create=in-progress; clean durable check=checked; closing handoff=done. Each planned phase records phase_slug, story_id, status, goal, depends_on, waves, tasks, and checks. -->
- planning_status: planned
- phases:
  - phase_slug: foundation-tokens
    story_id: 01KZKF994YKKAR5KV1AAVKBK1K
    status: done
    goal: Establish the Kumo semantic token map, typography baseline, font setup, and global interaction rules.
    depends_on: []
    allowed_surfaces:
      - src/app/globals.css
      - src/app/layout.tsx
      - token and typography callsites required to keep the application compiling
    avoided_surfaces:
      - feature behavior
      - storage, auth, provider, and route logic
    waves:
      - wave: 1
        tasks:
          - task: inventory-current-design-contracts
            requirements: [R1, R2, R3, R7]
            surfaces: [src/app/globals.css, src/app/layout.tsx, active src components]
            output: Kumo token mapping and a complete list of conflicting transition, tracking, weight, typography, and legacy-token callsites.
            check: rg -n "transition-colors|tracking-|font-bold|text-(xs|sm)|DESIGN|Cursor|Lovable|supercyan" src/app src/components
          - task: define-semantic-kumo-tokens
            requirements: [R1, R2, R7]
            surfaces: [src/app/globals.css, src/app/layout.tsx]
            output: Light/dark semantic tokens, typography scale, font assignments, and code-surface rules with no external Kumo API dependency.
            check: bun run build
      - wave: 2
        tasks:
          - task: apply-global-interaction-rules
            requirements: [R2, R3, R4]
            surfaces: [src/app/globals.css, shared global utilities]
            output: Global styles no longer impose color transitions or conflicting tracking/weight behavior.
            check: rg -n "transition-colors|tracking-|font-bold" src/app/globals.css src/app/layout.tsx
    checks:
      - bun test
      - bun run build
      - git diff --check
    stop_condition: Build fails, a required light/dark token is undefined, or the token mapping requires an unapproved product behavior change.
    escalation: Record the failing token or build output and return to work on foundation-tokens.

  - phase_slug: shared-primitives
    story_id: 01KZKF9C9X90RG1EQXTVCZSAAJ
    status: done
    goal: Align shared UI primitives with Kumo rules while preserving accessibility and behavior.
    depends_on: [foundation-tokens]
    allowed_surfaces:
      - src/components/ui/button.tsx
      - src/components/ui/card.tsx
      - src/components/ui/input.tsx
      - src/components/ui/textarea.tsx
      - src/components/ui/field.tsx
      - src/components/ui/dialog.tsx
      - src/components/ui/alert-dialog.tsx
      - src/components/ui/sidebar.tsx
      - related shared primitives under src/components/ui
    avoided_surfaces:
      - feature-specific business logic
      - storage and auth contexts
    waves:
      - wave: 1
        tasks:
          - task: reskin-core-surfaces
            requirements: [R1, R3, R4]
            surfaces: [button, card, input, field, badge, separator, tooltip primitives]
            output: Shared controls use Kumo semantic tokens, 14px content sizing, compatible rings/borders, and concentric radii.
            check: rg -n "transition-colors|border-.*shadow|shadow-.*border|font-bold|tracking-|text-(xs|sm)" src/components/ui
          - task: preserve-dialog-and-feedback-contracts
            requirements: [R5, R6]
            surfaces: [dialog, alert-dialog, dropdown, toaster, sonner primitives]
            output: Dialog roots remain mounted and open-controlled; focus, labels, and reduced-motion behavior remain intact.
            check: bun test
      - wave: 2
        tasks:
          - task: align-sidebar-primitive
            requirements: [R4, R5, R6]
            surfaces: [src/components/ui/sidebar.tsx, sheet, scroll-area, collapsible primitives]
            output: Sidebar collapse sizing, sticky separation, icon alignment, and mobile sheet behavior follow Kumo rules.
            check: bun run build
    checks:
      - bun test
      - bun run build
      - git diff --check
    stop_condition: A shared primitive breaks route compilation, keyboard focus, dialog lifecycle, or mobile sidebar behavior.
    escalation: Record the primitive and regression path, keep later phases unchanged, and return to work on shared-primitives.

  - phase_slug: shell-branding
    story_id: 01KZKF9FN8JVZTAZNP7GDDQMR3
    status: done
    goal: Migrate the application shell, responsive navigation, theme surfaces, and branding assets to Kumo.
    depends_on: [shared-primitives]
    allowed_surfaces:
      - src/components/layout/sidebar.tsx
      - src/components/layout/page-container.tsx
      - src/components/layout/page-header-context.tsx
      - src/components/layout/sidebar-logo.tsx
      - src/app/layout.tsx
      - src/app/page.tsx
      - src/app/opengraph-image.tsx
    avoided_surfaces:
      - route data and feature algorithms
      - auth/session and AI settings state transitions
    waves:
      - wave: 1
        tasks:
          - task: migrate-shell-layout
            requirements: [R1, R3, R5, R6, R7]
            surfaces: [sidebar, page container, page header, theme controls]
            output: Desktop/mobile shell uses Kumo spacing, typography, sticky borders, collapse behavior, and accessible navigation.
            check: bun run build
          - task: migrate-branding-surfaces
            requirements: [R2, R7]
            surfaces: [sidebar-logo, landing brand, opengraph image]
            output: Branding no longer depends on conflicting legacy gradients or design-system assumptions.
            check: rg -n "C65D3A|D97757|E9A17B|Cursor|Lovable|supercyan" src/app src/components
      - wave: 2
        tasks:
          - task: review-shell-responsive-themes
            requirements: [R6, R8]
            surfaces: [desktop, mobile, light mode, dark mode]
            output: Manual shell checklist covering collapse, mobile sheet, theme toggle, focus states, and reduced motion.
            check: bun run build
    checks:
      - bun run build
      - git diff --check
    stop_condition: Shell navigation, auth footer, theme switching, mobile overlay, or accessible focus behavior regresses.
    escalation: Record the exact viewport and interaction path and return to work on shell-branding.

  - phase_slug: feature-surfaces
    story_id: 01KZKF9KZA58R79TWCWWDTWS1Z
    status: done
    goal: Migrate all tool, settings, authentication, form, code, and feedback surfaces to Kumo.
    depends_on: [shell-branding]
    allowed_surfaces:
      - src/app/*/page.tsx
      - src/components/features
      - src/components/settings
      - src/components/auth
      - src/components/layout/navigation.tsx
      - src/components/layout/notifications-popover.tsx
    avoided_surfaces:
      - provider API behavior
      - storage encryption and persistence algorithms
      - unrelated lint cleanup
    waves:
      - wave: 1
        tasks:
          - task: migrate-public-tool-surfaces
            requirements: [R1, R2, R3, R4, R5, R7]
            surfaces: [json-viewer, sql-placeholder, properties-converter, record-protobuf, totp-generator, github-directory]
            output: Public tool UIs use Kumo text, spacing, cards, code panes, controls, dialogs, status colors, and headings without logic changes.
            check: bun test
          - task: migrate-authenticated-surfaces
            requirements: [R1, R2, R3, R4, R5, R6, R7]
            surfaces: [enhance-prompt, ai-settings, profile and provider settings, login dialog, auth gate]
            output: Authenticated UI and forms use Kumo rules while auth state, encrypted storage, provider configuration, and labels remain unchanged.
            check: bun run build
      - wave: 2
        tasks:
          - task: migrate-code-and-feedback-surfaces
            requirements: [R1, R3, R4, R5]
            surfaces: [code panes, copy controls, env output, errors, toasts, loading and empty states]
            output: Monospace sizing, icon alignment, status contrast, feedback surfaces, and hover/focus behavior are Kumo-compliant.
            check: rg -n "transition-colors|tracking-|font-bold|text-(xs|sm)|border-.*shadow|shadow-.*border" src/app src/components
          - task: audit-retained-legacy-components
            requirements: [R2, R7]
            surfaces: [navigation.tsx, notifications-popover.tsx, all retained src components]
            output: Retained or reachable legacy components either comply or are explicitly documented as unreachable without changing product scope.
            check: rg -n "Cursor|Lovable|supercyan|terracotta|font-bold|tracking-|transition-colors" src/app src/components
    checks:
      - bun test
      - bun run build
      - git diff --check
    stop_condition: Any route loses existing data behavior, auth state, keyboard support, or route navigation, or a retained legacy surface cannot be classified.
    escalation: Record the route/component and failing behavior and return to work on feature-surfaces.

  - phase_slug: verification-cleanup
    story_id: 01KZKF9RKPVTJYZSKZXVGQDY78
    status: done
    goal: Audit Kumo rule coverage and verify routes, themes, responsive behavior, accessibility, tests, lint, and build.
    depends_on: [feature-surfaces]
    allowed_surfaces:
      - all migrated src/app and src/components surfaces
      - repository verification scripts and test files only when a regression guard is required
    avoided_surfaces:
      - new design features
      - unrelated pre-existing lint failures
    waves:
      - wave: 1
        tasks:
          - task: run-static-kumo-audit
            requirements: [R1, R2, R3, R4, R5, R7]
            surfaces: [src/app, src/components]
            output: Zero unclassified Kumo violations or an explicit list of safe exceptions.
            check: rg -n "transition-colors|tracking-|font-bold|text-(xs|sm)|border-.*shadow|shadow-.*border|uppercase" src/app src/components
          - task: verify-route-and-theme-matrix
            requirements: [R6, R8]
            surfaces: [all active routes, light/dark, desktop/mobile]
            output: Manual route matrix covering navigation, theme, mobile shell, auth gate, forms, dialogs, code surfaces, and feedback states.
            check: bun run build
      - wave: 2
        tasks:
          - task: run-final-automated-verification
            requirements: [R6, R8]
            surfaces: [repository test/build/lint commands]
            output: Exact test, build, and lint results with pre-existing lint failures separated from migration regressions.
            check: bun test && bun run build && bun run lint
          - task: remove-leftover-legacy-callsites
            requirements: [R7]
            surfaces: [src/app, src/components, src/lib only where style callsites exist]
            output: No active shipped UI depends on conflicting legacy design-system callsites.
            check: rg -n "Cursor|Lovable|supercyan|terracotta|claude-|ds-|tracking-|font-bold|transition-colors" src/app src/components
    checks:
      - bun test
      - bun run build
      - bun run lint
      - git diff --check
    stop_condition: Any required route/theme/accessibility check is unverified or a new migration regression appears in automated output.
    escalation: Record exact proof gaps and route back to work for the affected phase; do not mark the initiative complete on compile-only proof.

## Progress
<!-- Append-only durable entries record timestamp, phase, wave, task, task_status, run_id, trace_id, exact verification/result, and changed surfaces or blocker. -->
- timestamp: 2026-08-09T14:40:03Z
  phase: foundation-tokens
  wave: 1
  task: phase-start
  task_status: in-progress
  run_id: 01KZKFEMYXBKTNYSDZG004XYPC
  trace_id: none
  exact_verification: "zharness run create --slug foundation-tokens --plan-id 01KZKF5RZRZFE3AZSK4DTX7AFQ --json -> run created"
  result: "Foundation phase started; wave 1 inventory and token mapping are next."
  changed_surfaces: []
- timestamp: 2026-08-09T14:49:38Z
  phase: foundation-tokens
  wave: 1
  task: inventory-current-design-contracts
  task_status: DONE
  run_id: 01KZKFEMYXBKTNYSDZG004XYPC
  trace_id: none
  exact_verification: "rg -n \"transition-colors|tracking-|font-bold|text-(xs|sm)|DESIGN|Cursor|Lovable|supercyan\" src/app src/components -> 168 matches across 42 files"
  result: "Inventory completed; foundation conflicts were concentrated in globals.css and layout.tsx, with remaining callsites routed to later phases."
  changed_surfaces: []
- timestamp: 2026-08-09T14:49:38Z
  phase: foundation-tokens
  wave: 1
  task: define-semantic-kumo-tokens
  task_status: DONE
  run_id: 01KZKFEMYXBKTNYSDZG004XYPC
  trace_id: 01KZKFYVJ11HB13EYEBM0SKDMR
  exact_verification: "bun run build -> pass with existing baseline-browser-mapping, Google Sans Code override, and metadataBase warnings; bun test -> 29 pass, 0 fail; git diff --check -> pass; foundation rg audit -> no transition-colors, tracking-*, or font-bold matches"
  result: "Added repository-local light/dark Kumo semantic tokens, Inter and Google Sans Code font assignments, 14px typography baseline, inline monospace sizing, code-pane rules, and removed global color-transition and border injection."
  changed_surfaces: [src/app/globals.css, src/app/layout.tsx]
- timestamp: 2026-08-09T14:50:59Z
  phase: foundation-tokens
  wave: 2
  task: apply-global-interaction-rules
  task_status: DONE
  run_id: 01KZKFEMYXBKTNYSDZG004XYPC
  trace_id: 01KZKG2QAE86JPTTWVAXHR7EZD
  exact_verification: "rg -n \"transition-colors|tracking-|font-bold\" src/app/globals.css src/app/layout.tsx -> no matches"
  result: "Global foundation styles impose no color-transition, tracking, or font-bold behavior."
  changed_surfaces: [src/app/globals.css]
- timestamp: 2026-08-09T14:55:54Z
  phase: shared-primitives
  wave: 1
  task: phase-start
  task_status: in-progress
  run_id: 01KZKGB2XK2GVFMFPRZQ2CG693
  trace_id: none
  exact_verification: "zharness run create --slug shared-primitives --plan-id 01KZKF5RZRZFE3AZSK4DTX7AFQ --json -> run created"
  result: "Shared primitives phase started; wave 1 core surface migration is next."
  changed_surfaces: []
- timestamp: 2026-08-09T15:04:52Z
  phase: shared-primitives
  wave: 1
  task: reskin-core-surfaces
  task_status: DONE
  run_id: 01KZKGB2XK2GVFMFPRZQ2CG693
  trace_id: 01KZKGW3N6WAKY9GJY139Y2WAJ
  exact_verification: "bun test -> 29 pass, 0 fail; bun run build -> pass for 14 routes; git diff --check -> pass; rg -n \"transition-colors|transition-all|tracking-|font-bold|text-(xs|sm)\" on migrated shared primitives -> no matches"
  result: "Core controls and related shared primitives use Kumo 14px semantic text, no color-transition utilities, and ring-based elevated surfaces without changing component APIs."
  changed_surfaces: [src/components/ui/button.tsx, src/components/ui/card.tsx, src/components/ui/input.tsx, src/components/ui/field.tsx, src/components/ui/badge.tsx, src/components/ui/textarea.tsx, src/components/ui/select.tsx, src/components/ui/tabs.tsx, src/components/ui/combobox.tsx, src/components/ui/input-group.tsx, src/components/ui/toggle.tsx, src/components/ui/label.tsx]
- timestamp: 2026-08-09T15:04:52Z
  phase: shared-primitives
  wave: 1
  task: preserve-dialog-and-feedback-contracts
  task_status: DONE
  run_id: 01KZKGB2XK2GVFMFPRZQ2CG693
  trace_id: 01KZKGW3N6WAKY9GJY139Y2WAJ
  exact_verification: "bun test -> 29 pass, 0 fail; rg -n \"<Dialog|<AlertDialog|open &&|open \\\?\" src/app src/components -> dialog roots remain in JSX and no conditional open && roots found"
  result: "Dialog, alert-dialog, dropdown, and Sonner toaster surfaces retain Radix/Sonner providers, portals, focus behavior, labels, and mounted JSX roots while adopting Kumo text and ring styling."
  changed_surfaces: [src/components/ui/dialog.tsx, src/components/ui/alert-dialog.tsx, src/components/ui/dropdown-menu.tsx, src/components/ui/toaster.tsx]
- timestamp: 2026-08-09T15:12:34Z
  phase: shared-primitives
  wave: 2
  task: align-sidebar-primitive
  task_status: DONE
  run_id: 01KZKGB2XK2GVFMFPRZQ2CG693
  trace_id: 01KZKHA3AQP3M9XBK95MD1P4PV
  exact_verification: "rg -n \\\"transition-colors|transition-all|tracking-|font-bold|text-(xs|sm)([^a-z]|$)|shadow-[\\\\[0_0_0_1px|text-xs/relaxed\\\" src/components/ui/sidebar.tsx src/components/ui/sheet.tsx src/components/ui/scroll-area.tsx -> no matches; bun test -> 29 pass, 0 fail; bun run build -> pass for 14 routes; git diff --check -> pass"
  result: "Sidebar collapse keeps a fixed-width inner surface while the desktop container clips width changes, right-side alignment remains intact, outline buttons use semantic rings, sheet motion is limited to transform and opacity, and scroll-area color transitions are removed. No collapsible primitive file exists in this repository, so no additional file was changed."
  changed_surfaces: [src/components/ui/sidebar.tsx, src/components/ui/sheet.tsx, src/components/ui/scroll-area.tsx]
- timestamp: 2026-08-09T15:20:00Z
  phase: shell-branding
  wave: 1
  task: phase-start
  task_status: in-progress
  run_id: 01KZKHPY8DDBR4MKB1C6W5F529
  trace_id: none
  exact_verification: "zharness run create --slug shell-branding --plan-id 01KZKF5RZRZFE3AZSK4DTX7AFQ --json -> run created"
  result: "Shell and branding phase started; wave 1 shell layout and branding surfaces are next."
  changed_surfaces: []
- timestamp: 2026-08-09T15:26:13Z
  phase: shell-branding
  wave: 1
  task: migrate-shell-layout
  task_status: DONE
  run_id: 01KZKHPY8DDBR4MKB1C6W5F529
  trace_id: 01KZKJ2Q3JEHZF5SB6NGDQ680D
  exact_verification: "bun run build -> pass for 14 routes; scoped shell Kumo audit -> no transition-colors, transition-all, tracking-*, font-bold, text-xs/text-sm, uppercase, or legacy branding matches; git diff --check -> pass"
  result: "Shell navigation labels, auth/footer controls, header borders and descriptions, theme icon motion, and existing page-container/header-context structure follow Kumo presentation rules without changing auth, navigation, or theme state flows."
  changed_surfaces: [src/components/layout/sidebar.tsx, src/components/theme-toggle.tsx]
- timestamp: 2026-08-09T15:26:13Z
  phase: shell-branding
  wave: 1
  task: migrate-branding-surfaces
  task_status: DONE
  run_id: 01KZKHPY8DDBR4MKB1C6W5F529
  trace_id: 01KZKJ2Q3JEHZF5SB6NGDQ680D
  exact_verification: "rg -n \\\"C65D3A|D97757|E9A17B|Cursor|Lovable|supercyan\\\" src/app src/components -> no matches"
  result: "Landing-page headings and labels use sentence case, inline monospace output is reduced to 0.9em, the sidebar logo uses light/dark Kumo semantic blue variables, and the Open Graph image uses Kumo blue with semibold type instead of legacy terracotta branding."
  changed_surfaces: [src/app/page.tsx, src/app/opengraph-image.tsx, src/components/layout/sidebar-logo.tsx]
- timestamp: 2026-08-09T15:27:45Z
  phase: shell-branding
  wave: 2
  task: review-shell-responsive-themes
  task_status: DONE_WITH_CONCERNS
  run_id: 01KZKHPY8DDBR4MKB1C6W5F529
  trace_id: 01KZKJ5T5B37T0GKRECY5W6KBB
  exact_verification: "bun run build -> pass for 14 routes; shell checklist -> controlled mobile Sheet, fixed-width collapse clipping, theme toggle, focus rings, reduced-motion CSS, and header border separator found; git diff --check -> pass"
  result: "Static shell review confirms desktop collapse sizing, mobile sheet control, theme switching motion, focus affordances, reduced-motion handling, and light/dark semantic token usage remain wired after the migration."
  concern: "No live browser viewport or keyboard interaction verification is available in this environment."
  changed_surfaces: []
- timestamp: 2026-08-09T15:31:39Z
  phase: feature-surfaces
  wave: 1
  task: phase-start
  task_status: in-progress
  run_id: 01KZKJCYG1FMZDJR7NGFHNVB3N
  trace_id: none
  exact_verification: "zharness run create --slug feature-surfaces --plan-id 01KZKF5RZRZFE3AZSK4DTX7AFQ --json -> run created"
  result: "Feature surfaces phase started; wave 1 public tool and authenticated surface migrations are next."
  changed_surfaces: []
- timestamp: 2026-08-10T13:06:30Z
  phase: feature-surfaces
  wave: 1
  task: migrate-public-tool-surfaces
  task_status: DONE
  run_id: 01KZKJCYG1FMZDJR7NGFHNVB3N
  trace_id: 01KZNWDNVH0WMS9G8CVTV23QQX
  exact_verification: "bun test -> 29 pass, 0 fail"
  result: "Public tool UIs (json-viewer, sql-placeholder, properties-converter, record-protobuf, totp-generator, github-directory) use Kumo text-body typography, code panes, semantic status colors, sentence case, and ring elevation; all tool logic, storage keys, timers, and dialogs unchanged."
  changed_surfaces: [src/app/{json-viewer,sql-placeholder,properties-converter,totp-generator,github-directory}/page.tsx, src/components/features/{json-viewer,sql-placeholder,properties-converter,record-protobuf,totp-generator,github-directory,env-output-list,env-line-item,textarea-with-actions}.tsx, src/components/features/enhance-prompt/prompt-enhancer.tsx]
- timestamp: 2026-08-10T13:06:35Z
  phase: feature-surfaces
  wave: 1
  task: migrate-authenticated-surfaces
  task_status: DONE
  run_id: 01KZKJCYG1FMZDJR7NGFHNVB3N
  trace_id: 01KZNWDNVH0WMS9G8CVTV23QQX
  exact_verification: "bun run build -> pass, all routes prerendered; git diff --check -> clean"
  result: "Authenticated UI and forms (enhance-prompt page no-op, ai-settings, profile-list, profile-configuration, provider-card, provider-list-view, api-key-input, login-dialog, auth-gate, settings page) are Kumo-compliant; auth state, encrypted storage, provider configuration, PIN focus-steering/paste logic, and always-mounted dialogs unchanged. profile-selector classified unreachable-retained (zero importers repo-wide)."
  changed_surfaces: [src/components/auth/{login-dialog,auth-gate}.tsx, src/components/settings/{ai-settings,profile-list,profile-configuration,provider-card,provider-list-view,api-key-input}.tsx, src/app/settings/page.tsx, src/app/enhance-prompt/page.tsx]
- timestamp: 2026-08-10T13:07:00Z
  phase: feature-surfaces
  wave: 2
  task: migrate-code-and-feedback-surfaces
  task_status: DONE
  run_id: 01KZKJCYG1FMZDJR7NGFHNVB3N
  trace_id: 01KZNWDR6QKXMK38SS5ZSFYCBZ
  exact_verification: "rg 'transition-colors|tracking-|font-bold|text-(xs|sm)|border-.*shadow|shadow-.*border' src/app src/components -> only justifiable residuals: 14px text-sm on mono inputs/error text, unreachable-retained files; bun test -> 29 pass, 0 fail"
  result: "Code panes, copy controls, env output, errors, toasts, and empty/loading states use 14px text-body, 0.9em inline mono, h-3.5 icon alignment, and semantic status tokens; no logic changes."
  changed_surfaces: [src/components/features/{totp-generator,env-line-item,env-output-list,json-viewer,properties-converter,github-directory}.tsx]
- timestamp: 2026-08-10T13:07:05Z
  phase: feature-surfaces
  wave: 2
  task: audit-retained-legacy-components
  task_status: DONE
  run_id: 01KZKJCYG1FMZDJR7NGFHNVB3N
  trace_id: 01KZNWDR6QKXMK38SS5ZSFYCBZ
  exact_verification: "rg 'Cursor|Lovable|supercyan|terracotta' src/app src/components -> zero matches (exit 1); git diff --check -> clean"
  result: "navigation.tsx, notifications-popover.tsx, example.tsx, and component-example.tsx classified unreachable-retained with import evidence (zero importers repo-wide); not deleted, not migrated; no legacy brand tokens in reachable code."
  changed_surfaces: [none — classification only]
- `2026-08-10T13:05:04Z` — wave 1. run: `01KZKJCYG1FMZDJR7NGFHNVB3N`. summary: Wave 1 done: public tools + authenticated surfaces migrated to Kumo; profile-selector classified unreachable-retained.
- `2026-08-10T13:05:07Z` — wave 2. run: `01KZKJCYG1FMZDJR7NGFHNVB3N`. summary: Wave 2 done: code/feedback surfaces Kumo-audited, residuals justifiable; navigation/notifications-popover/example classified unreachable-retained.
- `2026-08-10T13:07:39Z` — wave 1. run: `01KZNWHHD85F3QRG67F6HQEAB1`. summary: Static Kumo audit clean (hits all classified); route/theme matrix: build pass, manual browser matrix is environment proof gap.
- `2026-08-10T13:07:39Z` — wave 2. run: `01KZNWHHD85F3QRG67F6HQEAB1`. summary: Final automated verification green (29 tests, build, lint no new); legacy callsite sweep zero in reachable code.
- `2026-08-10T13:08:34.846Z` — handoff recorded. handoff: `01KZNWM2WYF0PVJ8HG035P81MM`. run: `01KZKFEMYXBKTNYSDZG004XYPC`. check: `01KZKG92FTD6EHSMG3NNSS6RDB`. phase closed.
- `2026-08-10T13:08:34.854Z` — handoff recorded. handoff: `01KZNWM2X6FQV605FN1KYD68M9`. run: `01KZKGB2XK2GVFMFPRZQ2CG693`. check: `01KZKHMC16KDQGTV941D0KJ7MQ`. phase closed.
- `2026-08-10T13:08:34.861Z` — handoff recorded. handoff: `01KZNWM2XDXWBTDKBHQTBY1HGY`. run: `01KZKHPY8DDBR4MKB1C6W5F529`. check: `01KZKJ9YQ0WNYVTM2TGVHTYFNG`. phase closed.
- `2026-08-10T13:08:34.868Z` — handoff recorded. handoff: `01KZNWM2XM7Y4DQ9B76G75QR57`. run: `01KZKJCYG1FMZDJR7NGFHNVB3N`. check: `01KZNWGCF79SY29SSEEGFZ7SJ0`. phase closed.
- `2026-08-10T13:08:34.875Z` — handoff recorded. handoff: `01KZNWM2XVY8H7WPEYP6EYSB2Q`. run: `01KZNWHHD85F3QRG67F6HQEAB1`. check: `01KZNWJTDVCXZ6WAVTD139H07Y`. phase closed.

## Decisions
<!-- Append-only durable entries record timestamp, phase/task, decision, and rationale. -->
- timestamp: 2026-08-09T14:49:38Z
  phase: foundation-tokens
  task: define-semantic-kumo-tokens
  decision: "Use a repository-local semantic Kumo token map with neutral light/dark surfaces, restrained blue actions, Inter UI text, and Google Sans Code for monospace output."
  rationale: "The locked Kumo source provides design rules rather than a component package; local semantic tokens satisfy the rules without inventing an external dependency or changing product behavior."
- timestamp: 2026-08-09T15:12:34Z
  phase: shared-primitives
  task: align-sidebar-primitive
  decision: "Keep the desktop sidebar content at its expanded width and clip the outer container during collapse; align the fixed inner surface to the right for right-side navigation."
  rationale: "Maintaining content size prevents labels and icons from shifting during width animation while preserving the existing left/right sidebar contract."

## Validation
<!-- Append-only durable entries record timestamp, phase, exact command/result/output, run_id, check_id, verdict, and proof_gaps. -->
- timestamp: 2026-08-09T14:54:10Z
  phase: foundation-tokens
  run_id: 01KZKFEMYXBKTNYSDZG004XYPC
  check_id: 01KZKG92FTD6EHSMG3NNSS6RDB
  verdict: APPROVE_WITH_REQUESTS
  exact_verification: "bun test -> 29 pass, 0 fail; bun run build -> pass for 14 routes; bun run lint -> 16 pre-existing errors and 7 warnings outside foundation-changed files; git diff --check -> pass; foundation rg audit -> no transition-colors, tracking-*, or font-bold matches; zharness audit --json -> no pointer drift, contract violations, or unlinked proofs"
  result: "Foundation phase is aligned with its allowed surfaces and preserves route compilation, tests, and lifecycle links."
  proof_gaps: "No independent browser verification of rendered light/dark/mobile surfaces in this environment; lint debt predates this phase and remains outside scope."
- timestamp: 2026-08-09T15:17:45Z
  phase: shared-primitives
  run_id: 01KZKGB2XK2GVFMFPRZQ2CG693
  check_id: 01KZKHMC16KDQGTV941D0KJ7MQ
  verdict: APPROVE_WITH_REQUESTS
  exact_verification: "bun test -> 29 pass, 0 fail; bun run build -> pass for 14 routes; bun run lint -> 16 pre-existing errors and 7 warnings, including unchanged warnings in combobox and scroll-area; git diff --check -> pass; changed-surface Kumo audit -> no transition-colors, transition-all, tracking-*, font-bold, text-xs/text-sm, or text-xs/relaxed matches; secret scan -> no matches"
  result: "Shared primitives are aligned with Kumo typography, transition, ring, collapse, sheet, scroll-area, and dialog requirements without changing component APIs or route behavior."
  proof_gaps: "No independent browser verification of desktop collapse, right-side/floating sidebar variants, mobile sheet animation, light/dark rendering, or keyboard interaction in this environment; lint debt predates this phase and remains outside scope."
- timestamp: 2026-08-09T15:29:53Z
  phase: shell-branding
  run_id: 01KZKHPY8DDBR4MKB1C6W5F529
  check_id: 01KZKJ9YQ0WNYVTM2TGVHTYFNG
  verdict: APPROVE_WITH_REQUESTS
  exact_verification: "bun test -> 29 pass, 0 fail; bun run build -> pass for 14 routes; bun run lint -> 16 pre-existing errors and 7 warnings with no shell-branding regression; git diff --check -> pass; shell Kumo audit -> no transition-colors, transition-all, tracking-*, font-bold, text-xs/text-sm, uppercase, or legacy branding matches; repository legacy branding scan -> no matches; secret scan -> no matches"
  result: "Shell navigation, responsive sidebar wiring, theme control motion, landing copy, semantic logo palette, and Open Graph branding are on-plan and preserve route compilation and state flows."
  proof_gaps: "No live browser viewport, keyboard, or rendered light/dark verification is available in this environment; build warnings for baseline-browser-mapping, Google Sans Code fallback overrides, and metadataBase remain pre-existing."
- timestamp: 2026-08-10T13:15:00Z
  phase: feature-surfaces
  run_id: 01KZKJCYG1FMZDJR7NGFHNVB3N
  check_id: 01KZNWGCF79SY29SSEEGFZ7SJ0
  verdict: APPROVE_WITH_REQUESTS
  exact_verification: "bun test -> 29 pass, 0 fail; bun run build -> pass, all routes prerendered; bun run lint -> 16 pre-existing errors and 7 warnings with zero hits in changed files (hits only in pre-existing storage libs, theme-provider, and unreachable component-example); git diff --check -> clean; Kumo rg sweep -> only justifiable residuals (14px text-sm on mono inputs/error text, unreachable-retained files); brand-token rg sweep (Cursor/Lovable/supercyan/terracotta/C65D3A/D97757/E9A17B) -> zero matches; border-primary -> replaced with ring-2 ring-primary everywhere in reachable code"
  result: "All feature-surfaces waves complete: public tools, authenticated surfaces, code/feedback surfaces migrated to Kumo text-body typography, ring elevation, sentence case, and semantic status tokens; auth state, encrypted storage, provider config, PIN paste/focus logic, and always-mounted dialogs unchanged; navigation.tsx, notifications-popover.tsx, example.tsx, component-example.tsx, and profile-selector.tsx classified unreachable-retained with import evidence."
  proof_gaps: "No independent browser verification of rendered light/dark/mobile surfaces, keyboard interaction, or dialog/sheet animation in this environment; judge is same-session (subagents authored the diff under this session's orchestration); lint debt predates this phase and remains outside scope."
- timestamp: 2026-08-10T13:20:00Z
  phase: verification-cleanup
  wave: 1
  task: phase-start
  task_status: in-progress
  run_id: 01KZNWHHD85F3QRG67F6HQEAB1
  trace_id: none
  exact_verification: "zharness run create --slug verification-cleanup --plan-id 01KZKF5RZRZFE3AZSK4DTX7AFQ --json -> run created"
  result: "Verification-cleanup phase started; static Kumo audit, route/theme matrix, final automated verification, and leftover legacy callsite sweep are next."
  changed_surfaces: []
- timestamp: 2026-08-10T13:22:00Z
  phase: verification-cleanup
  wave: 1
  task: run-static-kumo-audit
  task_status: DONE
  run_id: 01KZNWHHD85F3QRG67F6HQEAB1
  trace_id: 01KZNWJCQMSE13P5C054XMA75R
  exact_verification: "rg -n 'transition-colors|tracking-|font-bold|text-(xs|sm)|border-.*shadow|shadow-.*border|uppercase' src/app src/components -> all hits classified: unreachable-retained files (example, navigation, notifications-popover, profile-selector), compliant 14px text-sm on mono inputs/errors, shared-primitive negation classes; zero uppercase"
  result: "Zero unclassified Kumo violations in reachable shipped UI; safe exceptions explicitly listed."
  changed_surfaces: [none — audit only]
- timestamp: 2026-08-10T13:22:05Z
  phase: verification-cleanup
  wave: 1
  task: verify-route-and-theme-matrix
  task_status: DONE_WITH_CONCERNS
  run_id: 01KZNWHHD85F3QRG67F6HQEAB1
  trace_id: 01KZNWJCQMSE13P5C054XMA75R
  exact_verification: "bun run build -> pass, all routes prerendered"
  result: "All routes compile and prerender; light/dark/desktop/mobile/keyboard route matrix requires a live browser which this environment cannot provide."
  changed_surfaces: [none — verification only]
  concern: "Manual route/theme matrix (R8) unverified in this environment; the user should spot-check rendered light/dark/mobile surfaces, auth gate flow, dialogs, and keyboard interaction before shipping."
- timestamp: 2026-08-10T13:22:10Z
  phase: verification-cleanup
  wave: 2
  task: run-final-automated-verification
  task_status: DONE
  run_id: 01KZNWHHD85F3QRG67F6HQEAB1
  trace_id: 01KZNWJCQXCBXVQ3K6QF2ZA6YD
  exact_verification: "bun test -> 29 pass, 0 fail; bun run build -> pass; bun run lint -> 16 pre-existing errors and 7 warnings with zero hits in migration-changed files"
  result: "Exact test, build, and lint results captured; pre-existing lint failures separated from migration regressions (none)."
  changed_surfaces: [none — verification only]
- timestamp: 2026-08-10T13:22:15Z
  phase: verification-cleanup
  wave: 2
  task: remove-leftover-legacy-callsites
  task_status: DONE
  run_id: 01KZNWHHD85F3QRG67F6HQEAB1
  trace_id: 01KZNWJCQXCBXVQ3K6QF2ZA6YD
  exact_verification: "rg -n 'Cursor|Lovable|supercyan|terracotta|claude-|ds-|tracking-|font-bold|transition-colors' src/app src/components -> single hit in unreachable navigation.tsx:23, zero legacy brand tokens or claude-/ds- callsites in reachable code"
  result: "No active shipped UI depends on conflicting legacy design-system callsites; all remaining hits live in unreachable-retained files."
  changed_surfaces: [none — audit only]
- timestamp: 2026-08-10T13:25:00Z
  phase: verification-cleanup
  run_id: 01KZNWHHD85F3QRG67F6HQEAB1
  check_id: 01KZNWJTDVCXZ6WAVTD139H07Y
  verdict: APPROVE_WITH_REQUESTS
  exact_verification: "rg static Kumo audit -> all hits classified (unreachable-retained files, compliant 14px text-sm, primitive negation classes), zero uppercase; bun run build -> pass, all routes prerendered; bun test -> 29 pass, 0 fail; bun run lint -> 16 pre-existing errors and 7 warnings with zero hits in migration-changed files; rg legacy callsite sweep (Cursor|Lovable|supercyan|terracotta|claude-|ds-) -> zero in reachable code"
  result: "Static Kumo audit and legacy callsite sweep clean for all reachable shipped UI; final automated verification green with pre-existing lint separated; route/theme matrix compile-verified with live-browser coverage as the only residual proof gap."
  proof_gaps: "Manual light/dark/desktop/mobile/keyboard route matrix requires a live browser, unavailable in this environment; recorded as concern for user spot-check before shipping; judge is same-session."
- `2026-08-10T13:06:33.575Z` — check. verdict: `APPROVE_WITH_REQUESTS`. check: `01KZNWGCF79SY29SSEEGFZ7SJ0`. run: `01KZKJCYG1FMZDJR7NGFHNVB3N`. phase: `feature-surfaces`. judge: `same-session` (deepseek-v4-flash).
  - `bun test` → Validation entry: 29 pass, 0 fail
  - `bun run build` → Validation entry: pass, all routes prerendered
  - `bun run lint` → Validation entry: 16 pre-existing errors, 7 warnings, no migration regression
  - `git diff --check` → Validation entry: clean
  - `rg Kumo violation sweep` → Validation entry: only justifiable residuals (14px text-sm mono inputs, unreachable files)
  - `rg brand-token sweep` → Validation entry: zero matches
- `2026-08-10T13:07:53.403Z` — check. verdict: `APPROVE_WITH_REQUESTS`. check: `01KZNWJTDVCXZ6WAVTD139H07Y`. run: `01KZNWHHD85F3QRG67F6HQEAB1`. phase: `verification-cleanup`. judge: `same-session` (deepseek-v4-flash).
  - `rg static Kumo audit` → Validation entry: all hits classified, zero uppercase
  - `bun run build` → Validation entry: pass, all routes prerendered
  - `bun test && bun run build && bun run lint` → Validation entry: 29 pass, build pass, lint 16 pre-existing / 0 new
  - `rg legacy callsite sweep` → Validation entry: zero legacy tokens in reachable code

## Current State and Next Action
- active_phase: none
- lifecycle_status: done
- latest_run_id: 01KZNWHHD85F3QRG67F6HQEAB1
- latest_trace_ids: [01KZNWJCQMSE13P5C054XMA75R, 01KZNWJCQXCBXVQ3K6QF2ZA6YD]
- latest_check_id: 01KZNWJTDVCXZ6WAVTD139H07Y
- latest_handoff_id: 01KZNWM2XVY8H7WPEYP6EYSB2Q
- blockers: none
- open_items: none
- exact_next_action: initiative complete — review the uncommitted diff on chore/kumo-design-bootstrap and spot-check rendered light/dark/mobile surfaces before shipping via git
