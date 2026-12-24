"use client";

import { useEffect } from "react";
import { agentTools } from "@/lib/agent-content";

type ModelContext = {
  registerTool: (tool: {
    name: string; description: string; inputSchema: object;
    annotations: { readOnlyHint: boolean };
    execute: (args: unknown) => unknown;
  }, options: { signal: AbortSignal }) => void | Promise<void>;
};

export default function WebMCP() {
  useEffect(() => {
    const context = (document as Document & { modelContext?: ModelContext }).modelContext ??
      (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!context || typeof context.registerTool !== "function") return;
    const controller = new AbortController();
    for (const tool of agentTools) {
      try {
        Promise.resolve(context.registerTool({
          ...tool,
          annotations: { readOnlyHint: true },
          execute: (args) => {
            const locale = args && typeof args === "object" && "locale" in args && args.locale === "ar" ? "ar" : "en";
            return tool.execute(locale);
          },
        }, { signal: controller.signal })).catch(() => {});
      } catch { /* Browser may not permit registration. */ }
    }
    return () => controller.abort();
  }, []);
  return null;
}
