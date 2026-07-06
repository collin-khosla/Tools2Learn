/**
 * Dynamic Tool Page - Renders individual tool based on toolId.
 * Uses the ToolPageTemplate for consistent layout.
 */

import { notFound } from "next/navigation";
import { getToolRegistry } from "@/lib/tool-registry";
import { initializeToolRegistry } from "@/lib/tool-registry.server";
import { ToolPageTemplate } from "@/components/layout";
import { normalizeRouteParam } from "@/lib/utils";

interface ToolPageProps {
  params: Promise<{ toolId?: string | string[] }>;
}

export async function generateStaticParams() {
  await initializeToolRegistry();
  const registry = getToolRegistry();
  const tools = registry.getAll();
  return tools.map((tool) => ({ toolId: tool.config.id }));
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { toolId: rawToolId } = await params;
  const toolId = normalizeRouteParam(rawToolId);
  await initializeToolRegistry();
  const registry = getToolRegistry();
  const toolModule = registry.get(toolId);

  if (!toolModule) {
    notFound();
  }

  const { config, component: ToolComponent } = toolModule;

  return (
    <ToolPageTemplate tool={config} instructions={config.longDescription}>
      <ToolComponent config={config} />
    </ToolPageTemplate>
  );
}
