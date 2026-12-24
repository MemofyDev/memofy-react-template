import type {Meta, StoryObj} from '@storybook/react-vite';
import {ArticleStatusLabel} from '@/presentation/components/ArticleStatusLabel';

const meta = {title: 'Komponen/ArticleStatusLabel', component: ArticleStatusLabel} satisfies Meta<typeof ArticleStatusLabel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Terbit: Story = {args: {status: 'published'}};
export const Draf: Story = {args: {status: 'draft'}};
