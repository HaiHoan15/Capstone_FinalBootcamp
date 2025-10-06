import { NavLink, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../../../redux/authSlice';
import api from '../../../../API/api';

export default function Header() {
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Lấy user từ redux
  const user = useSelector((state) => state.auth.user);

  //chức năng tìm kiếm
  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/tim-kiem-khoa-hoc?tenKhoaHoc=${encodeURIComponent(search)}`);
      setSearch(""); // clear search 
    }
  };

  // gọi api lấy danh mục khóa học
  useEffect(() => {
    api
      .get("QuanLyKhoaHoc/LayDanhMucKhoaHoc")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Lỗi lấy danh mục:", err));
  }, []);

  // hover header 
  const navItemClass = ({ isActive }) =>
    `block py-2 px-3 rounded-sm transition-colors duration-300 
         ${isActive ? "bg-red-600 text-white md:bg-transparent md:text-red-600" : "text-gray-900 dark:text-white"}
         hover:bg-red-100 md:hover:bg-transparent md:hover:text-red-500`;

  // Xử lý logout
  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900 shadow-md">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center space-x-3">
          <img src="/images/logo.png" className="h-12" alt="Doge Logo" />
          <span className="self-center text-2xl font-bold text-red-600">E-Learning</span>
        </NavLink>

        {/* Danh mục + Tìm kiếm */}
        <div className="flex items-center space-x-6 flex-1 justify-center">
          {/* Danh mục khóa học */}
          <div className="relative group border border-gray-300 rounded-md">
            <button className="flex items-center px-4 py-2 text-gray-900 hover:text-red-600 w-full">
              <svg className="w-5 h-5 mr-2" xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Danh mục khóa học
            </button>
            <ul className="absolute left-0 hidden group-hover:block bg-white border border-gray-300 rounded-md shadow-md w-56 z-50">
              {categories.map((item) => (
                <li key={item.maDanhMuc}>
                  <NavLink
                    to={`/danh-muc-khoa-hoc/${item.maDanhMuc}`}
                    className="block px-4 py-2 hover:bg-red-100 text-gray-700"
                  >
                    {item.tenDanhMuc}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Ô tìm kiếm */}
          <form onSubmit={handleSearch} className="max-w-md w-full">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500" xmlns="http://www.w3.org/2000/svg"
                  fill="none" viewBox="0 0 20 20">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"
                    strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
                </svg>
              </div>
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="block w-full p-3 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 
                 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Tìm khóa học"
              />
            </div>
          </form>
        </div>

        {/* Nếu có user thì hiển thị tên tài khoản + đăng xuất */}
        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          {user ? (
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg 
                    bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 
                    md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">

              {/* tên tài khoản user */}
              <li>
                <NavLink
                  to="/thong-tin-nguoi-dung"
                  className={navItemClass}
                >
                  {user.hoTen || user.taiKhoan  }
                </NavLink>
              </li>

              {/* Đăng xuất */}
              <li>
                <button
                  onClick={handleLogout}
                  className="block py-2 px-3 rounded-sm transition-colors duration-300 
                     text-gray-900 dark:text-white hover:bg-red-100 md:hover:bg-transparent md:hover:text-red-500"
                >
                  ĐĂNG XUẤT
                </button>
              </li>
            </ul>
          ) : (
            <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg 
                    bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 
                    md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
              <li>
                <NavLink to="dang-nhap" className={navItemClass}>ĐĂNG NHẬP</NavLink>
              </li>
              <li>
                <NavLink to="dang-ky" className={navItemClass}>ĐĂNG KÝ</NavLink>
              </li>
            </ul>
          )}
        </div>

      </div>
    </nav>
  );
}
