/** localStorage can throw (private mode, sandboxed frames), so every access is guarded. */
export const storage = {
  get(key: string): string | null { try { return window.localStorage.getItem(key); } catch { return null; } },
  set(key: string, value: string) { try { window.localStorage.setItem(key, value); } catch { /* preference simply won't persist */ } },
};
export const session = {
  get(key: string): string | null { try { return window.sessionStorage.getItem(key); } catch { return null; } },
  set(key: string, value: string) { try { window.sessionStorage.setItem(key, value); } catch { /* ignore */ } },
};
