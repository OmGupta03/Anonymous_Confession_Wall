import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import useAuthStore from "./store/authStore";
import Layout  from "./components/Layout";
import Home    from "./pages/Home";
import MyPosts from "./pages/MyPosts";
import Saved   from "./pages/Saved";
import Profile from "./pages/Profile";

export default function App() {
  const checkAuth = useAuthStore((s) => s.checkAuth);
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    // Check auth on mount
    if (isFirstLoad) {
      setIsFirstLoad(false);
    }
    checkAuth();
  }, [isFirstLoad]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index           element={<Home />}    />
          <Route path="my-posts" element={<MyPosts />} />
          <Route path="saved"    element={<Saved />}   />
          <Route path="profile"  element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
