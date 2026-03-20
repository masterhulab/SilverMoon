import { visit } from "unist-util-visit";

export function remarkMermaid() {
	return (tree) => {
		visit(tree, "code", (node, index, parent) => {
			if (node.lang !== "mermaid" || !parent || typeof index !== "number") return;
			parent.children[index] = {
				type: "html",
				value: `<div class="mermaid-wrapper"><pre class="mermaid">${node.value
					.replace(/&/g, "&amp;")
					.replace(/</g, "&lt;")
					.replace(/>/g, "&gt;")}</pre></div>`,
			};
		});
	};
}
