import type { AuthView } from './view';

export function SignInBack({ view }: { view: AuthView }) {
    if (view.s_entry || view.inApp) return null;

    let onBack = view.goEntry;
    let label = 'Back to sign in';

    if (view.s_code) {
        onBack = view.change;
        label = 'Back';
    } else if (view.s_forgot) {
        onBack = view.goPassword;
    } else if (view.s_backup) {
        onBack = view.goSecond;
        label = 'Back to verification';
    } else if (view.s_addphone) {
        onBack = view.goGoogle;
        label = 'Back';
    } else if (view.s_newpass) {
        onBack = view.goForgot;
        label = 'Back to password reset';
    }

    if (!onBack) return null;

    return (
        <button type="button" className="sign-in-back" aria-label={label} onClick={onBack}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M19 12H5m7 7-7-7 7-7" />
            </svg>
        </button>
    );
}
