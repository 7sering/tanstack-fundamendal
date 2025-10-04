import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <section className="container bg-blue-950 h-screen max-w-full text-white">
      <h1 className=" text-center text-3xl font-semibold pt-3">
        Welcome to Tanstack
      </h1>
    </section>
  );
}
