import { BrowserRouter, Routes, Route } from "react-router";
import { Login } from "@/pages/Login/login";
import { Header } from "@/components/Header/header";
import { Footer } from "@/components/Footer/footer";
import { RegisterAccount } from "@/pages/RegisterAccount/register-account";
import { PrivateRoute } from "./private-route";
import { Home } from "@/pages/Home/home";
import { MovieDetails } from "@/pages/MovieDetails/movie-details";

export function Router() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/criar-conta" element={<RegisterAccount />} />
          <Route element={<PrivateRoute />}>
            <Route path="/home" element={<Home />} />
            <Route path="/detalhe-filme/:id" element={<MovieDetails />} />
          </Route>
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
