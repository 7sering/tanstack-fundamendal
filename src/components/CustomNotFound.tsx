import { Link } from "@tanstack/react-router";

const CustomNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-800 p-6">
      <div className="bg-white p-12 rounded-2xl shadow-xl text-center max-w-lg w-full transform transition-transform duration-500 hover:scale-105">
        <h1 className="text-8xl font-extrabold text-red-500 animate-pulse">
          404
        </h1>
        <h2 className="mt-6 text-2xl font-semibold">Oops! Page not found.</h2>
        <p className="mt-2 text-lg text-gray-600">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <Link
          to="/product"
          className="mt-8 inline-block text-lg font-medium text-blue-600 hover:text-blue-800 transition-colors duration-300 transform hover:translate-x-2"
        >
          <span className="inline-block transition-transform duration-300">
            &#x25c0;
          </span>{" "}
          Go to Product
        </Link>
      </div>
    </div>
  );
};

export default CustomNotFound;
