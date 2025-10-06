import React, { useState } from "react";
import api from "../../../API/api";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setUser } from "../../../redux/authSlice"; 

const LoginPage = () => {
  const [formData, setFormData] = useState({ taiKhoan: "", matKhau: "" });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("QuanLyNguoiDung/DangNhap", formData);

      // Cập nhật Redux 
      dispatch(setUser(res.data));

      // Lưu localStorage 
      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Đăng nhập thành công!");
      // Nếu là tài khoản GV (admin) điều hướng sang trang Admin
      if (res.data?.maLoaiNguoiDung === "GV") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      alert("Sai tài khoản hoặc mật khẩu!");
      console.error(err);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-md relative flex flex-col p-6 rounded-md text-black bg-white shadow-lg w-full">
        <div className="text-2xl font-bold mb-2 text-[#1e0e4b] text-center">
          Chào mừng tới <span className="text-[#7747ff]">E-Learning</span>
        </div>
        <div className="text-sm font-normal mb-6 text-center text-[#1e0e4b]">
          Hãy đăng nhập tài khoản của bạn
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="block relative">
            <label
              htmlFor="taiKhoan"
              className="block text-gray-600 cursor-text text-sm mb-2"
            >
              Tài khoản
            </label>
            <input
              type="text"
              id="taiKhoan"
              name="taiKhoan"
              value={formData.taiKhoan}
              onChange={handleChange}
              className="rounded border border-gray-300 text-sm w-full p-3 focus:ring-2 ring-offset-2 ring-[#7747ff] outline-0"
              required
            />
          </div>

          <div className="block relative">
            <label
              htmlFor="matKhau"
              className="block text-gray-600 cursor-text text-sm mb-2"
            >
              Mật khẩu
            </label>
            <input
              type="password"
              id="matKhau"
              name="matKhau"
              value={formData.matKhau}
              onChange={handleChange}
              className="rounded border border-gray-300 text-sm w-full p-3 focus:ring-2 ring-offset-2 ring-[#7747ff] outline-0"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-[#7747ff] w-max m-auto px-6 py-2 rounded text-white text-sm font-medium hover:bg-[#5d32cc] transition"
          >
            Đăng nhập
          </button>
        </form>

        <nav className="text-sm text-center mt-6">
          Chưa có tài khoản?{" "}
          <NavLink
            to="/dang-ky"
            className="text-sm text-[#7747ff] font-medium hover:underline"
          >
            Đăng ký ngay!
          </NavLink>
        </nav>
      </div>
    </div>
  );
};

export default LoginPage;
