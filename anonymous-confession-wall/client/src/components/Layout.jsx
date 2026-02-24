import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar    from "./Sidebar";
import Topbar     from "./Topbar";
import RightPanel from "./RightPanel";
import PostModal  from "./modals/PostModal";
import Toast      from "./Toast";

export default function Layout() {
  const [postOpen, setPostOpen] = useState(false);
  const [search,   setSearch]   = useState("");

  return (
    <>
      <Sidebar onPost={() => setPostOpen(true)} />

      <div className="main">
        <Topbar onSearch={setSearch} />

        <div style={{ display:"flex", alignItems:"stretch", minHeight:"calc(100vh - 57px)", width:"100%" }}>

          {/* Feed — grows to fill all space */}
          <div style={{ flex:1, minWidth:0, padding:"24px 32px" }}>
            <Outlet context={{ search, openPost: () => setPostOpen(true) }} />
          </div>

          {/* Right panel — fixed 300px, sticky */}
          <div style={{
            width:300, flexShrink:0,
            position:"sticky", top:57,
            height:"calc(100vh - 57px)", overflowY:"auto",
            borderLeft:"1px solid rgba(0,0,0,0.07)",
            background:"#fff",
          }}>
            <RightPanel />
          </div>

        </div>
      </div>

      <PostModal isOpen={postOpen} onClose={() => setPostOpen(false)} />
      <Toast />
    </>
  );
}