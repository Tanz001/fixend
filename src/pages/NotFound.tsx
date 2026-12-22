import { Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Mark } from "@/components/Mark";

const NotFound = () => (
  <>
    <Header />
    <main className="relative flex min-h-[100svh] items-center overflow-hidden bg-field text-white">
      <Mark draw className="absolute -right-[8vw] top-[12%] h-[100%] text-white/15" />
      <div className="wrap relative">
        <h1 className="title-xl">Page not found</h1>
        <p className="mt-5 max-w-[40ch] text-xl">
          This page doesn&apos;t exist or has moved. The rest of the site is right where you left it.
        </p>
        <Link to="/" className="btn btn-coral mt-9">
          Return to home
        </Link>
      </div>
    </main>
  </>
);

export default NotFound;
