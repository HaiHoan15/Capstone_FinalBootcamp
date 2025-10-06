import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../../../redux/authSlice";

export default function AdminHeader() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user) || JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const navItemClass = ({ isActive }) =>
    `text-gray-800 font-medium px-2 py-1 rounded ${isActive ? "text-red-600" : ""} hover:text-red-600`;

  return (
    <nav className="bg-white border-gray-200 shadow-md">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo + brand */}
        <NavLink to="/admin" className="flex items-center space-x-3">
          <img src="/images/logo.png" className="h-12" alt="Doge Logo" />
          <span className="self-center text-2xl font-bold text-red-600">E-Learning</span>
        </NavLink>

        {/* Nav actions */}
        <div className="flex items-center gap-6">
          <NavLink to="/admin/danh-sach-nguoi-dung" className={navItemClass}>Danh sách người dùng</NavLink>
          <NavLink to="/admin/danh-sach-khoa-hoc" className={navItemClass}>Danh sách khóa học</NavLink>
        </div>

        {/* User */}
        <div className="flex items-center gap-4">
          <NavLink to="/admin" className=  "text-blue-800 font-semibold">
            {user?.hoTen || user?.taiKhoan || "Quản trị"}
          </NavLink>
          <button
            onClick={handleLogout}
            className="py-2 px-3 rounded-sm transition-colors duration-300 text-gray-900 hover:text-red-600 font-bold"
          >
            ĐĂNG XUẤT
          </button>
        </div>
      </div>
    </nav>
  );
}


