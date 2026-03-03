import { RouterProvider } from "react-router";

import { appRouter } from "./digimons/router/app.router";

export const DigimonApp = () => {
  return <RouterProvider router={appRouter} />;
  // Aqi va el router
};
