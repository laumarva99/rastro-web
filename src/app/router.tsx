import { createBrowserRouter } from "react-router";
import { Layout } from "../components/layout/Layout";
import { NotFoundPage } from "../components/layout/NotFoundPage";
import { ListingsPage } from "../features/listings/ListingsPage";
import { ListingDetailPage } from "../features/listings/ListingDetailPage";
import { NewListingPage } from "../features/listings/NewListingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <ListingsPage /> },
      { path: "listings/new", element: <NewListingPage /> },
      { path: "listings/:id", element: <ListingDetailPage /> },
      { path: "listings/:id", element: <ListingDetailPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);