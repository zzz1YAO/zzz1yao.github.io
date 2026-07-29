# Homepage Content Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the homepage identity, research summary, supervisor links, and page structure according to the approved design.

**Architecture:** Keep the existing static HTML/CSS/JavaScript architecture. Make content and structure changes in `index.html`, remove orphaned presentation rules from `styles.css`, and add a small PowerShell regression test that checks the published markup contract.

**Tech Stack:** HTML5, CSS3, vanilla JavaScript, PowerShell

## Global Constraints

- The title must be exactly `Ziyi Liu | PhD in HKUST`.
- The hero research text must be exactly `My current research focuses on MLLM agents, data science agents, and other LLM-based systems.`
- The complete Research Interests section and navigation entry must be removed.
- The supervisor must appear only in the hero badge and Education entry.
- Both supervisor references must link to `https://raymondhliu.github.io/` with `target="_blank"` and `rel="noopener noreferrer"`.
- No visitor-facing `incoming` text may remain.
- Preserve the existing palette, typography, responsive behavior, and reduced-motion behavior.

---

### Task 1: Homepage content and structure

**Files:**
- Create: `tests/homepage-content.tests.ps1`
- Modify: `index.html`
- Modify: `styles.css`

**Interfaces:**
- Consumes: Existing static homepage markup and CSS selectors.
- Produces: Updated semantic HTML, two safe supervisor links, and CSS with no orphaned research-card rules.

- [ ] **Step 1: Write the failing regression test**

Create `tests/homepage-content.tests.ps1` with assertions that:

- require the approved document and social-sharing titles;
- require the approved hero research sentence;
- reject visitor-facing `incoming`;
- reject `#research`, `id="research"`, `Research Interests`, `.research-areas`, and `.research-item`;
- require exactly two links to the approved supervisor URL;
- require both links to contain `target="_blank"` and `rel="noopener noreferrer"`;
- require the Education date to be `Fall 2026`.

- [ ] **Step 2: Run the regression test and verify RED**

Run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tests/homepage-content.tests.ps1
```

Expected: FAIL because the old title, `incoming`, Research Interests section, and missing supervisor links still exist.

- [ ] **Step 3: Implement the approved HTML changes**

In `index.html`:

- replace the document, Open Graph, and Twitter titles with `Ziyi Liu | PhD in HKUST`;
- revise description metadata to use the approved current research direction and remove `incoming`;
- change the hero subtitle to `PhD Student in Artificial Intelligence at The Hong Kong University of Science and Technology (Guangzhou)`;
- replace `.profile-meta` with the exact approved research sentence;
- link the hero supervisor badge;
- remove the Research navigation item and entire Research Interests section;
- rewrite the About introduction without the repeated supervisor reference or `incoming`;
- align the About research paragraph and glance-card interests with MLLM agents and data science agents;
- change the Education date to `Fall 2026`;
- link the Education supervisor reference.

- [ ] **Step 4: Remove orphaned research-card CSS**

In `styles.css`, remove:

- `.research-item h3` from the shared typography selector;
- `.research-areas`, `.research-item`, `.research-item:hover`, and `.research-item h3` rules;
- `.research-areas` from the responsive grid selector.

Add link styling scoped to `.hero-badges a` and `.experience-advisor a`, including visible hover and `:focus-visible` states that reuse the existing blue/gold palette.

- [ ] **Step 5: Run regression and static-reference checks**

Run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tests/homepage-content.tests.ps1
git diff --check
```

Expected: all homepage assertions pass and `git diff --check` exits 0.

Check every relative `href` and `src` in `index.html` resolves to a local file, and confirm there are zero missing assets.

- [ ] **Step 6: Render and inspect**

Serve the repository locally and inspect desktop and mobile widths. Confirm:

- navigation and section spacing remain balanced after removing Research Interests;
- both supervisor links work and have clear hover/focus treatment;
- there are no console errors or failed local resources;
- the mobile hero and navigation do not overflow.

- [ ] **Step 7: Commit and push**

```powershell
git add index.html styles.css tests/homepage-content.tests.ps1 docs/superpowers/plans/2026-07-29-homepage-content-refinement.md
git commit -m "Refine homepage research profile"
git push origin main
```

After pushing, compare local `HEAD` with `origin/main` and verify `https://zzz1yao.github.io/`.
