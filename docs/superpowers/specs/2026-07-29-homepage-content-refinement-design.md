# Homepage Content Refinement Design

## Goal

Update the academic homepage to reflect Ziyi Liu's current PhD identity and
research direction while reducing repeated information and removing the
outdated research-interest cards.

## Content Changes

- Use `Ziyi Liu | PhD in HKUST` for the document title and social-sharing
  titles.
- Remove `incoming` from the hero, About section, metadata, and Education
  timeline.
- Replace the hero research summary with:
  `My current research focuses on MLLM agents, data science agents, and other
  LLM-based systems.`
- Remove the complete Research Interests section and its navigation link.
- Keep the supervisor in two useful contexts:
  - Hero badge: `Supervisor: Hao Liu`
  - Education entry: `Supervisor: Prof. Hao Liu`
- Link both supervisor references to
  `https://raymondhliu.github.io/`, opening in a new tab with
  `rel="noopener noreferrer"`.
- Remove the repeated supervisor clause from the About introduction.
- Show the HKUST(GZ) Education date as `Fall 2026`.

## Visual Direction

Preserve the existing academic visual system: deep blue headings, warm gold
accents, Fraunces display typography, Plus Jakarta Sans body typography, soft
cards, and restrained motion. Removing the research cards should make the page
shorter and more focused; no replacement component will be introduced.

The hero remains the primary identity statement. The revised research sentence
becomes its supporting thesis, while the linked supervisor badge remains a
compact, discoverable academic relationship.

## Responsive and Accessibility Requirements

- Supervisor links must retain visible hover and keyboard-focus states.
- The badge link must remain legible and usable on mobile layouts.
- Removing the Research navigation item must not leave broken fragment links.
- Existing reduced-motion behavior and responsive breakpoints must remain
  unchanged.

## Verification

- Confirm the old title, `incoming`, and Research Interests markup no longer
  appear in the published HTML.
- Confirm both supervisor links use the approved URL and safe external-link
  attributes.
- Confirm every remaining local image, stylesheet, and script reference exists.
- Render the page at desktop and mobile widths and check navigation, spacing,
  link states, and browser-console errors.
- Verify the deployed GitHub Pages URL after pushing.
