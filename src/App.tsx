import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/components/ThemeProvider";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { useEffect } from "react";

// scroll to top component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // only scroll to top on route change, not on initial load with hash
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}

// scroll restoration component
function ScrollRestoration() {
  const location = useLocation();

  useEffect(() => {
    const key = `scrollPosition_${location.pathname}`;

    // we handle restoration ourselves, so stop the browser from fighting us
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';

    // saving scroll position before refresh / leaving (pagehide also covers mobile)
    const saveScrollPosition = () => {
      sessionStorage.setItem(key, window.scrollY.toString());
    };

    // restore scroll position once the lazy loaded sections have made the page
    // tall enough to reach it (otherwise the browser clamps the scroll too early)
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const savedPosition = sessionStorage.getItem(key);
    if (savedPosition) {
      const target = parseInt(savedPosition, 10);
      const startedAt = Date.now();
      const tryRestore = () => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const timedOut = Date.now() - startedAt > 4000;
        if (maxScroll >= target - 5 || timedOut) {
          window.scrollTo(0, target);
          sessionStorage.removeItem(key);
          if (intervalId) clearInterval(intervalId);
          return true;
        }
        return false;
      };
      if (!tryRestore()) {
        intervalId = setInterval(tryRestore, 100);
      }
    }

    window.addEventListener('beforeunload', saveScrollPosition);
    window.addEventListener('pagehide', saveScrollPosition);

    return () => {
      if (intervalId) clearInterval(intervalId);
      window.removeEventListener('beforeunload', saveScrollPosition);
      window.removeEventListener('pagehide', saveScrollPosition);
      window.history.scrollRestoration = previousRestoration;
    };
  }, [location.pathname]);

  return null;
}

const App = () => (
  <ThemeProvider>
    <BrowserRouter>
      <ScrollToTop />
      <ScrollRestoration />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </ThemeProvider>
);

export default App;
