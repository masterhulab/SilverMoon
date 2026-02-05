import { siteConfig } from "@/config/site";
import type { ThemeMode } from "@/types/config";

const MODE_KEY = "mh-theme-mode";
const HUE_KEY = "mh-theme-hue";

export function getStoredMode(): ThemeMode {
	if (typeof localStorage === "undefined") return siteConfig.theme.defaultMode;
	const saved = localStorage.getItem(MODE_KEY);
	if (saved === "light" || saved === "dark" || saved === "system") return saved;
	return siteConfig.theme.defaultMode;
}

export function getStoredHue(): number {
	if (typeof localStorage === "undefined") return siteConfig.theme.defaultHue;
	const raw = localStorage.getItem(HUE_KEY);
	const parsed = raw ? Number.parseInt(raw, 10) : Number.NaN;
	if (!Number.isNaN(parsed) && parsed >= 0 && parsed <= 360) return parsed;
	return siteConfig.theme.defaultHue;
}

export function resolveIsDark(mode: ThemeMode): boolean {
	if (mode === "dark") return true;
	if (mode === "light") return false;
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyThemeMode(mode: ThemeMode): void {
	localStorage.setItem(MODE_KEY, mode);
	const isDark = resolveIsDark(mode);
	document.documentElement.classList.toggle("dark", isDark);
	document.documentElement.dataset.theme = isDark ? "github-dark" : "github-light";
	window.dispatchEvent(new CustomEvent("mh:theme-change", { detail: { isDark, mode } }));
}

let systemThemeBound = false;

export function setupSystemThemeListener(): void {
	if (systemThemeBound || typeof window === "undefined") return;
	systemThemeBound = true;
	const media = window.matchMedia("(prefers-color-scheme: dark)");
	media.addEventListener("change", () => {
		if (getStoredMode() !== "system") return;
		const isDark = media.matches;
		document.documentElement.classList.toggle("dark", isDark);
		document.documentElement.dataset.theme = isDark ? "github-dark" : "github-light";
		window.dispatchEvent(
			new CustomEvent("mh:theme-change", { detail: { isDark, mode: "system" } }),
		);
	});
}

export function applyHue(hue: number): void {
	const clamped = Math.max(0, Math.min(360, Math.round(hue)));
	localStorage.setItem(HUE_KEY, String(clamped));
	document.documentElement.style.setProperty("--hue", String(clamped));
}

export function resetHue(): number {
	const def = siteConfig.theme.defaultHue;
	applyHue(def);
	return def;
}
