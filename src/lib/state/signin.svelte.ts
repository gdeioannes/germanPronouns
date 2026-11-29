// The sign-in panel's switch, so any page — the nav bar, the landing hero,
// the forum — can open the one sign-in sheet mounted in the root layout
// without each carrying its own copy of the form.

// `from` names what opened it, for the `sign_in_link_sent` event ('tip' =
// the one-time "Save your place" card); plain opens say 'sheet'.
export const signInPanel = $state({ open: false, from: 'sheet' });

/** Takes a string only: `onclick={openSignIn}` hands it the click event. */
export function openSignIn(from?: unknown): void {
	signInPanel.from = typeof from === 'string' ? from : 'sheet';
	signInPanel.open = true;
}
