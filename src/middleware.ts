import {
  convexAuthNextjsMiddleware,
  createRouteMatcher,
  nextjsMiddlewareRedirect,
} from "@convex-dev/auth/nextjs/server";

const isPublicPage = createRouteMatcher(["/", "/auth"]);

const isProtectedRoute = createRouteMatcher([
  "/test(.*)",     
  "/dashboard(.*)",
  "/workspace(.*)",
]);

export default convexAuthNextjsMiddleware(async (request, { convexAuth }) => {
  const isAuthed = await convexAuth.isAuthenticated();


  if (isPublicPage(request) && isAuthed) {
    return nextjsMiddlewareRedirect(request, "/create-workspace");
  }


  if (isProtectedRoute(request) && !isAuthed) {
    return nextjsMiddlewareRedirect(request, "/auth");
  }


  return;
});

export const config = {
  matcher: [
    "/((?!.*\\..*|_next).*)",
  ],
};
