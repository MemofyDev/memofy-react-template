import {TextInput} from '@astryxdesign/core/TextInput';
import type {Meta, StoryObj} from '@storybook/react-vite';
import {FormDialog} from '@/presentation/components/FormDialog';

const meta = {title: 'Komponen/FormDialog', component: FormDialog} satisfies Meta<typeof FormDialog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Terbuka: Story = {
  args: {
    title: 'Tambah data',
    isSaving: false,
    onSubmit: (event) => event.preventDefault(),
    onClose: () => {},
    children: <TextInput label="Nama" value="" onChange={() => {}} />,
  },
};
