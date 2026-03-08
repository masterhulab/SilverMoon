import { toString as mdastToString } from "mdast-util-to-string";

const CJK_RE = /[\u4e00-\u9fff\u3400-\u4dbf]/g;

export function remarkReadingTime() {
	return (tree, { data }) => {
		const text = mdastToString(tree);
		const cjkCount = (text.match(CJK_RE) || []).length;
		const latinText = text.replace(CJK_RE, " ").trim();
		const latinCount = latinText ? latinText.split(/\s+/).filter(Boolean).length : 0;

		const words = cjkCount + latinCount;
		const minutes = Math.max(1, Math.ceil(cjkCount / 300 + latinCount / 200));

		data.astro.frontmatter.words = words;
		data.astro.frontmatter.minutes = minutes;
	};
}
