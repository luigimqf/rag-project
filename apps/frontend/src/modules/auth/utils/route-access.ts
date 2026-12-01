import { GUEST_ROUTES, PUBLIC_ROUTES } from "../constants/route-access";
import type { RouteAccess } from "../types/auth";

const matchesRoute = (pathname: string, route: string) =>
  pathname === route || pathname.startsWith(`${route}/`);

export function getRouteAccess(pathname: string): RouteAccess {
  if (PUBLIC_ROUTES.some((route) => matchesRoute(pathname, route))) {
    return "public";
  }

  if (GUEST_ROUTES.some((route) => matchesRoute(pathname, route))) {
    return "guest";
  }

  return "protected";
}
