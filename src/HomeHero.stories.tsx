import type { Meta, StoryObj } from '@storybook/react-vite';
import { HomeHero } from './HomeHero';
import './HomeHero.css';

const meta = {
  title: 'ResQ/Home Hero',
  component: HomeHero,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="vpf"><Story /></div>],
} satisfies Meta<typeof HomeHero>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
