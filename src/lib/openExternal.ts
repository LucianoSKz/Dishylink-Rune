type TauriBridge = {
  core: { invoke<T>(command: string, args?: Record<string, unknown>): Promise<T> };
};

export function openExternal(url: string): void {
  if (window.dishlink?.openExternal) {
    window.dishlink.openExternal(url);
    return;
  }
  const tauri = (window as unknown as { __TAURI__?: TauriBridge }).__TAURI__;
  if (tauri) {
    void tauri.core.invoke("open_external", { url }).catch(() => {});
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}
