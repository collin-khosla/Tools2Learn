/**
 * Core type definitions for the Tools2Learn plugin system.
 * These types define the contract that all study tools must follow.
 */

export type ToolCategory =
  | 'study'
  | 'writing'
  | 'math'
  | 'science'
  | 'productivity'
  | 'test-prep'
  | 'language'
  | 'other';

export interface ToolConfig {
  /** Unique identifier for the tool (used in routes, keys, etc.) */
  id: string;

  /** Display name of the tool */
  name: string;

  /** Short description shown in tool cards and search results */
  description: string;

  /** Longer description for the tool page */
  longDescription?: string;

  /** Category for filtering and organization */
  category: ToolCategory;

  /** Icon name (from lucide-react or custom) */
  icon: string;

  /** Route path for the tool (e.g., '/tools/flashcards') */
  route: string;

  /** Whether this tool is featured on the homepage */
  featured: boolean;

  /** Tool version for cache busting and updates */
  version: string;

  /** Author/maintainer of the tool */
  author?: string;

  /** Tags for search and discovery */
  tags?: string[];

  /** Estimated time to complete a session (in minutes) */
  estimatedTime?: number;

  /** Difficulty level */
  difficulty?: 'beginner' | 'intermediate' | 'advanced';

  /** Whether the tool is currently in beta */
  beta?: boolean;

  /** Custom metadata for tool-specific features */
  metadata?: Record<string, unknown>;
}

export interface ToolModule {
  /** The tool's configuration */
  config: ToolConfig;

  /** The main React component for the tool's interface */
  component: React.ComponentType<ToolProps>;

  /** Optional: Component for tool-specific settings */
  settingsComponent?: React.ComponentType<ToolSettingsProps>;

  /** Optional: Server-side data fetching for the tool */
  getServerData?: (params: ToolServerParams) => Promise<ToolServerData>;

  /** Optional: Client-side initialization */
  initialize?: (container: HTMLElement) => void | Promise<void>;

  /** Optional: Cleanup when leaving the tool */
  cleanup?: () => void | Promise<void>;
}

export interface ToolProps {
  /** Tool configuration */
  config: ToolConfig;

  /** Current user preferences for this tool */
  preferences?: ToolPreferences;

  /** Callback when preferences change */
  onPreferencesChange?: (prefs: ToolPreferences) => void;
}

export interface ToolSettingsProps {
  /** Current preferences */
  preferences: ToolPreferences;

  /** Callback when preferences change */
  onChange: (prefs: ToolPreferences) => void;

  /** Tool configuration */
  config: ToolConfig;
}

export interface ToolPreferences {
  /** Theme preference for this tool */
  theme?: 'light' | 'dark' | 'system';

  /** Language preference */
  language?: string;

  /** Tool-specific settings */
  [key: string]: unknown;
}

export interface ToolServerParams {
  /** Tool ID */
  toolId: string;

  /** User ID if authenticated */
  userId?: string;

  /** Query parameters */
  query?: Record<string, string>;
}

export interface ToolServerData {
  /** Pre-rendered data for the tool */
  data: Record<string, unknown>;

  /** Cache control headers */
  revalidate?: number;
}

export interface ToolRegistry {
  /** Register a new tool */
  register: (tool: ToolModule) => void;

  /** Get a tool by ID */
  get: (id: string) => ToolModule | undefined;

  /** Get all registered tools */
  getAll: () => ToolModule[];

  /** Get tools by category */
  getByCategory: (category: ToolCategory) => ToolModule[];

  /** Get featured tools */
  getFeatured: () => ToolModule[];

  /** Search tools by query */
  search: (query: string) => ToolModule[];

  /** Get all categories with tool counts */
  getCategories: () => CategoryInfo[];
}

export interface CategoryInfo {
  id: ToolCategory;
  name: string;
  description: string;
  icon: string;
  count: number;
}