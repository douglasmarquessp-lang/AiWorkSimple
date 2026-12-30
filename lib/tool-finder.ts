import type { ResourceCategory } from '@/lib/resources';

/** Slim tool record sent to the browser, so the full guides stay on the server. */
export interface FinderTool {
  id: string;
  name: string;
  bestFor: string;
  freePlan: string;
  href: string;
}

export interface FinderTask {
  slug: string;
  /** "AI Writing" */
  title: string;
  /** "Writing" */
  label: string;
  description: string;
  tools: FinderTool[];
}

export function toolAnchor(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function taskLabel(title: string): string {
  return title.replace(/^AI\s+/, '');
}

export function buildFinderTasks(categories: ResourceCategory[]): FinderTask[] {
  return categories.map((category) => ({
    slug: category.slug,
    title: category.title,
    label: taskLabel(category.title),
    description: category.cardDescription,
    tools: category.tools.map((tool) => ({
      id: `${category.slug}/${toolAnchor(tool.name)}`,
      name: tool.name,
      bestFor: tool.bestFor,
      freePlan: tool.freePlan,
      href: `/resources/${category.slug}#${toolAnchor(tool.name)}`,
    })),
  }));
}

/** Every word of the query must appear in the tool or in the task it belongs to. */
export function searchTools(tasks: FinderTask[], query: string): FinderTool[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  return tasks.flatMap((task) =>
    task.tools.filter((tool) => {
      const text = `${tool.name} ${tool.bestFor} ${task.title} ${task.description}`.toLowerCase();
      return words.every((word) => text.includes(word));
    }),
  );
}

export function parseSavedIds(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}
