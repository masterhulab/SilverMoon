import fs from "node:fs";
import path from "node:path";

const title = process.argv.slice(2).join(" ").trim();
if (!title) {
	console.error("Usage: pnpm new-post <article-title>");
	process.exit(1);
}

const slug = title
	.toLowerCase()
	.replace(/[^\p{L}\p{N}\s-]/gu, "")
	.trim()
	.replace(/\s+/g, "-");

const now = new Date();
const pad = (n) => String(n).padStart(2, "0");
const published = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

const targetDir = path.resolve("src/content/posts");
fs.mkdirSync(targetDir, { recursive: true });
const filePath = path.join(targetDir, `${slug || "new-post"}.md`);

if (fs.existsSync(filePath)) {
	console.error(`File already exists: ${filePath}`);
	process.exit(1);
}

const content = `---
title: ${JSON.stringify(title)}
published: ${published}
description: ""
category: OpenBMC
tags:
  - OpenBMC
# series: ""
draft: false
pinned: false
---

`;

fs.writeFileSync(filePath, content, "utf8");
console.log(`Created: ${filePath}`);
