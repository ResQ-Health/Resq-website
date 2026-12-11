import type { Meta, StoryObj } from '@storybook/react-vite';
import { ServicePage } from './ServicePage';
import services from './services.json';

const meta = {
  title: 'ResQ/Service Page',
  component: ServicePage,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="vpf"><Story /></div>],
} satisfies Meta<typeof ServicePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MRI: Story = { args: { service: services.mri } };
export const LabTests: Story = { args: { service: services.lab } };
