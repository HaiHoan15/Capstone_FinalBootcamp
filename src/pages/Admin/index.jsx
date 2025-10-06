import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import AdminHeader from "./_Components/Header";

export default function Admin() {
  const reduxUser = useSelector((state) => state.auth.user);
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const user = reduxUser || storedUser;

  if (!user || user?.maLoaiNguoiDung !== "GV") {
    return <Navigate to="/dang-nhap" replace />;
  }

  return (
    <div>
      <AdminHeader />
      <div className="container mx-auto px-4 py-6">
        <Outlet />
      </div>
    </div>
  );
}