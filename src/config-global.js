// ----------------------------------------------------------------------

/**
 * Minimal global config.
 * The theme only reads `CONFIG.assetsDir` (background image url in mixins).
 * Extend this if you port more of the Minimal template later.
 */
export const CONFIG = {
  appName: 'Portfolio',
  assetsDir: process.env.NEXT_PUBLIC_ASSETS_DIR ?? '',
};
