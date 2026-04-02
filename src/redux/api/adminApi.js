import { tagTypes } from "../tag-types";
import { baseApi } from "./baseApi"

const ADMIN_URL = '/admin'

export const adminApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        getAdminStats: build.query({
            query: () => ({
                url: `${ADMIN_URL}/stats`,
                method: 'GET'
            }),
            providesTags: [tagTypes.admin]
        }),
        getAllAppointments: build.query({
            query: (arg) => ({
                url: `/appointment`,
                method: 'GET',
                params: arg
            }),
            transformResponse: (response) => {
                return {
                    appointments: response?.data?.data || response?.data || response || [],
                    meta: response?.data?.meta || response?.meta || {}
                };
            },
            providesTags: [tagTypes.appointments]
        }),
        getAllPatients: build.query({
            query: (arg) => ({
                url: `/patient`,
                method: 'GET',
                params: arg
            }),
            transformResponse: (response) => {
                return {
                    patients: response?.data?.data || response?.data || response || [],
                    meta: response?.data?.meta || response?.meta || {}
                };
            },
            providesTags: [tagTypes.patient]
        }),
        getAllReviews: build.query({
            query: (arg) => ({
                url: `/review`,
                method: 'GET',
                params: arg
            }),
            transformResponse: (response) => {
                return {
                    reviews: response?.data?.data || response?.data || response || [],
                    meta: response?.data?.meta || response?.meta || {}
                };
            },
            providesTags: [tagTypes.reviews]
        }),
        getAllTransactions: build.query({
            query: (arg) => ({
                url: `/transaction`, // Adjust if your backend route is different
                method: 'GET',
                params: arg
            }),
            transformResponse: (response) => {
                return {
                    transactions: response?.data?.data || response?.data || response || [], // Might be 'invoices' depending on the component
                    meta: response?.data?.meta || response?.meta || {}
                };
            },
            // ... tags
        }),
    })
})

export const { 
    useGetAdminStatsQuery,
    useGetAllAppointmentsQuery,
    useGetAllPatientsQuery
} = adminApi;

export { useUpdateAppointmentMutation } from './appointmentApi';
