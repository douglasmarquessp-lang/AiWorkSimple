import { describe, expect, it } from 'vitest';
import { RESOURCE_CATEGORIES } from '@/lib/resources';
import { buildFinderTasks, parseSavedIds, searchTools, toolAnchor } from '@/lib/tool-finder';

const tasks = buildFinderTasks(RESOURCE_CATEGORIES);

describe('buildFinderTasks', () => {
  it('keeps every category and tool, with short labels', () => {
    expect(tasks.map((t) => t.label)).toContain('Writing');
    expect(tasks.flatMap((t) => t.tools)).toHaveLength(RESOURCE_CATEGORIES.flatMap((c) => c.tools).length);
  });
  it('gives each tool a unique id and a link to its section', () => {
    const tools = tasks.flatMap((t) => t.tools);
    expect(new Set(tools.map((t) => t.id)).size).toBe(tools.length);
    expect(tools.find((t) => t.name === 'Otter.ai')?.href).toBe('/resources/ai-productivity#otter-ai');
  });
});

describe('toolAnchor', () => {
  it('handles punctuation', () => {
    expect(toolAnchor('HubSpot (Breeze AI)')).toBe('hubspot-breeze-ai');
  });
});

describe('searchTools', () => {
  it('finds by tool name, ignoring case', () => {
    expect(searchTools(tasks, 'zapier').map((t) => t.name)).toEqual(['Zapier']);
  });
  it('finds by task words', () => {
    expect(searchTools(tasks, 'email').map((t) => t.name)).toContain('ChatGPT');
  });
  it('returns nothing for blank or unknown queries', () => {
    expect(searchTools(tasks, '   ')).toEqual([]);
    expect(searchTools(tasks, 'zzzz')).toEqual([]);
  });
});

describe('parseSavedIds', () => {
  it('survives missing or broken data', () => {
    expect(parseSavedIds(null)).toEqual([]);
    expect(parseSavedIds('{oops')).toEqual([]);
    expect(parseSavedIds('{"a":1}')).toEqual([]);
    expect(parseSavedIds('["a",2,"b"]')).toEqual(['a', 'b']);
  });
});
