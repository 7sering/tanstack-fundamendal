import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/product/")({
  component: RouteComponent,
  loader: async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users/");
    const users = await res.json();
    return { users };
  },
});

function RouteComponent() {
  const data = Route.useLoaderData();

  return (
    <div className="p-6 bg-blue-800">
      <h1 className="text-center text-3xl text-amber-600 mb-6">Product Page</h1>

      <div className="space-y-4 flex flex-col w-[350px] justify-center mx-auto  text-amber-50">
        {data.users.map((user: any) => (
          <div
            key={user.id}
            className="p-4 border border-gray-200 rounded-lg shadow-sm bg-amber-700"
          >
            <h2 className="text-xl font-semibold text-gray-100">{user.name}</h2>
            {/* <p className="text-gray-100">{user.email}</p>
            <p className="text-gray-100 text-sm">{user.address.city}</p> */}

            <Link to={user.id}>Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
