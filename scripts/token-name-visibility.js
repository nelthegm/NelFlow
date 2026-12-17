/**
 * Mirror PF2e's token name visibility for one viewer: the GM and owners always
 * see a name; everyone sees it when PF2e's "Token Name Visibility" metagame
 * setting is off or the token itself shows its name to players (for example
 * player characters). Callers may pass a canvas placeable or a TokenDocument.
 */
export function viewerCanSeeTokenName(
  token,
  {
    user = globalThis.game?.user,
    pf2eSettings = globalThis.game?.pf2e?.settings,
  } = {},
) {
  if (!token) return false;
  const document = token.document ?? token;
  return Boolean(
    user?.isGM ||
      token.actor?.isOwner ||
      !pf2eSettings?.tokens?.nameVisibility ||
      document.playersCanSeeName,
  );
}
