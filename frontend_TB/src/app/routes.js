import { createBrowserRouter } from "react-router";
import CitySelection from "./pages/CitySelection";
import MoviesList from "./pages/MoviesList";
import MovieDetails from "./pages/MovieDetails";
import MyBookings from "./pages/MyBookings";
import BookingDetails from "./pages/BookingDetails";
import BookingSummary from "./pages/BookingSummary";
import Login from "./pages/Login";
import Register from "./pages/Register";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: CitySelection,
    },
    {
        path: "/movies/:city",
        Component: MoviesList,
    },
    {
        path: "/movie/:id",
        Component: MovieDetails,
    },
    {
        path: "/booking-details",
        Component: BookingDetails,
    },
    {
        path: "/booking-summary",
        Component: BookingSummary,
    },
    {
        path: "/bookings",
        Component: MyBookings,
    },
    {
        path: "/login",
        Component: Login,
    },
    {
        path: "/register",
        Component: Register,
    },
]);
