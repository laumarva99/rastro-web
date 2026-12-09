import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Listing, ListingFilters, ListingSummary, NewListing, NewOffer, Offer } from "./types";

// Mi API (MongoDB) llama al identificador _id. La web usa id
type FromApi<T> = Omit<T, "id"> & { _id: string };

function renameId<T>(item: FromApi<T>): T {
  const { _id, ...rest } = item; // separa el _id del resto
  return { ...rest, id: _id } as T; // el resto, con id
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ["Listing", "Offer"],
  endpoints: (builder) => ({
    getListings: builder.query<ListingSummary[], ListingFilters>({
      query: ({ category, city, maxPrice }) => ({
        url: "/listings",
        params: { category, city, maxPrice }, // los nombres que lee mi API
      }),
      providesTags: ["Listing"],
      transformResponse: (response: FromApi<ListingSummary>[]) =>
        response.map((listing) => renameId<ListingSummary>(listing)),
    }),
    getListing: builder.query<Listing, string>({
      query: (id) => `/listings/${id}`,
      providesTags: ["Listing"],
      transformResponse: (response: FromApi<Listing>) => renameId<Listing>(response),
    }),
    // GET /listings/:id/offers
    getOffers: builder.query<Offer[], string>({
      query: (listingId) => `/listings/${listingId}/offers`,
      providesTags: ["Offer"],
      transformResponse: (response: FromApi<Offer>[]) =>
        response.map((offer) => renameId<Offer>(offer)),
    }),
    // POST /offers
    createOffer: builder.mutation<Offer, NewOffer>({
      query: (offer) => ({ url: "/offers", method: "POST", body: offer }),
      invalidatesTags: ["Offer"],
      transformResponse: (response: FromApi<Offer>) => renameId<Offer>(response),
    }),
    createListing: builder.mutation<Listing, NewListing>({
      query: (listing) => ({ url: "/listings", method: "POST", body: listing }),
      invalidatesTags: ["Listing"],
      transformResponse: (response: FromApi<Listing>) => renameId<Listing>(response),
    }),
    updatePrice: builder.mutation<Listing, { id: string; price: number }>({
      query: ({ id, price }) => ({ url: `/listings/${id}`, method: "PATCH", body: { price } }),
      invalidatesTags: ["Listing"],
    }),
    deleteListing: builder.mutation<void, string>({
      query: (id) => ({ url: `/listings/${id}`, method: "DELETE" }),
      invalidatesTags: ["Listing"],
    }),
  }),
});

export const { useGetListingsQuery, useGetListingQuery, useGetOffersQuery, useCreateOfferMutation, useCreateListingMutation, useUpdatePriceMutation, useDeleteListingMutation } = api;