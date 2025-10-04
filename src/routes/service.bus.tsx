import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/service/bus")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="container bg-amber-800 mx-auto max-w-full h-screen">
      <h1 className="text-3xl font-semibold text-amber-50 pt-5 text-center">
        Bus
      </h1>
    </div>
  );
}
