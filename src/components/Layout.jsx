import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

function Layout() {
  return (
    <div className="app">
      <Sidebar />

      <main className="main-content">
        <Outlet />
      </main>

      <MobileNav />
    </div>
  );
}

export default Layout;
