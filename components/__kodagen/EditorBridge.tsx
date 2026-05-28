"use client";

import { useEffect, useState } from "react";

export default function EditorBridge() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    function onMessage(e: MessageEvent) {
      const data = e.data;
      if (!data || typeof data !== "object") return;
      if (data.kind === "kodagen:enable-edit") setEnabled(true);
      else if (data.kind === "kodagen:disable-edit") setEnabled(false);
    }
    window.addEventListener("message", onMessage);
    try { window.parent?.postMessage({ kind: "kodagen:bridge-ready" }, "*"); } catch {}
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const UTILITY_PREFIXES = ["relative","absolute","fixed","sticky","static","flex","grid","block","inline","hidden","container","overflow","z-","min-","max-","w-","h-","m-","mx-","my-","mt-","mr-","mb-","ml-","p-","px-","py-","pt-","pr-","pb-","pl-","bg-","text-","font-","border","rounded","items-","justify-","gap-","space-"];
    const isUtility = (cls: string) => UTILITY_PREFIXES.some((p) => cls === p.replace("-", "") || cls.startsWith(p));

    function fileToSectionName(file: string): string {
      const base = file.split("/").pop()?.replace(/\.(tsx?|jsx?)$/i, "") ?? "";
      return base.replace(/([a-z])([A-Z])/g, "$1 $2") || "section";
    }

    function findTarget(el: Element | null) {
      let containerEl: HTMLElement | null = null;
      let cur: Element | null = el;
      while (cur && cur !== document.body) {
        const h = cur as HTMLElement;
        const tag = h.tagName.toLowerCase();
        if (h.dataset?.kodagenSection || tag === "section" || tag === "header" || tag === "footer" || tag === "nav" || tag === "aside" || tag === "main") {
          containerEl = h; break;
        }
        cur = h.parentElement;
      }
      if (!containerEl) return null;

      let file: string | undefined, line: number | undefined;
      let dsCur: Element | null = containerEl;
      while (dsCur && dsCur !== document.body) {
        const h = dsCur as HTMLElement;
        const ds = h.getAttribute?.("data-source");
        if (ds) { const m = ds.match(/^(.+?):(\d+)/); if (m) { file = m[1]; line = Number(m[2]); break; } }
        dsCur = h.parentElement;
      }

      const explicit = (containerEl as any).dataset?.kodagenSection;
      const tag = containerEl.tagName.toLowerCase();
      let sectionName = explicit || "";
      if (!sectionName && file) sectionName = fileToSectionName(file);
      if (!sectionName && ["header","footer","nav","aside","main"].includes(tag)) sectionName = tag;
      if (!sectionName && typeof containerEl.className === "string") {
        const tokens = containerEl.className.split(/\s+/);
        const semantic = tokens.find((t) => t && !isUtility(t));
        if (semantic) sectionName = semantic;
      }
      sectionName = sectionName || "section";
      return { section: sectionName, file, line, el: containerEl };
    }

    let lastHover: HTMLElement | null = null, selected: HTMLElement | null = null;
    const HOVER_OUTLINE = "2px solid #3b82f6";
    const SELECTED_OUTLINE = "3px solid #2563eb";
    const label = document.createElement("div");
    label.style.cssText = "position:fixed;z-index:2147483647;pointer-events:none;background:#2563eb;color:white;font:600 11px/1 system-ui;padding:4px 8px;border-radius:6px;opacity:0;white-space:nowrap;transition:opacity 80ms";
    document.body.appendChild(label);

    const clearOutline = (el: HTMLElement | null) => { if (!el || el === selected) return; el.style.outline = ""; el.style.boxShadow = ""; el.style.cursor = ""; };
    const clearSelected = () => { if (selected) { selected.style.outline = ""; selected.style.boxShadow = ""; selected.style.cursor = ""; } selected = null; };

    function onMove(e: MouseEvent) {
      const found = findTarget(e.target as Element);
      if (found?.el === lastHover) return;
      clearOutline(lastHover);
      if (found && found.el !== selected) {
        found.el.style.outline = HOVER_OUTLINE; found.el.style.outlineOffset = "-2px"; found.el.style.cursor = "pointer";
        lastHover = found.el; label.textContent = `Edit ${found.section}`; label.style.left = `${e.clientX + 12}px`; label.style.top = `${e.clientY - 28}px`; label.style.opacity = "1";
      } else { lastHover = null; label.style.opacity = "0"; }
    }

    function onClick(e: MouseEvent) {
      const found = findTarget(e.target as Element);
      if (!found) return;
      e.preventDefault(); e.stopPropagation();
      clearSelected(); selected = found.el; selected.style.outline = SELECTED_OUTLINE; selected.style.outlineOffset = "-3px";
      try { window.parent?.postMessage({ kind: "kodagen:section-clicked", section: found.section, file: found.file, line: found.line }, "*"); } catch {}
    }

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") { clearSelected(); try { window.parent?.postMessage({ kind: "kodagen:exit-edit" }, "*"); } catch {} }
    }

    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("click", onClick, true);
    document.addEventListener("keydown", onKey, true);
    document.body.style.cursor = "crosshair";

    return () => {
      document.removeEventListener("mousemove", onMove, true);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("keydown", onKey, true);
      clearSelected(); clearOutline(lastHover);
      try { document.body.removeChild(label); } catch {}
      document.body.style.cursor = "";
    };
  }, [enabled]);

  return null;
}
