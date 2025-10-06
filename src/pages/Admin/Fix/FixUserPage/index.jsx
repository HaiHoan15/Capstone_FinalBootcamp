import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../../API/api";

export default function FixUserPage() {
  const { taiKhoan } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    taiKhoan: "",
    matKhau: "",
    hoTen: "",
    soDT: "",
    maLoaiNguoiDung: "HV",
    maNhom: "GP01",
    email: "",
  });

  // Lấy thông tin người dùng khi mở trang
  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await api.get("QuanLyNguoiDung/LayDanhSachNguoiDung", {
          params: { MaNhom: "GP01" },
        });
        const user = res.data.find((u) => u.taiKhoan === taiKhoan);
        if (user) {
          setForm({
            taiKhoan: user.taiKhoan,
            matKhau: "",
            hoTen: user.hoTen || "",
            soDT: user.soDt || "",
            maLoaiNguoiDung: user.maLoaiNguoiDung || "HV",
            maNhom: "GP01",
            email: user.email || "",
          });
        } else {
          alert("Không tìm thấy người dùng!");
          navigate("/admin/danh-sach-nguoi-dung");
        }
      } catch (err) {
        console.error(err);
        alert("Lỗi khi tải thông tin người dùng!");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [taiKhoan, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Nếu người dùng không nhập mật khẩu -> bỏ thuộc tính đó đi (API không cần)
    const dataToSend = { ...form };
    if (!form.matKhau.trim()) {
      delete dataToSend.matKhau;
    }

    try {
      setLoading(true);
      await api.put("QuanLyNguoiDung/CapNhatThongTinNguoiDung", dataToSend);
      alert("Cập nhật người dùng thành công!");
      navigate("/admin/danh-sach-nguoi-dung");
    } catch (err) {
      console.error(err);
      alert("Cập nhật thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        Cập nhật thông tin người dùng
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Tài khoản (không sửa được) */}
        <div>
          <label className="block font-medium mb-1">Tài khoản</label>
          <input
            type="text"
            name="taiKhoan"
            value={form.taiKhoan}
            disabled
            className="w-full border rounded p-2 bg-gray-100"
          />
        </div>

        {/* Mật khẩu - không bắt buộc */}
        <div>
          <label className="block font-medium mb-1">Mật khẩu</label>
          <input
            type="text"
            name="matKhau"
            value={form.matKhau}
            onChange={handleChange}
            placeholder="(Để trống nếu không muốn đổi mật khẩu)"
            className="w-full border rounded p-2 italic text-gray-600"
          />
        </div>

        {/* Họ tên */}
        <div>
          <label className="block font-medium mb-1">Họ tên</label>
          <input
            type="text"
            name="hoTen"
            value={form.hoTen}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Số điện thoại */}
        <div>
          <label className="block font-medium mb-1">Số điện thoại</label>
          <input
            type="text"
            name="soDT"
            value={form.soDT}
            onChange={handleChange}
            className="w-full border rounded p-2"
          />
        </div>

        {/* Loại người dùng */}
        <div>
          <label className="block font-medium mb-1">Loại người dùng</label>
          <select
            name="maLoaiNguoiDung"
            value={form.maLoaiNguoiDung}
            onChange={handleChange}
            className="w-full border rounded p-2"
          >
            <option value="HV">Học viên</option>
            <option value="GV">Giáo vụ</option>
          </select>
        </div>

        {/* Nút cập nhật */}
        <div className="text-center mt-6">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Đang lưu..." : "Cập nhật"}
          </button>
        </div>
      </form>
    </div>
  );
}
