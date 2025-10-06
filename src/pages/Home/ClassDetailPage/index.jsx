import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../../API/api";

const ClassDetailPage = () => {
  const { maKhoaHoc } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [courseRes] = await Promise.all([
          api.get("QuanLyKhoaHoc/LayThongTinKhoaHoc", { params: { maKhoaHoc } }),
        ]);
        setCourse(courseRes.data);

        // Kiểm tra trạng thái đã ghi danh nếu đã đăng nhập
        const storedUser = JSON.parse(localStorage.getItem("user"));
        if (storedUser?.accessToken) {
          try {
            const infoRes = await api.post(
              "QuanLyNguoiDung/ThongTinTaiKhoan",
              {},
              { headers: { Authorization: `Bearer ${storedUser.accessToken}` } }
            );
            const list = infoRes.data?.chiTietKhoaHocGhiDanh || [];
            setIsEnrolled(list.some((c) => String(c.maKhoaHoc) === String(maKhoaHoc)));
          } catch (_) {
            // bỏ qua nếu lỗi
          }
        } else {
          setIsEnrolled(false);
        }
      } catch (err) {
        console.error("Lỗi API:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [maKhoaHoc]);

  if (loading) return <p className="p-6">Đang tải...</p>;
  if (!course) return <p className="p-6 text-gray-500">Không tìm thấy khóa học.</p>;

  const handleEnroll = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (!storedUser) {
        navigate("/dang-nhap");
        return;
      }

      const payload = { maKhoaHoc, taiKhoan: storedUser.taiKhoan };
      await api.post("QuanLyKhoaHoc/DangKyKhoaHoc", payload);
      alert("Đăng ký khóa học thành công!");
      setIsEnrolled(true);
    } catch (err) {
      console.error(err);
      alert("Đăng ký thất bại. Vui lòng thử lại!");
    }
  };

  const handleCancel = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (!storedUser) {
        alert("Vui lòng đăng nhập!");
        return;
      }
      const payload = { maKhoaHoc, taiKhoan: storedUser.taiKhoan };
      await api.post("QuanLyKhoaHoc/HuyGhiDanh", payload);
      alert("Đã hủy đăng ký khóa học!");
      setIsEnrolled(false);
    } catch (err) {
      console.error(err);
      alert("Hủy đăng ký thất bại. Vui lòng thử lại!");
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={course.hinhAnh}
          alt={course.tenKhoaHoc}
          className="w-full md:w-80 h-60 object-cover rounded shadow"
        />
        <div>
          <h2 className="text-2xl font-bold mb-4">{course.tenKhoaHoc}</h2>
          <p className="text-gray-700 mb-4">{course.moTa}</p>
          <p className="text-sm text-gray-500 mb-2">
            👤 Người tạo: {course.nguoiTao?.hoTen || "Không rõ"}
          </p>
          <p className="text-sm text-gray-500">
            👥 Số lượng học viên: {course.soLuongHocVien || 0}
          </p>
          {isEnrolled ? (
            <button onClick={handleCancel} className="mt-6 bg-gray-300 text-black px-6 py-2 rounded hover:bg-gray-400">
              Hủy đăng ký
            </button>
          ) : (
            <button onClick={handleEnroll} className="mt-6 bg-yellow-500 text-white px-6 py-2 rounded hover:bg-yellow-600">
              Đăng ký ngay
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClassDetailPage;
