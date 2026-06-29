import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomeLayout from "./layouts/HomeLayout";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import ForgetPassword from "./pages/ForgetPassword.jsx";
import AddCode from "./pages/AddCode.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";
import BookLayout from "./layouts/BookLayout.jsx";
import Books from "./pages/Books.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route path="Home" element={<Home />} />
        </Route>

<Route path="/" element={<BookLayout />}>
<Route path="Books" element={<Books />} />
<Route path="/product/:id" element={<ProductDetail />}/>
</Route>




        <Route path="/" element={<MainLayout />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="ForgetPassword" element={<ForgetPassword />} />
          <Route path="AddCode" element={<AddCode/>} />
          <Route path="ResetPassword" element={<ResetPassword />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
