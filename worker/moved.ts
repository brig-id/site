/**
 * Pages that changed address. An old address answers with a permanent redirect
 * to the new one, so that links kept elsewhere go on working. Both sides are
 * written as the site serves them, with their trailing slash.
 */
export const MOVED: Readonly<Record<string, string>> = {
  "/pricing": "/open/",
  "/pricing/": "/open/",
};
