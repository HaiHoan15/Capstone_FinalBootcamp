import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../../../API/api";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    taiKhoan: "",
    hoTen: "",
    soDT: "",
    email: "",
    matKhau: "",
    xacNhanMatKhau: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!formData.taiKhoan.trim()) return "Vui lòng nhập tên tài khoản.";
    if (!formData.hoTen.trim()) return "Vui lòng nhập họ tên.";
    if (!formData.email.trim()) return "Vui lòng nhập email.";
    // simple email check
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(formData.email)) return "Email không hợp lệ.";
    if (!formData.soDT.trim()) return "Vui lòng nhập số điện thoại.";
    if (!formData.matKhau) return "Vui lòng nhập mật khẩu.";
    if (formData.matKhau.length < 6) return "Mật khẩu ít nhất 6 ký tự.";
    if (formData.matKhau !== formData.xacNhanMatKhau)
      return "Mật khẩu và xác nhận mật khẩu không khớp.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const errMsg = validate();
    if (errMsg) {
      setError(errMsg);
      return;
    }

    setLoading(true);
    try {
      await api.post("QuanLyNguoiDung/DangKy", {
        taiKhoan: formData.taiKhoan,
        matKhau: formData.matKhau,
        email: formData.email,
        soDT: formData.soDT,
        maLoaiNguoiDung: "HV", // mã loại người dùng cố định
        maNhom: "GP01", // mã nhóm cố định
        hoTen: formData.hoTen,
      });

      // nếu thành công
      alert("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate("/dang-nhap");
    } catch (err) {
      const msg = err.response?.data || "Đăng ký thất bại, thử lại sau.";
      setError(typeof msg === "string" ? msg : JSON.stringify(msg));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-md shadow">
        <h2 className="text-2xl font-bold mb-2 text-center text-[#1e0e4b]">
          Tạo tài khoản <span className="text-[#7747ff]">E-Learning</span>
        </h2>
        <p className="text-sm text-gray-600 mb-4 text-center">
          Nhập thông tin đầy đủ để bắt đầu học
        </p>

        {error && (
          <div className="mb-4 px-4 py-2 bg-red-50 text-red-700 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* tài khoản + họ tên */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Tên tài khoản</label>
              <input
                name="taiKhoan"
                value={formData.taiKhoan}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Họ tên</label>
              <input
                name="hoTen"
                value={formData.hoTen}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          </div>

          {/* email */}
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          {/* phone number*/}
          <div>
            <label className="block text-sm mb-1">Số điện thoại</label>
            <input
              name="soDT"
              value={formData.soDT}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>

          {/* mật khẩu + xác nhận mk*/}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Mật khẩu</label>
              <input
                name="matKhau"
                type="password"
                value={formData.matKhau}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Xác nhận mật khẩu</label>
              <input
                name="xacNhanMatKhau"
                type="password"
                value={formData.xacNhanMatKhau}
                onChange={handleChange}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded text-white ${loading ? "bg-gray-400" : "bg-[#7747ff] hover:bg-[#5a34cc]"
              }`}
          >
            {loading ? "Đang xử lý..." : "Đăng ký"}
          </button>
        </form>

        <nav className="text-sm text-center mt-4">
          Đã có tài khoản?{" "}
          <NavLink
            to="/dang-nhap"
            className="text-[#7747ff] font-medium hover:underline"
          >
            Đăng nhập ngay!
          </NavLink>
        </nav>
      </div>
    </div>
  );
}
