import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const BINARY_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".ico", ".woff2", ".ttf"]);
const REQUIRED_FILES = [
	"index.html",
	"404.html",
	"rss.xml",
	"robots.txt",
	"sitemap-index.xml",
	path.join("pagefind", "pagefind.js"),
];

const errors = [];

// 1. Check LF line endings on tracked text files
const tracked = execFileSync("git", ["ls-files"], { cwd: ROOT, encoding: "utf8" })
	.split(/\r?\n/)
	.filter(Boolean);

const crlfFiles = [];
for (const rel of tracked) {
	const ext = path.extname(rel).toLowerCase();
	if (BINARY_EXTS.has(ext)) continue;
	const full = path.join(ROOT, rel);
	if (!fs.existsSync(full)) continue;
	const buf = fs.readFileSync(full);
	if (buf.includes(Buffer.from("\r\n"))) {
		crlfFiles.push(rel);
	}
}
if (crlfFiles.length > 0) {
	errors.push(`CRLF line endings found (${crlfFiles.length}): ${crlfFiles.join(", ")}`);
}

// 2. Check required build outputs
if (!fs.existsSync(DIST)) {
	errors.push("dist/ directory does not exist. Run `pnpm build` first.");
} else {
	for (const rel of REQUIRED_FILES) {
		if (!fs.existsSync(path.join(DIST, rel))) {
			errors.push(`Missing required build output: dist/${rel.replace(/\\/g, "/")}`);
		}
	}
}

// 3. Walk dist/**/*.html and scan internal links & undefined text leaks
function walkHtml(dir) {
	const out = [];
	if (!fs.existsSync(dir)) return out;
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			out.push(...walkHtml(full));
		} else if (entry.name.endsWith(".html")) {
			out.push(full);
		}
	}
	return out;
}

const htmlFiles = walkHtml(DIST);
const brokenLinks = [];
const undefLeaks = [];
const linkRe = /(?:href|src)=["'](\/[^"'#?]+)/g;

for (const file of htmlFiles) {
	const rel = path.relative(DIST, file).replace(/\\/g, "/");
	const html = fs.readFileSync(file, "utf8");
	const noScripts = html.replace(/<script[\s\S]*?<\/script>/gi, "");

	if (noScripts.includes(">undefined<")) {
		undefLeaks.push(rel);
	}

	linkRe.lastIndex = 0;
	for (let m = linkRe.exec(html); m !== null; m = linkRe.exec(html)) {
		const rawPath = m[1];
		if (rawPath.startsWith("//")) continue;
		let decoded;
		try {
			decoded = decodeURIComponent(rawPath);
		} catch {
			decoded = rawPath;
		}
		const target = decoded.replace(/^\/+/, "");
		const cand1 = path.join(DIST, target);
		const cand2 = path.join(DIST, target, "index.html");
		if (!fs.existsSync(cand1) && !fs.existsSync(cand2)) {
			brokenLinks.push(`${rel} -> ${rawPath}`);
		}
	}
}

if (undefLeaks.length > 0) {
	errors.push(`Literal ">undefined<" leaks found: ${undefLeaks.join(", ")}`);
}
if (brokenLinks.length > 0) {
	errors.push(`Broken internal links (${brokenLinks.length}): ${brokenLinks.slice(0, 10).join("; ")}`);
}

console.log(
	`verify-site: checked ${tracked.length} tracked files, ${htmlFiles.length} HTML pages, ${crlfFiles.length} CRLF, ${brokenLinks.length} broken links, ${undefLeaks.length} undefined leaks.`,
);

if (errors.length > 0) {
	for (const err of errors) {
		console.error(`ERROR: ${err}`);
	}
	process.exit(1);
}
