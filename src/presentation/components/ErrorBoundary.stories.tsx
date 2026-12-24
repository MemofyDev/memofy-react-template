import type {Meta, StoryObj} from '@storybook/react-vite';
import {ErrorBoundary} from '@/presentation/components/ErrorBoundary';

function Broken(): never {
  throw new Error('Contoh error untuk story.');
}

const meta = {title: 'Komponen/ErrorBoundary', component: ErrorBoundary} satisfies Meta<typeof ErrorBoundary>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SaatError: Story = {args: {children: <Broken />}};
