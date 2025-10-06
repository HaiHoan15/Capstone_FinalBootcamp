import { Route } from "react-router-dom";

// trang chính
import Home from "../pages/Home";
import HomePage from "../pages/Home/HomePage";
import AboutPage from "../pages/Home/AboutPage"
import ListClassPage from "../pages/Home/ListClassPage"
import ClassDetailPage from "../pages/Home/ClassDetailPage"
import SearchClassPage from "../pages/Home/SearchClassPage"
import LoginPage from "../pages/Home/LoginPage"
import RegisterPage from "../pages/Home/RegisterPage"
import UserPage from "../pages/Home/UserPage"

//trang quản lý
import Admin from "../pages/Admin";
import AdminPage from "../pages/Admin/AdminPage"
import UserList from "../pages/Admin/UserList"
import ClassList from "../pages/Admin/ClassList"
import AddUserPage from "../pages/Admin/Add/AddUserPage"
import AddClassPage from "../pages/Admin/Add/AddClassPage"
import FixUserPage from "../pages/Admin/Fix/FixUserPage"
import FixClassPage from "../pages/Admin/Fix/FixClassPage"

const routes = [
    {
        path: "/",
        Element: Home,
        nested: [
            {
                index: true,
                element: HomePage,
            },
            {
                path: "gioi-thieu",
                element: AboutPage,
            },
            {
                path: "/danh-muc-khoa-hoc/:maDanhMuc",
                element: ListClassPage,
            },
            {
                path: "chi-tiet-khoa-hoc/:maKhoaHoc",
                element: ClassDetailPage,
            },
            {
                path: "tim-kiem-khoa-hoc",
                element: SearchClassPage,
            },
            {
                path: "dang-nhap",
                element: LoginPage,
            },
            {
                path: "dang-ky",
                element: RegisterPage,
            },
            {
                path: "thong-tin-nguoi-dung",
                element: UserPage,
            }
        ],
    },
    {
        path: "admin",
        Element: Admin,
        nested: [
            {
                index: true,
                element: AdminPage,
            },
            {
                path: "danh-sach-nguoi-dung",
                element: UserList,
            },
            {
                path: "danh-sach-khoa-hoc",
                element: ClassList,
            },
            {
                path: "them-nguoi-dung",
                element: AddUserPage,
            },
            {
                path : "them-khoa-hoc",
                element : AddClassPage,
            },
            {
                path : "sua-nguoi-dung/:taiKhoan",
                element : FixUserPage,
            },
            {
                path : "sua-khoa-hoc/:maKhoaHoc",
                element : FixClassPage,
            },
        ],
    },
    // {
    //     path: "auth",
    //     Element: AuthPage,
    // },
];

export const generateRoutes = () => {
    return routes.map((route) => {
        if (route.nested) {
            return (
                <Route key={route.path} path={route.path} element={<route.Element />}>
                    {route.nested.map((item) => (
                        item.index ? (
                            <Route key="index" index element={<item.element />} />
                        ) : (
                            <Route key={item.path} path={item.path} element={<item.element />} />
                        )
                    ))}
                </Route>
            )
        }
        else {
            return (<Route key={route.path} path={route.path} element={<route.Element />} />);
        }
    });
};