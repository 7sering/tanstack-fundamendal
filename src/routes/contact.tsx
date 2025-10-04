import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="container mx-auto bg-pink-900 max-w-full h-screen">
      <h1 className="text-center text-5xl font-bold text-green-100">Contact</h1>
    </div>
  );
}
