import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../../API/api";

export default function AddUserPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    taiKhoan: "",
    matKhau: "",
    hoTen: "",
    email: "",
    soDT: "",
    maLoaiNguoiDung: "HV", // mặc định là học viên
    maNhom: "GP01", 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("QuanLyNguoiDung/ThemNguoiDung", form);
      alert("Thêm người dùng thành công!");
      navigate("/admin/danh-sach-nguoi-dung");
    } catch (error) {
      console.error(error);
      alert("Thêm người dùng thất bại! Vui lòng kiểm tra lại.");
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto bg-white shadow rounded">
      <h1 className="text-2xl font-semibold mb-6">Thêm người dùng</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
        {/* Cột trái */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-medium">Tài khoản</label>
            <input
              type="text"
              name="taiKhoan"
              value={form.taiKhoan}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Mật khẩu</label>
            <input
              type="password"
              name="matKhau"
              value={form.matKhau}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Họ tên</label>
            <input
              type="text"
              name="hoTen"
              value={form.hoTen}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
        </div>

        {/* Cột phải */}
        <div className="flex flex-col gap-4">
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Số điện thoại</label>
            <input
              type="text"
              name="soDT"
              value={form.soDT}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-medium">Loại người dùng</label>
            <select
              name="maLoaiNguoiDung"
              value={form.maLoaiNguoiDung}
              onChange={handleChange}
              className="w-full border rounded p-2"
            >
              <option value="GV">GIÁO VỤ</option>
              <option value="HV">HỌC VIÊN</option>
            </select>
          </div>
        </div>

        {/* Nút hành động */}
        <div className="col-span-2 flex items-center justify-between mt-6">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:underline"
          >
            &lt;&lt; Trở lại
          </button>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
            >
              Thêm
            </button>
            <button
              type="button"
              className="border px-6 py-2 rounded hover:bg-gray-100"
            >
              Lưu
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
