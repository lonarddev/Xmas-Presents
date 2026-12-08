import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

//elementos a expandir para todas as rotas
export default function FrontOffice() {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
}
