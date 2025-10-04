import CustomNotFound from "@/components/CustomNotFound";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/product/$id")({
  component: RouteComponent,
  notFoundComponent: () => <CustomNotFound />,
  loader: async ({ params }) => {
    const res = await fetch(
      `https://jsonplaceholder.typicode.com/users/${params.id}`
    );
    const user = await res.json();

    if (!user.id) {
      throw notFound();
    }

    return { user };
  },
});

function RouteComponent() {
  const data = Route.useLoaderData();
  // console.log(data);
  return (
    <section className="container mx-auto flex justify-center  items-center w-full h-screen max-w-full bg-green-700">
      <div className="bg-amber-900 text-white rounded-md py-7 px-5 text-xl">
        <h1>Name : {data.user.name}</h1>
        <h1>Email : {data.user.email}</h1>
        <h1>Phone : {data.user.phone}</h1>
        <h1>
          Address : {data.user.address.street}, {data.user.address.suite}
        </h1>
        <h1 className="pb-5">Company : {data.user.company.name}</h1>
        <Link to="/product">
          <span className="p-1.5 text-indigo-300 cursor-pointer hover:text-gray-500 rounded-sm">
            Back to main{" "}
          </span>
        </Link>
      </div>
    </section>
  );
}
