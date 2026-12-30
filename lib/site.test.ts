import { expect, it } from 'vitest';
import { RESOURCE_CATEGORIES } from '@/lib/resources';
import { TASK_NAV } from '@/lib/site';
import { taskLabel } from '@/lib/tool-finder';

it('keeps the menu tasks in sync with the resource guides', () => {
  expect(TASK_NAV.map((t) => ({ ...t }))).toEqual(
    RESOURCE_CATEGORIES.map((c) => ({ label: taskLabel(c.title), slug: c.slug })),
  );
});
