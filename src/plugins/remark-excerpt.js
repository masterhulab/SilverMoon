import { toString as mdastToString } from "mdast-util-to-string";

export function remarkExcerpt() {
	return (tree, { data }) => {
		let excerpt = "";
		for (const node of tree.children) {
			if (node.type !== "paragraph") continue;
			excerpt = mdastToString(node).trim();
			if (excerpt) break;
		}
		data.astro.frontmatter.excerpt = excerpt.length > 160 ? `${excerpt.slice(0, 157)}...` : excerpt;
	};
}
