/** Resolves a path inside public/ so that it also works when the site is hosted in a sub-folder. */
export const assetUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`);
