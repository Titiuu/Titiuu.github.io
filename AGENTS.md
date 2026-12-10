# Repository Guidelines

## Project Boundaries

Keep the blog compatible with static hosting and dependency-light; prefer plain browser APIs over new build tooling. Treat CDN additions as project dependencies and document why they are needed. Do not commit secrets or tokens.

`blog-data.js` is generated; do not edit it by hand. After adding, deleting, or renaming posts, regenerate it with `scripts/generate-blog-data.mjs`. Keep the index in sync when publishing posts; exclude `notes/`.

## Writing Conventions

- `notes/` is reserved for the author's own notes, collected material, and future blog content. Do not use it for generated outlines, drafts, research summaries, or temporary workspaces unless explicitly requested. This boundary overrides writing skills' default working directories.
- Reference source files with repository-relative paths or public links; never include personal development environment paths in article content. Keep source links in the final reference section, including links to paper sections or tables. Preserve factual attribution in prose; add inline source links only when explicitly requested.
- After completing a post, remove task-generated outlines, draft versions, source summaries, preview screenshots, and empty temporary directories. Keep the final article, required images, and generated index; preserve existing notes and unrelated files. This cleanup rule overrides skills' artifact-retention defaults unless the user explicitly asks to retain intermediates.

## Blog Writing

- 新写、扩写和润色博客时，使用 `blog-draft` 与 `natural-chinese-writing`，从构思阶段执行自然表达要求。
- 以作者 notes、明确反馈和 Plan 阶段确认的判断为立场依据，保留有辨识度的表达、观点力度和优先级。文章可以有明确取舍，无须覆盖所有角度。
- 写作阶段不擅自收窄已确认观点，不为普通反例、潜在误读或显得周全增加正文。新发现足以推翻核心结论的事实问题，在正文外说明证据与影响，解决后再完成相关论证；其他部分继续推进。
- 必要技术条件放在相关论述处，避免重复设防。不要凭空制造作者经历或个人立场。

## Choosing Content Formats

Choose the form that serves the content; avoid diagrams or tables that repeat the prose sentence by sentence.

| Form | Purpose |
| --- | --- |
| Prose | Explain concepts, conditions, causal relationships, reasoning, and conclusions; provide necessary context for visuals. |
| Tables | Align shared dimensions for comparisons, mappings, selection criteria, and parameter lists. |
| Mermaid flowcharts | Show steps, dependencies, branches, state transitions, and simple component relationships. |
| SVG | Precisely express position, size, alignment, nesting, and parallel relationships, such as request swimlanes, batch composition, scheduling rounds, memory layouts, and tensor structures. |

Prefer SVG for layouts showing concurrent requests and scheduling. Write SVG directly when appropriate; no plotting library is required.

## SVG Assets and Validation

- Store article images in `assets/images/<topic>/` with descriptive filenames.
- Use image paths relative to the Markdown article file. The web reader resolves these against the article URL, supporting editor previews and deployment under a subpath.
- Give SVGs a `viewBox`, readable text, coordinated colors, and descriptive information such as a title and description. Pair colors with labels to convey meaning.
- Default SVG display width to **480px**; set explicit width and height with a matching `viewBox` aspect ratio, and scale down proportionally on narrow screens. Use **400px** for simple diagrams or **600–760px** when horizontal relationships require more space. Let content determine height; avoid excessive whitespace and unnecessary enlargement.
- Judge typography at the final display size: default to **16px** body text, **18px** section headings, **20px** diagram titles, and **14px** supporting notes. Check desktop and mobile rendering before delivery and correct oversized or undersized text caused by scaling. Use the illustrations in `blogs/tech/2026-12-09-agent-task-evaluation.md` as a reference.
- Clearly distinguish rounds, time, counts, and proportions. Label teaching models and drawings that are not to scale.
- Verify asset paths, SVG structure, browser rendering, and narrow-screen readability. State any checks the available environment prevents.

## Verification and Pull Requests

Match verification to the change: check JavaScript syntax for code changes and manually exercise affected browser behavior. For reader changes, cover affected navigation, search, sorting, direct post links, and Markdown rendering, including tables, code blocks, and Mermaid diagrams.

Pull requests should include a concise summary, verification steps, screenshots for visual changes, and whether generated data files were refreshed.
