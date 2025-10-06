import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../../API/api";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

export default function AddClassPage() {
  const [form, setForm] = useState({
    maKhoaHoc: "",
    tenKhoaHoc: "",
    moTa: "",
    luotXem: 0,
    danhGia: 0,
    maDanhMucKhoaHoc: "",
    nguoiTao: "",
    ngayTao: "",
    hinhAnh: null,
  });
  const [danhMuc, setDanhMuc] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Lấy danh mục và người tạo
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resDM = await api.get("QuanLyKhoaHoc/LayDanhMucKhoaHoc");
        setDanhMuc(resDM.data || []);
        const user = JSON.parse(localStorage.getItem("user"));
        setForm((prev) => ({
          ...prev,
          nguoiTao: user?.taiKhoan || "",
        }));
      } catch (err) {
        console.error("Lỗi khi tải danh mục:", err);
      }
    };
    fetchData();
  }, []);

  // Hàm thay đổi input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Upload hình ảnh riêng
  const handleUpload = async () => {
    if (!form.hinhAnh) {
      alert("Vui lòng chọn hình ảnh trước khi upload!");
      return;
    }
    const fd = new FormData();
    fd.append("file", form.hinhAnh);
    fd.append("tenKhoaHoc", form.tenKhoaHoc);
    try {
      await api.post("QuanLyKhoaHoc/UploadHinhAnhKhoaHoc", fd);
      alert("Upload hình ảnh thành công!");
    } catch (err) {
      console.error(err);
      alert("Upload hình ảnh thất bại!");
    }
  };

  // Gửi form thêm khóa học
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.maKhoaHoc || !form.tenKhoaHoc || !form.maDanhMucKhoaHoc) {
      alert("Vui lòng nhập đầy đủ mã, tên và danh mục khóa học!");
      return;
    }

    setLoading(true);
    try {
      const dataSubmit = {
        maKhoaHoc: form.maKhoaHoc,
        biDanh: form.tenKhoaHoc.replace(/\s+/g, "-").toLowerCase(),
        tenKhoaHoc: form.tenKhoaHoc,
        moTa: form.moTa,
        luotXem: Number(form.luotXem),
        danhGia: Number(form.danhGia),
        hinhAnh: form.hinhAnh?.name || "default.jpg",
        maNhom: "GP01",
        ngayTao: form.ngayTao || new Date().toISOString().slice(0, 10),
        maDanhMucKhoaHoc: form.maDanhMucKhoaHoc,
        taiKhoanNguoiTao: form.nguoiTao,
      };

      await api.post("QuanLyKhoaHoc/ThemKhoaHoc", dataSubmit);
      alert("Thêm khóa học thành công!");
      navigate("/admin/danh-sach-khoa-hoc");
    } catch (err) {
      console.error(err);
      alert("Thêm khóa học thất bại!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow max-w-4xl mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Thêm khóa học</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Dòng 1 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Mã khóa học</label>
            <input
              name="maKhoaHoc"
              value={form.maKhoaHoc}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder="Nhập mã khóa học"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Đánh giá</label>
            <input
              name="danhGia"
              value={form.danhGia}
              onChange={handleChange}
              type="number"
              className="w-full border p-2 rounded"
              placeholder="0"
            />
          </div>
        </div>

        {/* Dòng 2 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Tên khóa học</label>
            <input
              name="tenKhoaHoc"
              value={form.tenKhoaHoc}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder="Nhập tên khóa học"
            />
          </div>
          <div>
            <label className="block font-medium mb-1">Lượt xem</label>
            <input
              name="luotXem"
              value={form.luotXem}
              onChange={handleChange}
              type="number"
              className="w-full border p-2 rounded"
              placeholder="0"
            />
          </div>
        </div>

        {/* Dòng 3 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Danh mục khóa học</label>
            <select
              name="maDanhMucKhoaHoc"
              value={form.maDanhMucKhoaHoc}
              onChange={handleChange}
              className="w-full border p-2 rounded"
            >
              <option value="">-- Chọn danh mục --</option>
              {danhMuc.map((dm) => (
                <option key={dm.maDanhMuc} value={dm.maDanhMuc}>
                  {dm.tenDanhMuc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-medium mb-1">Người tạo</label>
            <input
              name="nguoiTao"
              value={form.nguoiTao}
              disabled
              className="w-full border p-2 rounded bg-gray-100"
            />
          </div>
        </div>

        {/* Dòng 4 */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-1">Ngày tạo</label>
            <input
              name="ngayTao"
              value={form.ngayTao}
              onChange={handleChange}
              className="w-full border p-2 rounded"
              placeholder="dd/MM/yyyy"
              type="date"
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Hình ảnh</label>
            <div className="flex gap-2 items-center">
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, hinhAnh: e.target.files[0] }))
                }
              />
              <button
                type="button"
                onClick={handleUpload}
                className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              >
                Upload
              </button>
            </div>
          </div>
        </div>

        {/* Mô tả (CKEditor) */}
        <div>
          <label className="block font-medium mb-1">Mô tả</label>
          <CKEditor
            editor={ClassicEditor}
            data={form.moTa}
            onChange={(_, editor) => {
              const data = editor.getData();
              setForm((prev) => ({ ...prev, moTa: data }));
            }}
          />
        </div>

        {/* Nút hành động */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="text-blue-600 hover:underline"
          >
            &lt;&lt; Trở lại
          </button>

          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Đang lưu..." : "Thêm"}
          </button>
        </div>
      </form>
    </div>
  );
}
