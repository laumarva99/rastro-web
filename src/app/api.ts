import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Listing, ListingFilters, ListingSummary, NewListing, NewOffer, Offer } from "./types";

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_URL }),
  tagTypes: ["Listing", "Offer"],
  endpoints: (builder) => ({
    getListings: builder.query<ListingSummary[], ListingFilters>({
      query: ({ category, city, maxPrice }) => ({
        url: "/listings",
        params: { category, city, "price:lte": maxPrice, _sort: "-publishedAt" },
      }),
      providesTags: ["Listing"],
    }),
    getListing: builder.query<Listing, string>({
      query: (id) => `/listings/${id}`,
      providesTags: ["Listing"],
    }),
    getOffers: builder.query<Offer[], string>({
      query: (listingId) => ({
        url: "/offers",
        params: { listingId, _sort: "-createdAt" }, 
      }),
      providesTags: ["Offer"],
    }),
    createOffer: builder.mutation<Offer, NewOffer>({
      query: (offer) => ({ url: "/offers", method: "POST", body: offer }),
      invalidatesTags: ["Offer"],
    }),
    createListing: builder.mutation<Listing, NewListing>({
      query: (listing) => ({ url: "/listings", method: "POST", body: listing }),
      invalidatesTags: ["Listing"],
    }),
  }),
});

export const { useGetListingsQuery, useGetListingQuery, useGetOffersQuery, useCreateOfferMutation, useCreateListingMutation, } = api;