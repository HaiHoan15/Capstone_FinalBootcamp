import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../../../API/api";

export default function FixClassPage() {
  const { maKhoaHoc } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    maKhoaHoc: "",
    tenKhoaHoc: "",
    moTa: "",
    luotXem: 0,
    danhGia: 0,
    hinhAnh: "",
    maNhom: "GP01",
    maDanhMucKhoaHoc: "",
    taiKhoanNguoiTao: "",
    ngayTao: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  // 🧭 Lấy thông tin khóa học
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `QuanLyKhoaHoc/LayThongTinKhoaHoc?maKhoaHoc=${maKhoaHoc}`
        );
        const data = res.data;
        setForm({
          maKhoaHoc: data.maKhoaHoc,
          tenKhoaHoc: data.tenKhoaHoc,
          moTa: data.moTa || "",
          luotXem: data.luotXem || 0,
          danhGia: data.danhGia || 0,
          hinhAnh: data.hinhAnh || "",
          maNhom: "GP01",
          maDanhMucKhoaHoc: data.danhMucKhoaHoc?.maDanhMucKhoahoc || "",
          taiKhoanNguoiTao: data.nguoiTao?.taiKhoan || "",
          ngayTao: data.ngayTao || "",
        });
        setPreview(data.hinhAnh);
      } catch (err) {
        console.error(err);
        alert("Lỗi khi tải thông tin khóa học!");
        navigate("/admin/danh-sach-khoa-hoc");
      } finally {
        setLoading(false);
      }
    };
    fetchCourse();
  }, [maKhoaHoc, navigate]);

  // Xử lý thay đổi input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  // Xử lý upload hình ảnh
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  // Cập nhật khóa học
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      // Gửi dữ liệu cập nhật
      await api.post("QuanLyKhoaHoc/CapNhatKhoaHoc", form);

      // Nếu có hình ảnh mới thì upload thêm
      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);
        formData.append("tenKhoaHoc", form.tenKhoaHoc);

        await api.post("QuanLyKhoaHoc/UploadHinhAnhKhoaHoc", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      alert("Cập nhật khóa học thành công!");
      navigate("/admin/danh-sach-khoa-hoc");
    } catch (err) {
      console.error(err);
      alert("Cập nhật thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-semibold mb-4 text-center">
        Cập nhật thông tin khóa học
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Mã khóa học (không sửa được) */}
        <div>
          <label className="block font-medium mb-1">Mã khóa học</label>
          <input
            type="text"
            name="maKhoaHoc"
            value={form.maKhoaHoc}
            disabled
            className="w-full border rounded p-2 bg-gray-100"
          />
        </div>

        {/* Tên khóa học */}
        <div>
          <label className="block font-medium mb-1">Tên khóa học</label>
          <input
            type="text"
            name="tenKhoaHoc"
            value={form.tenKhoaHoc}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
        </div>

        {/* Mô tả */}
        <div>
          <label className="block font-medium mb-1">Mô tả</label>
          <textarea
            name="moTa"
            value={form.moTa}
            onChange={handleChange}
            rows={4}
            className="w-full border rounded p-2"
            placeholder="Nhập mô tả ngắn về khóa học"
          />
        </div>

        {/* Hình ảnh */}
        <div>
          <label className="block font-medium mb-1">Hình ảnh</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full border rounded p-2"
          />
          <p className="text-gray-500 italic text-sm mt-1">
            (Để trống nếu không muốn đổi ảnh)
          </p>

          {preview && (
            <img
              src={preview}
              alt="preview"
              className="mt-3 w-40 h-24 object-cover border rounded"
            />
          )}
        </div>

        {/* Danh mục */}
        <div>
          <label className="block font-medium mb-1">Danh mục khóa học</label>
          <input
            type="text"
            name="maDanhMucKhoaHoc"
            value={form.maDanhMucKhoaHoc}
            onChange={handleChange}
            className="w-full border rounded p-2"
            placeholder="VD: FrontEnd, BackEnd..."
          />
        </div>

        {/* Người tạo */}
        <div>
          <label className="block font-medium mb-1">Người tạo</label>
          <input
            type="text"
            name="taiKhoanNguoiTao"
            value={form.taiKhoanNguoiTao}
            disabled
            className="w-full border rounded p-2 bg-gray-100"
          />
        </div>

        {/* Ngày tạo */}
        <div>
          <label className="block font-medium mb-1">Ngày tạo</label>
          <input
            type="text"
            name="ngayTao"
            value={form.ngayTao}
            onChange={handleChange}
            className="w-full border rounded p-2"
            placeholder="VD: 06/10/2025"
          />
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
