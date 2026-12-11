import type { AuthRole, AuthView } from './view';

export function startDemoAuth(role: AuthRole, onRender: (view: AuthView) => void): () => void;
