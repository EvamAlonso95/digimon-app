import { createBrowserRouter, Navigate } from "react-router";
import { DigimonLayout } from "../layouts/DigimonLayout";
import { HomePage } from "../pages/home/HomePage";
import { DigimonPage } from "../pages/digimon/DigimonPage";
import { SearchPage } from "../pages/search/SearchPage";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <DigimonLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "digimon/:id", //Le ponemos el nombre a la variable que pasará por ahi
        element: <DigimonPage />,
      },
      {
        path: "search",
        element: <SearchPage />,
      },
      {
        path: "*",
        // element: <h2>Error 404</h2>
        element: <Navigate to={"/"} />,
      },
    ],
  },
]);
