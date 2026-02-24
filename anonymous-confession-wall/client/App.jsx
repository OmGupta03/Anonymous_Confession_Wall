// client/src/App.jsx
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import useAuthStore from "./store/authStore";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import MyPosts from "./pages/MyPosts";
import Saved from "./pages/Saved";
import Profile from "./pages/Profile";

export default function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth);

  useEffect(() => {
    checkAuth(); // on mount: hits /api/auth/me, sets user if cookie exists
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index      element={<Home />} />
          <Route path="my-posts" element={<MyPosts />} />
          <Route path="saved"    element={<Saved />} />
          <Route path="profile"  element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}