
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import About from "./Pages/About"
import Services from "./Pages/services"
import Blog from "./Pages/Blog"
function App () {
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />}/>
            <Route path="/about" element={<About />}/>
            <Route path="/Services" element={<Services />} />
            <Route path="/Blog" element={<Blog />} />
        </Routes>
        </BrowserRouter>
    )
}

export default App