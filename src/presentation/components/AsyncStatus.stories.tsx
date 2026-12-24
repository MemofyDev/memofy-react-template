import type {Meta, StoryObj} from '@storybook/react-vite';
import {AsyncStatus} from '@/presentation/components/AsyncStatus';

const meta = {title: 'Komponen/AsyncStatus', component: AsyncStatus} satisfies Meta<typeof AsyncStatus>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Memuat: Story = {args: {data: undefined}};
export const Gagal: Story = {args: {data: undefined, error: new Error('Jaringan terputus.')}};
