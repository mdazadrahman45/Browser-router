import { BrowserRouter ,Routes ,Route } from "react-router-dom"
import Layout from "./layout"
import Home from "./pages/home"
import About from "./pages/about"
import Contact from "./pages/contact"
import NotFound from "./pages/NotFound"
import HelpUs from "./pages/HelpUs"
import Explore from "./pages/Explore"

const App = ()=>{
 return(
<>

<BrowserRouter>
<Routes>
    <Route path="/" element={<Layout/>}>
    <Route index element={<Home/>} />
    <Route path="home" element={<Home/>} />
    <Route path="about" element={<About/>} />
    <Route path="contact" element={<Contact/>} />
    <Route path="HelpUs" element={<HelpUs/>} />
    <Route path="Explore" element={<Explore/>} />

    <Route path="*" element={<NotFound/>} /> 
    
    
    </Route>
</Routes>



</BrowserRouter>
</>
)}
export default App