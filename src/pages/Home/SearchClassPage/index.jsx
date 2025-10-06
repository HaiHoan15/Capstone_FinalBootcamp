import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; 
import api from "../../../API/api";

const SearchClassPage = () => {
  const location = useLocation();
  const navigate = useNavigate(); 

  // Lấy keyword từ query string
  const queryParams = new URLSearchParams(location.search);
  const keyword = queryParams.get("tenKhoaHoc") || "";

  // State
  const [courses, setCourses] = useState([]);
  const [enrolledSet, setEnrolledSet] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  // --- Phân trang ---
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // số thẻ card trong 1 trang 

  // --- API ---
  useEffect(() => {
    const fetchCourses = async () => {
      if (!keyword) return;
      setLoading(true);
      setCourses([]);
      try {
        const res = await api.get("QuanLyKhoaHoc/LayDanhSachKhoaHoc_PhanTrang", {
          params: {
            tenKhoaHoc: keyword,
            page: currentPage,
            pageSize: itemsPerPage,
            MaNhom: "GP01",
          },
        });

        setCourses(res.data.items || []);
        setTotalCount(res.data.totalCount || 0);
      } catch (err) {
        console.error("Lỗi gọi API:", err);
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    const fetchEnrolled = async () => {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      if (!storedUser?.accessToken) return;
      try {
        const info = await api.post("QuanLyNguoiDung/ThongTinTaiKhoan", {}, { headers: { Authorization: `Bearer ${storedUser.accessToken}` } });
        setEnrolledSet(new Set((info.data?.chiTietKhoaHocGhiDanh || []).map((c) => String(c.maKhoaHoc))));
      } catch (_) {}
    };

    fetchCourses();
    fetchEnrolled();
  }, [keyword, currentPage]);

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // --- điều hướng tới chi tiết ---
  const goToDetail = (maKhoaHoc) => {
    navigate(`/chi-tiet-khoa-hoc/${maKhoaHoc}`);
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">
        Tìm thấy {totalCount} khóa học cho từ khóa:{" "}
        <span className="text-blue-600">{keyword}</span>
      </h2>

      {loading ? (
        <p>Đang tải...</p>
      ) : courses.length === 0 ? (
        <p className="text-gray-500 italic">Không tìm thấy khóa học nào.</p>
      ) : (
        <>
          {/* Grid danh sách khóa học */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {courses.map((course) => (
              <div
                key={course.maKhoaHoc}
                onClick={() => goToDetail(course.maKhoaHoc)}
                className="cursor-pointer border rounded-lg shadow-md overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-xl"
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
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {course.moTa}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    👤 Người tạo: {course.nguoiTao?.hoTen || "Không rõ"}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    {enrolledSet.has(String(course.maKhoaHoc)) ? (
                      <button
                        onClick={async (e) => {
                          e.stopPropagation();
                          try {
                            const storedUser = JSON.parse(localStorage.getItem("user"));
                            await api.post("QuanLyKhoaHoc/HuyGhiDanh", { maKhoaHoc: course.maKhoaHoc, taiKhoan: storedUser?.taiKhoan });
                            setEnrolledSet((prev) => { const n = new Set(prev); n.delete(String(course.maKhoaHoc)); return n; });
                            alert("Đã hủy đăng ký");
                          } catch (err) {
                            console.error(err);
                            alert("Hủy đăng ký thất bại");
                          }
                        }}
                        className="bg-gray-200 text-black px-4 py-2 rounded hover:bg-gray-300"
                      >Hủy</button>
                    ) : (
                      <button
                        onClick={(e) => { e.stopPropagation(); goToDetail(course.maKhoaHoc); }}
                        className="bg-yellow-400 text-white px-4 py-2 rounded hover:bg-yellow-500"
                      >Đăng ký</button>
                    )}
                    <span className="text-sm text-gray-700">
                      👥 {course.soLuongHocVien || 0} Học viên
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* chọn số trang */}
          <div className="flex justify-center items-center space-x-2 mt-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 text-blue-500 disabled:opacity-50"
            >
              ← Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-1 border rounded ${
                  page === currentPage
                    ? "bg-blue-100 text-blue-600 border-blue-500"
                    : "text-blue-500 hover:bg-gray-100"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 text-blue-500 disabled:opacity-50"
            >
              Next →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default SearchClassPage;
