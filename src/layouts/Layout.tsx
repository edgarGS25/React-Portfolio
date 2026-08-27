import { Outlet } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Modal from "../components/Modal/Modal";

export default function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-6 pt-[150px] animate-[aparecer_2s_ease-out]">
        <Outlet />
      </main>
      <Modal />
      <Footer />
    </>
  )
}
