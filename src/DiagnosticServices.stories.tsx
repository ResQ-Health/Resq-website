import type { Meta, StoryObj } from '@storybook/react-vite';
import { DiagnosticServices } from './DiagnosticServices';

const meta = {
  title: 'ResQ/Diagnostic Services',
  component: DiagnosticServices,
  parameters: { layout: 'fullscreen' },
  decorators: [(Story) => <div className="vpf"><Story /></div>],
} satisfies Meta<typeof DiagnosticServices>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
