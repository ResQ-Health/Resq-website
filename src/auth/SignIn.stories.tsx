import type { Meta, StoryObj } from '@storybook/react-vite';
import { ClinicianSignIn } from './ClinicianSignIn';
import { PatientSignIn } from './PatientSignIn';
import { ProviderSignIn } from './ProviderSignIn';
import type { AuthRole, AuthView } from './view';

const roles = {
  patient: PatientSignIn,
  provider: ProviderSignIn,
  doctor: ClinicianSignIn,
};

const photos = {
  patient: '/assets/img/mri-patient.jpg',
  provider: '/assets/img/lab.jpg',
  doctor: '/assets/img/screening.jpg',
};

function SignInPreview({ role, code = false }: { role: AuthRole; code?: boolean }) {
  const Page = roles[role];
  const view: AuthView = {
    notApp: true,
    s_entry: !code,
    s_code: code,
    idlePhone: true,
    idleCode: true,
    photo: photos[role],
    codeLede: 'Demo code for ',
    dest: '+234 800 000 0000',
    notEmailFlow: true,
    canResend: true,
    changeLabel: 'change phone number',
    onPhone: (event: Event) => event.preventDefault(),
    onCode: (event: Event) => event.preventDefault(),
  };
  return (
    <>
      <link rel="stylesheet" href="/assets/auth-fonts.css" />
      <link rel="stylesheet" href="/assets/auth.css" />
      <Page view={view} />
    </>
  );
}

const meta = {
  title: 'ResQ/Sign In',
  component: SignInPreview,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SignInPreview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Patient: Story = { args: { role: 'patient' } };
export const Provider: Story = { args: { role: 'provider' } };
export const Clinician: Story = { args: { role: 'doctor' } };
export const VerificationCode: Story = { args: { role: 'patient', code: true } };
