import { auth } from "../lib/auth";
import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;
  if (pathname === "/" || pathname.startsWith("/dashboard")) {
    const session = await auth.api.getSession({ headers: context.request.headers });

    if (pathname === "/" && session) {
      return context.redirect("/dashboard");
    }

    if (pathname.startsWith("/dashboard")) {
      if (!session) return context.redirect("/");
      context.locals.user = session.user;
      context.locals.session = session.session;
    }
  }
  return next();
});