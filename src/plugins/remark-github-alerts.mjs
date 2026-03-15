import { visit } from "unist-util-visit";

const ALERT_RE = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i;

export function remarkGithubAlerts() {
	return (tree) => {
		visit(tree, "blockquote", (node) => {
			const firstChild = node.children?.[0];
			if (firstChild?.type !== "paragraph") return;
			const firstText = firstChild.children?.[0];
			if (firstText?.type !== "text") return;

			const match = firstText.value.match(ALERT_RE);
			if (!match) return;

			const type = match[1].toLowerCase();
			firstText.value = firstText.value.slice(match[0].length);
			if (!firstText.value.trim() && firstChild.children.length === 1) {
				node.children.shift();
			}

			if (!node.data) {
				node.data = {};
			}
			node.data.hName = "aside";
			node.data.hProperties = {
				className: ["admonition", `admonition-${type}`],
				"data-admonition-title": type.toUpperCase(),
			};
		});
	};
}
