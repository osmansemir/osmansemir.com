import ReactGA from "react-ga4";
import { useEffect } from "react";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./components/theme-provider";

// The site has a single page, so a full router isn't needed: any other path
// renders the 404 page (Vercel serves the prerendered dist/404.html for it).
const HOME_PATHS = new Set(["/", "/index.html"]);

export default function App({ pathname }: { pathname: string }) {
  useEffect(() => {
    // Initialize Google Analytics once when app loads
    ReactGA.initialize("G-H5F1B6HNVS");

    // Track page views automatically
    ReactGA.send("pageview");
  }, []);

  return (
    <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      {HOME_PATHS.has(pathname) ? <Home /> : <NotFound />}
    </ThemeProvider>
  );
}
