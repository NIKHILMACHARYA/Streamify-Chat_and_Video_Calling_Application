import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const Layout = ({ children, showSidebar = false }) => {
  return (
    <div className="h-screen flex flex-col">
      {showSidebar ? (
        <div className="flex flex-1 min-h-0">
          <Sidebar />
          <div className="flex-1 flex flex-col min-w-0">
            <Navbar />
            <main className="flex-1 overflow-y-auto">{children}</main>
          </div>
        </div>
      ) : (
        <>
          <Navbar />
          <main className="flex-1 min-h-0">{children}</main>
        </>
      )}
    </div>
  );
};
export default Layout;
