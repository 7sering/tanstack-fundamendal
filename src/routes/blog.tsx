import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="container mx-auto bg-green-900 max-w-full h-screen">
      <h1 className="text-center text-amber-50 pt-5 text-3xl">Blog Page</h1>
    </div>
  );
}
