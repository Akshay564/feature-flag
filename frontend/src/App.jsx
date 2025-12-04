import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import "./App.css";
import Layout from "./components/Layout";
import FeatureFlagProvider from "./FeatureFlagProvider";
import { ThemeProvider } from "./ThemeContext";
import Home from "./pages/Home";

// Lazy load pages
const FeatureFlagAdmin = lazy(() => import("./pages/FeatureFlagAdmin"));

// Loading component
const PageLoader = () => (
  <div className="page-loader">
    <div className="loader-spinner"></div>
    <p>Loading...</p>
  </div>
);

function App() {
  return (
    <ThemeProvider>
      <FeatureFlagProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route
                index
                element={
                  <Suspense fallback={<PageLoader />}>
                    <Home />
                  </Suspense>
                }
              />
              <Route
                path="admin"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <FeatureFlagAdmin />
                  </Suspense>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </FeatureFlagProvider>
    </ThemeProvider>
  );
}

export default App;
