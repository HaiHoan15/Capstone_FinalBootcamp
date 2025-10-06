import { NavLink } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-10">
      <div className="max-w-screen-xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Cột logo + giới thiệu */}
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <img src="/images/logo.png" alt="Logo" className="w-12 h-12" />
            <span className="text-xl font-bold">E-Learning</span>
          </div>
          <p className="text-gray-400 text-sm">
            Nền tảng học trực tuyến hiện đại, giúp bạn chinh phục kiến thức lập
            trình từ cơ bản đến nâng cao.
          </p>
        </div>

        {/* Menu */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Danh mục</h3>
          <ul className="space-y-2 text-gray-400">
            <li><NavLink to="/" className="hover:text-red-500">Trang chủ</NavLink></li>
            <li><NavLink to="/danh-muc-khoa-hoc/BackEnd" className="hover:text-red-500">BackEnd</NavLink></li>
            <li><NavLink to="/danh-muc-khoa-hoc/FrontEnd" className="hover:text-red-500">FrontEnd</NavLink></li>
            <li><NavLink to="/danh-muc-khoa-hoc/FullStack" className="hover:text-red-500">FullStack</NavLink></li>
          </ul>
        </div>

        {/* Hỗ trợ */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Hỗ trợ</h3>
          <ul className="space-y-2 text-gray-400">
            <li><NavLink to="/" className="hover:text-red-500">Liên hệ</NavLink></li>
            <li><NavLink to="/" className="hover:text-red-500">Giới thiệu</NavLink></li>
            <li><NavLink to="/" className="hover:text-red-500">Câu hỏi thường gặp</NavLink></li>
          </ul>
        </div>

        {/* Mạng xã hội */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Kết nối với chúng tôi</h3>
          <div className="flex space-x-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <i className="fab fa-facebook-f"></i>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <i className="fab fa-twitter"></i>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Bản quyền */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} E-Learning. All rights reserved.
      </div>
    </footer>
  );
}
