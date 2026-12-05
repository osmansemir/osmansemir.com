import Header from "@/components/Header";
import Footer from "@/components/Footer";

function NotFound() {
  return (
    <div id="top">
      <Header />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1120px] px-6 py-24 outline-none md:py-40"
      >
        <p className="text-caption font-semibold text-muted">404</p>
        <h1 className="mt-2 font-display text-h1 md:text-display">
          Page not found
        </h1>
        <p className="mt-6 text-lead text-muted">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <a
          href="/"
          className="mt-10 inline-flex rounded-full bg-accent px-7 py-3 text-lead font-semibold text-on-accent"
        >
          Back to home
        </a>
      </main>
      <Footer />
    </div>
  );
}

export default NotFound;
