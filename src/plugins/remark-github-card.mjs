import { visit } from "unist-util-visit";

const REPO_RE = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;

export function remarkGithubCard() {
	return (tree) => {
		visit(tree, "leafDirective", (node) => {
			if (node.name !== "github") return;
			const repo = node.attributes?.repo?.trim();
			if (!repo || !REPO_RE.test(repo)) return;

			const [owner, name] = repo.split("/");
			if (!node.data) {
				node.data = {};
			}
			node.data.hName = "a";
			node.data.hProperties = {
				href: `https://github.com/${repo}`,
				target: "_blank",
				rel: "noopener noreferrer",
				className: ["gh-repo-card"],
				"data-repo": repo,
			};
			node.children = [
				{
					type: "html",
					value: `<span class="gh-repo-header"><span class="gh-repo-owner">${owner} /</span> <strong class="gh-repo-name">${name}</strong></span><span class="gh-repo-meta">GitHub Repository &rarr;</span>`,
				},
			];
		});
	};
}
