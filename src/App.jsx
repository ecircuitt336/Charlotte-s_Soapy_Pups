import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import PageLayout from "./components/layout/PageLayout";
import { Suspense, lazy } from "react";

// Lazy is used to only load the prices page when it is navigated to.
const Prices = lazy(() => import("./pages/Prices"));
const Policies = lazy(() => import("./pages/Policies"));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<Home />} />
          <Route
            path="prices"
            element={
              // Suspense prevents prices from rendering until it is loaded fully.
              <Suspense fallback={null}>
                <Prices />
              </Suspense>
            }
          />
          <Route
            path="policies"
            element={
              // Suspense prevents prices from rendering until it is loaded fully.
              <Suspense fallback={null}>
                <Policies />
              </Suspense>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={null}>
                <Home />
              </Suspense>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
