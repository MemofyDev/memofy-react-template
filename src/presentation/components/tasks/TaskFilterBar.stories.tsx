import type {Meta, StoryObj} from '@storybook/react-vite';
import {useState} from 'react';
import {EMPTY_FILTER} from '@/application/taskService';
import {TaskFilterBar} from '@/presentation/components/tasks/TaskFilterBar';

const meta = {
  title: 'Tugas/TaskFilterBar',
  component: TaskFilterBar,
  args: {filter: EMPTY_FILTER, assignees: ['Admin Utama', 'Editor Konten'], total: 20, onChange: () => {}},
  render: function Render(args) {
    const [filter, setFilter] = useState(args.filter);
    return <TaskFilterBar {...args} filter={filter} onChange={setFilter} />;
  },
} satisfies Meta<typeof TaskFilterBar>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Kosong: Story = {};
export const Terfilter: Story = {args: {filter: {...EMPTY_FILTER, states: ['overdue'], isUpcoming: false}, total: 8}};
