import {
  taskState,
  validateTask,
  type SavedViewRepository,
  type Task,
  type TaskDraft,
  type TaskFilter,
  type TaskRepository,
} from '@/domain/task';
import {assertValid} from '@/domain/validation';

export const EMPTY_FILTER: TaskFilter = {
  search: '',
  states: [],
  channels: [],
  assignees: [],
  priorities: [],
  isUpcoming: false,
};

/** Daftar pilihan kosong berarti "semua". */
export function filterTasks(tasks: Task[], filter: TaskFilter, today: string): Task[] {
  const term = filter.search.trim().toLowerCase();
  const matches = (selected: string[], value: string) => selected.length === 0 || selected.includes(value);
  return tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(term) &&
      matches(filter.states, taskState(t, today)) &&
      matches(filter.channels, t.channel) &&
      matches(filter.assignees, t.assignee) &&
      matches(filter.priorities, t.priority) &&
      (!filter.isUpcoming || (t.status !== 'done' && t.dueDate >= today)),
  );
}

export function createTaskService(
  tasks: TaskRepository,
  views: SavedViewRepository,
  newId: () => string = () => crypto.randomUUID(),
) {
  return {
    list: () => tasks.findAll(),
    views: () => views.findAll(),
    saveView: (name: string, filter: TaskFilter) => views.save({id: newId(), name, filter}),
    removeView: (id: string) => views.delete(id),

    async save(draft: TaskDraft, id?: string) {
      assertValid(validateTask(draft));
      const all = await tasks.findAll();
      const number = all.find((t) => t.id === id)?.number ?? Math.max(1000, ...all.map((t) => t.number)) + 1;
      await tasks.save({...draft, id: id ?? newId(), number});
    },

    async complete(ids: string[]) {
      for (const task of await tasks.findAll()) {
        if (ids.includes(task.id)) await tasks.save({...task, status: 'done'});
      }
    },

    async remove(ids: string[]) {
      for (const id of ids) await tasks.delete(id);
    },
  };
}

export type TaskService = ReturnType<typeof createTaskService>;
