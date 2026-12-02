export function supportsWebGL(): boolean {
  if (new URLSearchParams(window.location.search).get('webgl') === 'off') return false; // for testing the fallback
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2'); // current three.js requires WebGL 2
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return !!gl;
  } catch { return false; }
}
