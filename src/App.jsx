import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { BookingProvider } from "./components/Booking";
import Home from "./pages/Home";

const About = lazy(() => import("./pages/About"));
const Rooms = lazy(() => import("./pages/Rooms"));
const RoomDetail = lazy(() => import("./pages/RoomDetail"));
const Explore = lazy(() => import("./pages/Explore"));
const District = lazy(() => import("./pages/District"));
const Contact = lazy(() => import("./pages/Contact"));
const LiveConditions = lazy(() => import("./pages/LiveConditions"));

export default function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="rooms" element={<Rooms />} />
          <Route path="rooms/:slug" element={<RoomDetail />} />
          <Route path="explore" element={<Explore />} />
          <Route path="explore/:slug" element={<District />} />
          <Route path="contact" element={<Contact />} />
          <Route path="live-conditions" element={<LiveConditions />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BookingProvider>
  );
}
