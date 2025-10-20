import { BrowserRouter, Routes, Route } from "react-router";
import { Login } from "@/pages/Login/login";
import { Header } from "@/components/Header/header";
import { Footer } from "@/components/Footer/footer";
import { RegisterAccount } from "@/pages/RegisterAccount/register-account";

export function Router() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Header />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/criar-conta" element={<RegisterAccount />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
