import { Outlet } from "react-router-dom"
import BookNavbar from "../components/BookNavbar"
import Footer from "../components/Footer"

function BookLayout() {
  return (
    <>
    <BookNavbar />
    <Outlet />
    <Footer />
    </>
  )
}

export default BookLayout