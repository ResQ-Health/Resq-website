import type { Meta, StoryObj } from '@storybook/react-vite';
import { Header } from './Header';

const meta = {
  title: 'ResQ/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen',
    viewport: {
      options: {
        phone: { name: 'Phone', styles: { width: '390px', height: '844px' } },
      },
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};
export const MobileMenuOpen: Story = {
  args: { initialMobileOpen: true },
  globals: { viewport: { value: 'phone', isRotated: false } },
};
