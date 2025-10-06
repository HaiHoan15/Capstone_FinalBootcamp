import React, { useEffect, useState } from "react";
import api from "../../../API/api";
import { useDispatch } from "react-redux";
import { setUser } from "../../../redux/authSlice";

export default function AdminPage() {
  const [userInfo, setUserInfo] = useState(null);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) return;

    const fetchUserInfo = async () => {
      try {
        const res = await api.post(
          "QuanLyNguoiDung/ThongTinTaiKhoan",
          {},
          { headers: { Authorization: `Bearer ${storedUser.accessToken}` } }
        );
        setUserInfo(res.data);
        setFormData({
          taiKhoan: res.data.taiKhoan || storedUser.taiKhoan,
          hoTen: res.data.hoTen || "",
          email: res.data.email || "",
          soDT: res.data.soDT || "",
          maNhom: res.data.maNhom || storedUser.maNhom || "GP01",
          maLoaiNguoiDung: res.data.maLoaiNguoiDung || storedUser.maLoaiNguoiDung || "GV",
          matKhau: "",
        });
      } catch (error) {
        console.error("Lỗi lấy thông tin tài khoản:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData) return;
    setMessage("");
    setSaving(true);
    try {
      const payload = {
        taiKhoan: formData.taiKhoan,
        matKhau: formData.matKhau || "",
        hoTen: formData.hoTen,
        soDT: formData.soDT,
        maLoaiNguoiDung: formData.maLoaiNguoiDung,
        maNhom: formData.maNhom,
        email: formData.email,
      };

      await api.put("QuanLyNguoiDung/CapNhatThongTinNguoiDung", payload);

      const storedUser = JSON.parse(localStorage.getItem("user")) || {};
      const updatedUser = { ...storedUser, ...payload };
      dispatch(setUser(updatedUser));
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUserInfo((prev) => ({ ...prev, ...payload }));
      setMessage("Cập nhật thông tin thành công!");
      setFormData((prev) => ({ ...prev, matKhau: "" }));
    } catch (err) {
      console.error(err);
      setMessage("Cập nhật thất bại. Vui lòng thử lại!");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="text-center mt-10">Đang tải thông tin...</p>;
  if (!userInfo) return <p className="text-center mt-10">Không có thông tin người dùng!</p>;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-red-600">Thông tin tài khoản (Quản trị)</h2>
      {message && <div className="mb-3 text-center text-sm">{message}</div>}
      {formData && (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm mb-1">Tài khoản</label>
            <input type="text" name="taiKhoan" value={formData.taiKhoan} onChange={handleChange} className="w-full border rounded p-2 bg-gray-100" disabled />
          </div>
          <div>
            <label className="block text-sm mb-1">Họ tên</label>
            <input type="text" name="hoTen" value={formData.hoTen} onChange={handleChange} className="w-full border rounded p-2" required />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full border rounded p-2" required />
          </div>
          <div>
            <label className="block text-sm mb-1">Số điện thoại</label>
            <input type="tel" name="soDT" value={formData.soDT} onChange={handleChange} className="w-full border rounded p-2" required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Mã nhóm</label>
              <input type="text" name="maNhom" value={formData.maNhom} onChange={handleChange} className="w-full border rounded p-2" required />
            </div>
            <div>
              <label className="block text-sm mb-1">Mật khẩu (đổi nếu cần)</label>
              <input type="password" name="matKhau" value={formData.matKhau} onChange={handleChange} className="w-full border rounded p-2" placeholder="Để trống nếu không đổi" />
            </div>
          </div>
          <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-60" disabled={saving}>
            {saving ? "Đang lưu..." : "Cập nhật"}
          </button>
        </form>
      )}
    </div>
  );
}
