/**
 * Server-side tools registry entry.
 * This file is imported only on the server to register tool metadata and
 * components for dynamic tool pages and static generation.
 */

import { registerTool } from "@/lib/tool-registry";
import type { ToolModule } from "@/types/tool";
import { ElaBookArchiveTool } from "@/tools/ela-book-archive";
import { ElaBookDiscussionTool } from "@/tools/ela-book-discussion";
import { EssayFeedbackTool } from "@/tools/essay-feedback";

const elaBookArchiveToolModule: ToolModule = {
  config: {
    id: "ela-book-archive",
    name: "ELA Book Archive",
    description:
      "Browse annotated book notes, ratings, and recommendations from the ELA community.",
    longDescription:
      "A searchable archive for ELA book themes, symbols, character notes, and community-recommended readings. Use it to support essays and classroom discussions.",
    category: "writing",
    icon: "book-open",
    route: "/tools/ela-book-archive",
    featured: true,
    version: "1.0.0",
    author: "Tools2Learn",
    tags: ["ELA", "archive", "books", "themes", "symbols", "recommendations"],
    estimatedTime: 5,
    difficulty: "beginner",
  },
  component: ElaBookArchiveTool,
};

const elaBookDiscussionToolModule: ToolModule = {
  config: {
    id: "ela-book-discussion",
    name: "ELA Book Discussion",
    description:
      "Discuss books, share analysis, and vote on the strongest perspectives for the archive.",
    longDescription:
      "A space to discuss themes, symbols, and character arcs in books. Students submit perspectives, and the winning ideas are added to the ELA Book Archive.",
    category: "writing",
    icon: "pen-tool",
    route: "/tools/ela-book-discussion",
    featured: true,
    version: "1.0.0",
    author: "Tools2Learn",
    tags: ["ELA", "discussion", "books", "themes", "symbols", "polls"],
    estimatedTime: 5,
    difficulty: "beginner",
  },
  component: ElaBookDiscussionTool,
};

const essayFeedbackToolModule: ToolModule = {
  config: {
    id: "essay-feedback",
    name: "Essay Feedback",
    description:
      "Post essays for feedback from other students and improve your writing with community insights.",
    longDescription:
      "A peer feedback tool that lets students share essay excerpts and receive suggestions for improvement. Ideal for drafts, thesis statements, and revisions.",
    category: "writing",
    icon: "file-text",
    route: "/tools/essay-feedback",
    featured: true,
    version: "1.0.0",
    author: "Tools2Learn",
    tags: ["essay", "feedback", "writing", "peer review", "ELA"],
    estimatedTime: 10,
    difficulty: "beginner",
  },
  component: EssayFeedbackTool,
};

registerTool(elaBookArchiveToolModule);
registerTool(elaBookDiscussionToolModule);
registerTool(essayFeedbackToolModule);
