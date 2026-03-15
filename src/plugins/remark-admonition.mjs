import { visit } from "unist-util-visit";

const ADMONITION_TYPES = new Set(["note", "tip", "info", "warning", "caution", "important"]);

const TITLES = {
	note: "NOTE",
	tip: "TIP",
	info: "INFO",
	warning: "WARNING",
	caution: "CAUTION",
	important: "IMPORTANT",
};

export function remarkAdmonition() {
	return (tree) => {
		visit(tree, "containerDirective", (node) => {
			const type = node.name?.toLowerCase();
			if (!type || !ADMONITION_TYPES.has(type)) return;

			if (!node.data) {
				node.data = {};
			}
			const data = node.data;
			data.hName = "aside";
			data.hProperties = {
				className: ["admonition", `admonition-${type}`],
				"data-admonition-title": TITLES[type] ?? type.toUpperCase(),
			};
		});
	};
}
