import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../API/api";

const ClassList = () => {
  const [courses, setCourses] = useState([]);
  const [enrolledSet, setEnrolledSet] = useState(new Set());
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get("QuanLyKhoaHoc/LayDanhSachKhoaHoc?MaNhom=GP01");
        setCourses(res.data.slice(0, 8)); // lấy 8 khóa học đầu tiên
      } catch (err) {
        console.error("Lỗi khi gọi API:", err);
      }
    };

    const fetchEnrolled = async () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (!storedUser?.accessToken) return;
      try {
        const info = await api.post("QuanLyNguoiDung/ThongTinTaiKhoan", {}, { headers: { Authorization: `Bearer ${storedUser.accessToken}` } });
        const set = new Set((info.data?.chiTietKhoaHocGhiDanh || []).map((c) => String(c.maKhoaHoc)));
        setEnrolledSet(set);
      } catch (_) {}
    };

    fetchCourses();
    fetchEnrolled();
  }, []);

  // --- điều hướng tới chi tiết ---
  const goToDetail = (maKhoaHoc) => {
    navigate(`/chi-tiet-khoa-hoc/${maKhoaHoc}`);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">Các khóa học mới nhất</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {courses.map((course) => (
          <div
            key={course.maKhoaHoc}
            className="border rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
            onClick={() => goToDetail(course.maKhoaHoc)} 
          >
            <img
              src={course.hinhAnh}
              alt={course.tenKhoaHoc}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold mb-2 line-clamp-2">
                {course.tenKhoaHoc}
              </h3>
              <p className="text-sm text-gray-600 line-clamp-2">{course.moTa}</p>
              <div className="mt-4 flex items-center justify-between">
                {enrolledSet.has(String(course.maKhoaHoc)) ? (
                  <button
                    className="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300"
                    onClick={async (e) => {
                      e.stopPropagation();
                      try {
                        const storedUser = JSON.parse(localStorage.getItem("user"));
                        await api.post("QuanLyKhoaHoc/HuyGhiDanh", { maKhoaHoc: course.maKhoaHoc, taiKhoan: storedUser?.taiKhoan });
                        setEnrolledSet((prev) => {
                          const next = new Set(prev);
                          next.delete(String(course.maKhoaHoc));
                          return next;
                        });
                        alert("Đã hủy đăng ký");
                      } catch (err) {
                        console.error(err);
                        alert("Hủy đăng ký thất bại");
                      }
                    }}
                  >
                    Hủy
                  </button>
                ) : (
                  <button
                    className="bg-yellow-400 text-white px-4 py-2 rounded hover:bg-yellow-500"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToDetail(course.maKhoaHoc);
                    }}
                  >
                    Đăng ký
                  </button>
                )}
                <span className="text-sm text-gray-700">
                  👥 {course.soLuongHocVien || 0} Học viên
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClassList;
