# ResQ handoff React preview

This Vite project uses the ResQ handoff design. The homepage, six service detail pages, and seven other marketing pages use React components and share navigation, footer, and cookie controls. The marketing demos, blog filters, and Help Centre reuse the handoff's state logic.

The patient, provider, and clinician sign-in screens use React and share the original browser-only demo logic. The demo verification code is `123456`. Use test details. No message is sent, and the demo account stays in the browser. Real verification and dashboard routing require backend integration.

Run these commands from this folder:

```sh
npm install
npm run dev
npm run storybook
```

Open **ResQ → Header**, **ResQ → Home Hero**, or **ResQ → Diagnostic Services** in Storybook to preview the converted components. The homepage and its sign-in links can be checked in the Vite preview.

`npm run build` checks TypeScript and builds the site into `dist`. `npm run build-storybook` builds the component preview into `storybook-static`.
