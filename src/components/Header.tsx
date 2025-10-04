import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <header className="p-2 flex gap-5 bg-blue-900 text-white py-5 items-center justify-center">
      <nav className="flex flex-row">
        <div className="px-2 font-bold">
          <Link to="/">Home</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/demo/start/server-funcs">Start - Server Functions</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/demo/start/api-request">Start - API Request</Link>
        </div>
        <div className="px-2 font-bold">
          <Link to="/blog">Blog</Link>
        </div>
        <div className="px-2 font-bold">
          <Link to="/service/bus">Service - Bus</Link>
        </div>
        <div className="px-2 font-bold">
          <Link to="/service/car">Service - Car</Link>
        </div>
        <div className="px-2 font-bold">
          <Link to="/product">Product</Link>
        </div>
        <div className="px-2 font-bold">
          <Link to="/contact">Contact</Link>
        </div>
      </nav>
    </header>
  );
}
