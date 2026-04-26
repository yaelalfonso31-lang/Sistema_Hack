import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/staff")({
  beforeLoad: ({ location }) => {
    if (location.pathname === "/staff" || location.pathname === "/staff/") {
      throw redirect({ to: "/staff/recepcion" });
    }
  },
  component: () => <Outlet />,
});
