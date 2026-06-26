/**
 * Tools Index - Auto-imports all study tools.
 * Add new tools by creating a folder in src/tools/ and exporting from here.
 */

// Import all tools - each tool registers itself via registerTool()
import "@/tools/ela-book-archive";
import "@/tools/ela-book-discussion";
import "@/tools/essay-feedback";

// Re-export the registry for easy access
export {
  toolRegistry,
  registerTool,
  getToolRegistry,
} from "@/lib/tool-registry";
