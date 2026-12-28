// The former legal site, tap2card-legal.markono-code.workers.dev. Store listings and older app
// versions still link to it, so it forwards each old page to its current one.
// 302, not 301: browsers cache a permanent redirect, and the site may move to its own domain.
const SITE = "https://markono-code.github.io/Tap2Card-Docs/";

const PAGES = {
  "/privacy-policy": "privacy-policy.html",
  "/datenschutzerklaerung": "datenschutzerklaerung.html",
  "/delete-account": "delete-account/",
};

export function targetFor(pathname) {
  const page = pathname.replace(/(\/index)?(\.html)?\/*$/, "");
  return SITE + (Object.hasOwn(PAGES, page) ? PAGES[page] : "");
}

export default {
  fetch(request) {
    return Response.redirect(targetFor(new URL(request.url).pathname), 302);
  },
};
