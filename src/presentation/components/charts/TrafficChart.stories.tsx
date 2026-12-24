import type {Meta, StoryObj} from '@storybook/react-vite';
import {TrafficChart} from '@/presentation/components/charts/TrafficChart';

const data = [620, 780, 710, 900, 860, 520, 480].map((desktop, i) => ({
  date: `2026-12-${String(i + 1).padStart(2, '0')}`,
  desktop,
  mobile: 400 + ((i * 97) % 220),
  pageViews: desktop * 2,
  sessionSeconds: 260,
  bounceRate: 42,
}));

const meta = {title: 'Dasbor/TrafficChart', component: TrafficChart} satisfies Meta<typeof TrafficChart>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SatuMinggu: Story = {args: {data}};
