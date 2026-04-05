import { BrowserRouter, Routes, Route } from "react-router-dom"
import Layout from "./layouts/Layout"
import IndexPage from "./pages/IndexPage"
import Projects from "./pages/Projects/Projects"
import AboutMe from "./pages/AboutMe/AboutMe"
import Contact from "./pages/Contact/Contact"
import ProjectPage from "./pages/ProjectPage/ProjectPage"

export default function AppRouter() {
  return (
    <BrowserRouter>
        <Routes>
            <Route element={<Layout />}>
                <Route path="/" element={<IndexPage />} index/>
                <Route path="/projects" element={<Projects />} />
                <Route path="/project" element={<ProjectPage />} />
                <Route path="/about-me" element={<AboutMe />} />
                <Route path="/contact" element={<Contact />} />
            </Route>
        </Routes>
    </BrowserRouter>
  )
}
