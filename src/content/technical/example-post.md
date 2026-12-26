---
title: Post title
description: Example post showing every content style.
date: 2026-01-01
tag: tag
# Reference only: shown in `npm run dev`, never published.
draft: true
---

Opening paragraph. The first letter gets a drop cap. This page shows each available content style,
and every kind of code block Expressive Code can draw. View the source of this file
(`src/content/technical/example-post.md`) to see the syntax.

<div class="callout"><strong>Callout:</strong> a highlighted aside. Plain HTML works inside markdown.</div>

## Heading 2

Body text with [a link](#) and `inline code`.

### Heading 3

> A block quote.

## Code blocks

A title on a code block draws an editor tab. Mark lines with `{1, 4-5}`, inserted lines with
`ins={…}`, deleted lines with `del={…}`, and highlight text with a quoted string or `/regex/`:

```js title="src/greet.js" {2} ins={5} del={4} "name"
export function greet(name) {
  const greeting = `Hello, ${name}!`;
  console.log(greeting);
  return undefined;
  return greeting;
}
```

A shell language draws a terminal window. Give it a title, or leave it blank:

```sh title="Installing"
npm install
npm run dev
```

```bash
# Terminal frame with no title
ls -la
```

Add line numbers with `showLineNumbers`, and start them elsewhere with `startLineNumber`:

```python showLineNumbers startLineNumber=10 {11}
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
```

Use `diff` for patches, or `lang` to keep syntax colors in a diff:

```diff lang="ts"
  const total = items.reduce((a, b) => a + b, 0);
- return total / items.length;
+ return items.length ? total / items.length : 0;
```

Fold away the boring parts with `collapse={…}`:

```ts collapse={1-4}
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";

const config = parse(await readFile(join(process.cwd(), "config.yml"), "utf8"));
```

Labeled markers and `frame="none"` for a bare block:

```js frame="none" {"1":2} {"2":4}
function add(a, b) {
  const sum = a + b;

  return sum;
}
```

Every block gets a copy button in the top-right corner.
