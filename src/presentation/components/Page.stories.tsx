import {Button} from '@astryxdesign/core/Button';
import {Text} from '@astryxdesign/core/Text';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {Page} from '@/presentation/components/Page';

const meta = {title: 'Komponen/Page', component: Page, parameters: {layout: 'fullscreen'}} satisfies Meta<typeof Page>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DenganAksi: Story = {
  args: {title: 'Judul halaman', actions: <Button label="Aksi utama" variant="primary" />, children: <Text>Isi halaman.</Text>},
};
export const Sempit: Story = {args: {title: 'Form', contentWidth: 640, children: <Text>Kolom 640 untuk form dan teks.</Text>}};
