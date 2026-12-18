
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

export const rtodo = createApi({
  reducerPath: 'api',

  baseQuery: fetchBaseQuery({
    baseUrl: 'http://localhost:4000/api/',
  }),

  tagTypes: ['Contacts', 'Folders', 'Debts', 'Dashboard'],

  endpoints: (builder) => ({
    getMe: builder.query({
      query: () => ({
        url: "users/me",
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
    }),                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 
    getdash: builder.query({
      query: () => ({
        url: 'dashboard/summary',
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      providesTags: ['Dashboard'],
    }),

    addUser: builder.mutation({
      query: (newUser) => ({
        url: 'auth/register',
        method: 'POST',
        body: newUser,
      }),
    }),

    getdebts: builder.query({
      query: () => ({
        url: 'debts',
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      providesTags: ['Debts'],
    }),

    getcont: builder.query({
      query: (id) => ({
        url: `contacts/${id}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      providesTags: ['Contacts'],
    }),

    getfolders: builder.query({
      query: () => ({
        url: "folders",
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      providesTags: ['Folders'],
    }),

    addfolder: builder.mutation({
      query: (newuser) => ({
        url: "folders",
        method: "POST",
        body: newuser,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: ['Folders', 'Dashboard'],
    }),

    deletefolder: builder.mutation({
      query: (id) => ({
        url: `folders/${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: ['Folders', 'Dashboard'],
    }),

    getcontacts: builder.query({
      query: () => ({
        url: "contacts",
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      providesTags: ['Contacts'],
    }),

    addcontacts: builder.mutation({
      query: (newcon) => ({
        url: "contacts",
        method: "POST",
        body: newcon,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: ['Contacts', 'Dashboard'],
    }),

    getfold: builder.query({
      query: (id) => ({
        url: `folders/${id}`,
        method: "GET",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      providesTags: ['Folders'],
    }),

    deletecon: builder.mutation({
      query: (id) => ({
        url: `contacts/${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: ['Contacts', 'Dashboard'],
    }),

    adddebt: builder.mutation({
      query: (nwdebt) => ({
        url: "debts",
        method: "POST",
        body: nwdebt,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: ['Debts', 'Dashboard'],
    }),

    deletedebt: builder.mutation({
      query: (id) => ({
        url: `debts/${id}`,
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
      invalidatesTags: ['Debts', 'Dashboard'],
    }),
  }),
})

export const {
  useAdddebtMutation,
  useDeletedebtMutation,
  useAddUserMutation,
  useGetMeQuery,
  useGetdashQuery,
  useGetdebtsQuery,
  useGetcontQuery,
  useGetfoldersQuery,
  useAddfolderMutation,
  useDeletefolderMutation,
  useGetcontactsQuery,
  useAddcontactsMutation,
  useGetfoldQuery,
  useDeleteconMutation
} = rtodo
