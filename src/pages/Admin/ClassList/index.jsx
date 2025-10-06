import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../API/api";

export default function ClassList() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // phân trang client
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchClasses = async () => {
      setLoading(true);
      try {
        const res = await api.get("QuanLyKhoaHoc/LayDanhSachKhoaHoc", {
          params: { MaNhom: "GP01" },
        });
        setClasses(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
        setClasses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  // tìm kiếm khóa học
  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return classes;
    return classes.filter((c) =>
      [c.tenKhoaHoc, c.moTa, c.maKhoaHoc]
        .some((v) => (v || "").toLowerCase().includes(keyword))
    );
  }, [classes, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const start = (currentPage - 1) * itemsPerPage;
  const pageItems = filtered.slice(start, start + itemsPerPage);

  const getPageNumbers = () => {
    const maxButtons = 9;
    if (totalPages <= maxButtons) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const windowSize = 5;
    let startPage = Math.max(1, currentPage - Math.floor(windowSize / 2));
    let endPage = startPage + windowSize - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = endPage - windowSize + 1;
    }

    const pages = [];
    pages.push(1);
    if (startPage > 2) pages.push("ellipsis-start");

    for (let p = startPage; p <= endPage; p++) {
      if (p !== 1 && p !== totalPages) pages.push(p);
    }

    if (endPage < totalPages - 1) pages.push("ellipsis-end");
    if (totalPages > 1) pages.push(totalPages);
    return pages;
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  return (
    <div>
      {/* Thanh công cụ phía trên */}
      <div className="flex justify-between items-center mb-4">
        {/* Ô tìm kiếm */}
        <form onSubmit={(e) => e.preventDefault()} className="flex-1 max-w-xl">
          <div className="relative w-full">
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Nhập vào mã hoặc tên khóa học"
              className="w-full border rounded p-3 pr-20"
            />
            <button className="absolute top-1/2 -translate-y-1/2 right-2 bg-red-600 text-white px-4 py-2 rounded">
              Tìm
            </button>
          </div>
        </form>

        {/* Nút thêm khóa học */}
        <button
          onClick={() => navigate("/admin/them-khoa-hoc")}
          className="ml-4 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Thêm khóa học
        </button>
      </div>

      {/* Bảng danh sách khóa học */}
      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">STT</th>
              <th className="text-left p-3">Mã khóa học</th>
              <th className="text-left p-3">Tên khóa học</th>
              <th className="text-left p-3">Danh mục</th>
              <th className="text-left p-3">Người tạo</th>
              <th className="text-left p-3">Ngày tạo</th>
              <th className="text-left p-3">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-4 text-center">
                  Đang tải...
                </td>
              </tr>
            ) : pageItems.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-4 text-center text-gray-600">
                  Không có dữ liệu.
                </td>
              </tr>
            ) : (
              pageItems.map((c, idx) => (
                <tr key={c.maKhoaHoc} className={idx % 2 === 1 ? "bg-gray-50" : ""}>
                  <td className="p-3">{start + idx + 1}</td>
                  <td className="p-3 font-medium">{c.maKhoaHoc}</td>
                  <td className="p-3">{c.tenKhoaHoc}</td>
                  <td className="p-3">{c.danhMucKhoaHoc?.tenDanhMucKhoaHoc}</td>
                  <td className="p-3">{c.nguoiTao?.hoTen}</td>
                  <td className="p-3">{c.ngayTao}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      {/* Nút sửa */}
                      <button
                        onClick={() =>
                          navigate(`/admin/sua-khoa-hoc/${c.maKhoaHoc}`)
                        }
                        className="px-3 py-1 rounded bg-yellow-400 text-white hover:bg-yellow-500"
                      >
                        Sửa
                      </button>

                      {/* Nút xóa */}
                      <button
                        onClick={async () => {
                          if (
                            window.confirm(
                              `Bạn có chắc muốn xóa khóa học "${c.tenKhoaHoc}" không?`
                            )
                          ) {
                            try {
                              await api.delete("QuanLyKhoaHoc/XoaKhoaHoc", {
                                params: { MaKhoaHoc: c.maKhoaHoc },
                              });
                              alert("Xóa khóa học thành công!");
                              setClasses((prev) =>
                                prev.filter((x) => x.maKhoaHoc !== c.maKhoaHoc)
                              );
                            } catch (err) {
                              console.error(err);
                              alert("Xóa khóa học thất bại!");
                            }
                          }
                        }}
                        className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
                      >
                        Xóa
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Phan trang */}
      <div className="flex justify-center items-center gap-2 flex-wrap mt-6">
        <button
          onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 text-blue-500 disabled:opacity-50"
        >
          ← prev
        </button>

        {getPageNumbers().map((item, idx) =>
          typeof item === "number" ? (
            <button
              key={idx}
              onClick={() => setCurrentPage(item)}
              className={`px-3 py-1 border rounded ${
                item === currentPage
                  ? "bg-blue-100 text-blue-600 border-blue-500"
                  : "text-blue-500 hover:bg-gray-100"
              }`}
            >
              {item}
            </button>
          ) : (
            <span key={idx} className="px-2 text-gray-400">
              …
            </span>
          )
        )}

        <button
          onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 text-blue-500 disabled:opacity-50"
        >
          next →
        </button>
      </div>
    </div>
  );
}
