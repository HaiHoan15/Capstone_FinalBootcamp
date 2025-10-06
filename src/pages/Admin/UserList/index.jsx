import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../../API/api";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // phân trang client
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await api.get("QuanLyNguoiDung/LayDanhSachNguoiDung", {
          params: { MaNhom: "GP01" },
        });
        setUsers(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filtered = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return users;
    return users.filter((u) =>
      [u.taiKhoan, u.hoTen, u.email].some((v) => (v || "").toLowerCase().includes(keyword))
    );
  }, [users, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const start = (currentPage - 1) * itemsPerPage;
  const pageItems = filtered.slice(start, start + itemsPerPage);

  const getPageNumbers = () => {
    const maxButtons = 9; // số nút trang hiển thị tối đa
    if (totalPages <= maxButtons) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const windowSize = 5; // số nút quanh current
    let startPage = Math.max(1, currentPage - Math.floor(windowSize / 2));
    let endPage = startPage + windowSize - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = endPage - windowSize + 1;
    }

    const pages = [];
    // luôn có trang 1
    pages.push(1);
    if (startPage > 2) pages.push("ellipsis-start");

    for (let p = startPage; p <= endPage; p++) {
      if (p !== 1 && p !== totalPages) pages.push(p);
    }

    if (endPage < totalPages - 1) pages.push("ellipsis-end");
    // luôn có trang cuối
    if (totalPages > 1) pages.push(totalPages);
    return pages;
  };

  useEffect(() => {
    // reset về trang 1 khi tìm kiếm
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
              placeholder="Nhập vào tài khoản hoặc họ tên người dùng"
              className="w-full border rounded p-3 pr-20"
            />
            <button className="absolute top-1/2 -translate-y-1/2 right-2 bg-red-600 text-white px-4 py-2 rounded">
              Tìm
            </button>
          </div>
        </form>

        {/*  Nút thêm người dùng */}
        <button
          onClick={() => navigate("/admin/them-nguoi-dung")}
          className="ml-4 bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Thêm người dùng
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="text-left p-3">STT</th>
              <th className="text-left p-3">Tài khoản</th>
              <th className="text-left p-3">Họ tên</th>
              <th className="text-left p-3">Email</th>
              <th className="text-left p-3">Số điện thoại</th>
              <th className="text-left p-3">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-4 text-center">Đang tải...</td>
              </tr>
            ) : pageItems.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-4 text-center text-gray-600">Không có dữ liệu.</td>
              </tr>
            ) : (
              pageItems.map((u, idx) => (
                <tr key={u.taiKhoan} className={idx % 2 === 1 ? "bg-gray-50" : ""}>
                  <td className="p-3">{start + idx + 1}</td>
                  <td className="p-3 font-medium">{u.taiKhoan}</td>
                  <td className="p-3">{u.hoTen}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.soDt}</td>
                  <td className="p-3">
                    <div className="flex items-center gap-2">
                      {/* Nút Sửa */}
                      <button
                        onClick={() => navigate(`/admin/sua-nguoi-dung/${u.taiKhoan}`)}
                        className="px-3 py-1 rounded bg-yellow-400 text-white hover:bg-yellow-500"
                      >
                        Sửa
                      </button>

                      {/* Nút Xóa */}
                      <button
                        onClick={async () => {
                          if (window.confirm(`Bạn có chắc muốn xóa tài khoản "${u.taiKhoan}" không?`)) {
                            try {
                              await api.delete("QuanLyNguoiDung/XoaNguoiDung", {
                                params: { TaiKhoan: u.taiKhoan },
                              });
                              alert("Xóa người dùng thành công!");
                              setUsers((prev) => prev.filter((x) => x.taiKhoan !== u.taiKhoan));
                            } catch (err) {
                              console.error(err);
                              alert("Xóa người dùng thất bại!");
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

      {/* Pagination */}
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
              className={`px-3 py-1 border rounded ${item === currentPage ? "bg-blue-100 text-blue-600 border-blue-500" : "text-blue-500 hover:bg-gray-100"}`}
            >
              {item}
            </button>
          ) : (
            <span key={idx} className="px-2 text-gray-400">…</span>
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

