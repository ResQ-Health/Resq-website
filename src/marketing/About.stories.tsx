import type { Meta, StoryObj } from '@storybook/react-vite';
import { About } from './About';

const meta = {
  title: 'ResQ/Marketing/About',
  component: About,
  args: { view: {} },
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="vpf"><Story /></div>],
} satisfies Meta<typeof About>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
