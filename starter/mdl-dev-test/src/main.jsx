import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import MoviesPage from "./routes/MoviesPage.jsx";
import MovieDetailPage from "./routes/MovieDetailPage.jsx";
import "./index.css";


function RouteError() {
  return <div className="page">Something went wrong. Please try again.</div>;
}


// Router setup
const router = createBrowserRouter([
  { path: "/", element: <MoviesPage />, errorElement: <RouteError /> },
  { path: "/movies", element: <MoviesPage />, errorElement: <RouteError /> },
  { path: "/movie/:id", element: <MovieDetailPage />, errorElement: <RouteError /> },
]);

// React Query client
const qc = new QueryClient();

// Mount
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={qc}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>
);
