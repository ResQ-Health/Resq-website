import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomeSections } from './HomeSections';

const meta = {
  title: 'ResQ/Home Sections',
  component: HomeSections,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="vpf"><Story /></div>],
} satisfies Meta<typeof HomeSections>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
