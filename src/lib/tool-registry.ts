/**
 * Tool Registry - Central registry for all study tools.
 * Provides a plugin system where tools can be registered and discovered automatically.
 */

import type {
  ToolConfig,
  ToolModule,
  ToolRegistry,
  ToolCategory,
  CategoryInfo,
} from "@/types/tool";

// Category metadata
const CATEGORY_INFO: Record<ToolCategory, Omit<CategoryInfo, "count">> = {
  study: {
    id: "study",
    name: "Study Tools",
    description: "Core tools for effective studying and retention",
    icon: "book-open",
  },
  writing: {
    id: "writing",
    name: "Writing Tools",
    description: "Tools for essays, notes, and written assignments",
    icon: "pen-tool",
  },
  math: {
    id: "math",
    name: "Math Tools",
    description: "Calculators, formula helpers, and math practice",
    icon: "calculator",
  },
  science: {
    id: "science",
    name: "Science Tools",
    description: "Tools for biology, chemistry, physics, and more",
    icon: "flask-conical",
  },
  productivity: {
    id: "productivity",
    name: "Productivity Tools",
    description: "Timers, planners, and organization helpers",
    icon: "clock",
  },
  "test-prep": {
    id: "test-prep",
    name: "Test Prep",
    description: "SAT, ACT, and exam preparation tools",
    icon: "target",
  },
  language: {
    id: "language",
    name: "Language Tools",
    description: "Vocabulary, grammar, and language learning",
    icon: "languages",
  },
  other: {
    id: "other",
    name: "Other Tools",
    description: "Miscellaneous useful tools",
    icon: "tool",
  },
};

class ToolRegistryImpl implements ToolRegistry {
  private tools: Map<string, ToolModule> = new Map();
  private initialized = false;

  register(tool: ToolModule): void {
    if (this.tools.has(tool.config.id)) {
      console.warn(
        `Tool with ID "${tool.config.id}" already registered. Overwriting.`,
      );
    }
    this.tools.set(tool.config.id, tool);
  }

  get(id: string): ToolModule | undefined {
    return this.tools.get(id);
  }

  getAll(): ToolModule[] {
    return Array.from(this.tools.values());
  }

  getByCategory(category: ToolCategory): ToolModule[] {
    return this.getAll().filter((tool) => tool.config.category === category);
  }

  getFeatured(): ToolModule[] {
    return this.getAll().filter((tool) => tool.config.featured);
  }

  search(query: string): ToolModule[] {
    const lowerQuery = query.toLowerCase().trim();
    if (!lowerQuery) return this.getAll();

    return this.getAll().filter((tool) => {
      const config = tool.config;
      return (
        config.name.toLowerCase().includes(lowerQuery) ||
        config.description.toLowerCase().includes(lowerQuery) ||
        config.tags?.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
        config.category.toLowerCase().includes(lowerQuery)
      );
    });
  }

  getCategories(): CategoryInfo[] {
    const tools = this.getAll();
    const categoryCounts: Record<ToolCategory, number> = {
      study: 0,
      writing: 0,
      math: 0,
      science: 0,
      productivity: 0,
      "test-prep": 0,
      language: 0,
      other: 0,
    };

    tools.forEach((tool) => {
      categoryCounts[tool.config.category]++;
    });

    return (Object.keys(CATEGORY_INFO) as ToolCategory[])
      .map((cat) => ({
        ...CATEGORY_INFO[cat],
        count: categoryCounts[cat],
      }))
      .filter((cat) => cat.count > 0);
  }
}

// Singleton instance
export const toolRegistry = new ToolRegistryImpl();

/**
 * Helper function to register a tool with validation.
 * Use this in each tool's index.ts file.
 */
export function registerTool(tool: ToolModule): void {
  // Validate required fields
  if (!tool.config?.id) {
    throw new Error("Tool must have a config.id");
  }
  if (!tool.config?.name) {
    throw new Error(`Tool "${tool.config.id}" must have a name`);
  }
  if (!tool.config?.route) {
    throw new Error(`Tool "${tool.config.id}" must have a route`);
  }
  if (!tool.component) {
    throw new Error(`Tool "${tool.config.id}" must have a component`);
  }

  toolRegistry.register(tool);
}

/**
 * Get the tool registry instance.
 * Use this in components to access tools.
 */
export function getToolRegistry(): ToolRegistry {
  return toolRegistry;
}
