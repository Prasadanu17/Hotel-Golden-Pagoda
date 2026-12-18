import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { BookingProvider } from "./components/Booking";
import Home from "./pages/Home";

const District = lazy(() => import("./pages/District"));
const Explore = lazy(() => import("./pages/Explore"));
const Rooms = lazy(() => import("./pages/Rooms"));
const RoomDetail = lazy(() => import("./pages/RoomDetail"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const LiveConditions = lazy(() => import("./pages/LiveConditions"));
const NotFound = lazy(() => import("./pages/NotFound"));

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
          <Route path="explore/gyalshing" element={<Navigate to="/explore/geyzing" replace />} />
          <Route path="explore/:slug" element={<District />} />
          <Route path="contact" element={<Contact />} />
          <Route path="live-conditions" element={<LiveConditions />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BookingProvider>
  );
}
