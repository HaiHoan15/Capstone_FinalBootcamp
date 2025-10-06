import React, { useEffect, useState } from "react";
import api from "../../../API/api";
import { useDispatch } from "react-redux";
import { setUser } from "../../../redux/authSlice";

const UserPage = () => {
  const [userInfo, setUserInfo] = useState(null);
  const [formData, setFormData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [activeTab, setActiveTab] = useState("info"); 
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const dispatch = useDispatch();

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser) return;

    const fetchUserInfo = async () => {
      try {
        const res = await api.post(
          "QuanLyNguoiDung/ThongTinTaiKhoan",
          {}, 
          {
            headers: {
              Authorization: `Bearer ${storedUser.accessToken}`,
            },
          }
        );
        setUserInfo(res.data);
        setFormData({
          taiKhoan: res.data.taiKhoan || storedUser.taiKhoan,
          hoTen: res.data.hoTen || "",
          email: res.data.email || "",
          soDT: res.data.soDT || "",
          maNhom: res.data.maNhom || storedUser.maNhom || "GP01",
          maLoaiNguoiDung: res.data.maLoaiNguoiDung || storedUser.maLoaiNguoiDung || "HV",
          matKhau: "", // để trống nếu không đổi
        });
        const list = Array.isArray(res.data.chiTietKhoaHocGhiDanh) ? res.data.chiTietKhoaHocGhiDanh : [];
        if (list.length > 0) {
          try {
            const details = await Promise.all(
              list.map((c) => api.get("QuanLyKhoaHoc/LayThongTinKhoaHoc", { params: { maKhoaHoc: c.maKhoaHoc } }))
            );
            setEnrolledCourses(details.map((d) => d.data));
          } catch (e) {
            setEnrolledCourses(list.map((c) => ({ maKhoaHoc: c.maKhoaHoc, tenKhoaHoc: c.tenKhoaHoc })));
          }
        } else {
          setEnrolledCourses([]);
        }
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
      // API yêu cầu đủ
      const payload = {
        taiKhoan: formData.taiKhoan,
        matKhau: formData.matKhau || "",
        hoTen: formData.hoTen,
        soDT: formData.soDT,
        maLoaiNguoiDung: formData.maLoaiNguoiDung,
        maNhom: formData.maNhom,
        email: formData.email,
      };

      const res = await api.put("QuanLyNguoiDung/CapNhatThongTinNguoiDung", payload);

      const storedUser = JSON.parse(localStorage.getItem("user")) || {};
      const updatedUser = {
        ...storedUser,
        ...payload,
      };
      dispatch(setUser(updatedUser));
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setUserInfo((prev) => ({ ...prev, ...payload }));
      setMessage("Cập nhật thông tin thành công!");
      // reset mật khẩu sau khi gửi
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
    <div className="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-red-600">Thông tin tài khoản</h2>
      {/* Tabs */}
      <div className="flex gap-2 mb-6">
        <button
          className={`px-4 py-2 rounded border ${activeTab === "info" ? "bg-red-600 text-white border-red-600" : "bg-white text-black"}`}
          onClick={() => setActiveTab("info")}
        >
          Thông tin tài khoản
        </button>
        <button
          className={`px-4 py-2 rounded border ${activeTab === "courses" ? "bg-red-600 text-white border-red-600" : "bg-white text-black"}`}
          onClick={() => setActiveTab("courses")}
        >
          Lớp học đăng ký
        </button>
      </div>
      {message && (
        <div className="mb-3 text-center text-sm">
          {message}
        </div>
      )}
      {/* Tab: thông tin tài khoản */}
      {activeTab === "info" && formData && (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm mb-1">Tài khoản</label>
            <input
              type="text"
              name="taiKhoan"
              value={formData.taiKhoan}
              onChange={handleChange}
              className="w-full border rounded p-2 bg-gray-100"
              disabled
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Họ tên</label>
            <input
              type="text"
              name="hoTen"
              value={formData.hoTen}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1">Số điện thoại</label>
            <input
              type="tel"
              name="soDT"
              value={formData.soDT}
              onChange={handleChange}
              className="w-full border rounded p-2"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm mb-1">Mã nhóm</label>
              <input
                type="text"
                name="maNhom"
                value={formData.maNhom}
                onChange={handleChange}
                className="w-full border rounded p-2"
                required
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Mật khẩu (đổi nếu cần)</label>
              <input
                type="password"
                name="matKhau"
                value={formData.matKhau}
                onChange={handleChange}
                className="w-full border rounded p-2"
                placeholder="Để trống nếu không đổi"
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 disabled:opacity-60"
            disabled={saving}
          >
            {saving ? "Đang lưu..." : "Cập nhật"}
          </button>
        </form>
      )}
      {/* Tab: danh sách khóa học đã đăng ký */}
      {activeTab === "courses" && (
        <div>
          <form onSubmit={(e) => e.preventDefault()} className="mb-4 max-w-md">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <svg className="w-4 h-4 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" /></svg>
              </div>
              <input type="search" value={search} onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }} className="block w-full p-3 pl-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Nhập khóa học cần tìm..." />
            </div>
          </form>

          {enrolledCourses.length > 0 ? (
            (() => {
              const filtered = enrolledCourses.filter((c) => (c.tenKhoaHoc || "").toLowerCase().includes(search.toLowerCase()));
              const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
              const start = (currentPage - 1) * itemsPerPage;
              const current = filtered.slice(start, start + itemsPerPage);
              return (
                <>
                  <ul className="space-y-4">
                    {current.map((course) => (
                      <li key={course.maKhoaHoc} className="flex items-start gap-4 p-3 border rounded">
                        <img src={course.hinhAnh} alt={course.tenKhoaHoc} className="w-32 h-20 object-cover rounded" />
                        <div className="flex-1">
                          <div className="font-semibold mb-1">{course.tenKhoaHoc}</div>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-2">{course.moTa}</p>
                          <div className="text-xs text-gray-500">👥 {course.soLuongHocVien || 0} học viên</div>
                        </div>
                        <button
                          onClick={async () => {
                            try {
                              await api.post("QuanLyKhoaHoc/HuyGhiDanh", { maKhoaHoc: course.maKhoaHoc, taiKhoan: formData?.taiKhoan });
                              setEnrolledCourses((prev) => prev.filter((x) => x.maKhoaHoc !== course.maKhoaHoc));
                              setMessage("Đã hủy khóa học.");
                            } catch (e) {
                              console.error(e);
                              setMessage("Hủy khóa học thất bại.");
                            }
                          }}
                          className="h-9 px-3 rounded bg-gray-200 hover:bg-gray-300"
                        >Hủy</button>
                      </li>
                    ))}
                  </ul>

                  <div className="flex justify-center items-center space-x-2 mt-6">
                    <button onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1} className="px-3 py-1 text-blue-500 disabled:opacity-50">← prev</button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <button key={page} onClick={() => setCurrentPage(page)} className={`px-3 py-1 border rounded ${page === currentPage ? "bg-blue-100 text-blue-600 border-blue-500" : "text-blue-500 hover:bg-gray-100"}`}>{page}</button>
                    ))}
                    <button onClick={() => setCurrentPage((p) => p + 1)} disabled={currentPage === totalPages} className="px-3 py-1 text-blue-500 disabled:opacity-50">next →</button>
                  </div>
                </>
              );
            })()
          ) : (
            <p className="text-sm text-gray-600">Bạn chưa đăng ký khóa học nào.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default UserPage;
