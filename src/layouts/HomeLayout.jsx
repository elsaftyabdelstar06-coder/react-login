import { Outlet } from "react-router-dom"
import Footer from "../components/Footer"
import HomeNavbar from "../components/HomeNavbar"

function HomeLayout() {
  return (
    <>
   <HomeNavbar />
   <Outlet />
   <Footer />
    </>
  );
}

export default HomeLayout