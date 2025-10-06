import { Outlet } from "react-router-dom";
import Header from "./_Components/Header";
import Footer from "./_Components/Footer";
export default function Home() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer/>
    </div>
  )
  
}