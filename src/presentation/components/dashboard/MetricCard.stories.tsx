import type {Meta, StoryObj} from '@storybook/react-vite';
import {MetricCard} from '@/presentation/components/dashboard/MetricCard';
import {formatNumber, formatPercent} from '@/presentation/format';

const trend = [12, 18, 15, 22, 19, 27, 31];
const meta = {title: 'Dasbor/MetricCard', component: MetricCard} satisfies Meta<typeof MetricCard>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Naik: Story = {args: {label: 'Pengunjung', format: formatNumber, metric: {value: 27300, change: 18.2, trend}}};
export const TurunItuBaik: Story = {
  args: {label: 'Rasio pentalan', format: formatPercent, lowerIsBetter: true, metric: {value: 42.3, change: -8.7, trend}},
};
export const TanpaPembanding: Story = {args: {label: 'Pengunjung', format: formatNumber, metric: {value: 120, change: null, trend}}};
