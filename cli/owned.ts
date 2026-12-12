/**
 * Recognise the settings.json entries our installer writes, whatever the
 * clone directory is called (the repo was renamed from claude-buddy).
 */
const OURS =
  /claude-buddy|\/(hooks\/(react|buddy-comment|name-react|session-track)|popup\/popup-manager|statusline\/(composite-status|buddy-status))\.sh\b/;

export const isOurCommand = (cmd?: string): boolean => !!cmd && OURS.test(cmd);

/** Drop our hook entries from every hook type; returns the removed hook types. */
export function stripOurHooks(settings: Record<string, any>): string[] {
  const removed: string[] = [];
  for (const [type, list] of Object.entries<any[]>(settings.hooks ?? {})) {
    const kept = list.filter((h) => !h.hooks?.some((hh: any) => isOurCommand(hh.command)));
    if (kept.length < list.length) removed.push(type);
    if (kept.length) settings.hooks[type] = kept;
    else delete settings.hooks[type];
  }
  if (settings.hooks && Object.keys(settings.hooks).length === 0) delete settings.hooks;
  return removed;
}
