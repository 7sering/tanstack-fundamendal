import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/service/car")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="container bg-green-800 mx-auto max-w-full h-screen">
      <h1 className="text-3xl font-semibold text-amber-50 pt-5 text-center">
        Car
      </h1>
    </div>
  );
}
