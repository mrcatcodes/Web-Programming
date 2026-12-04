import { Link, Route, Routes } from 'react-router-dom';
import logo from '../assets/logo.png';
import Home from './home';
import AboutUs from './about';
import ContactUs from './contact';
import NotFound from './notfound';

function Launcher() 
{
    console.log("launcher render")
    return (<>
                <img src={logo} alt="" />
                <hr></hr>
                <Link to={"home"}>Home</Link> { " |  "}
                <Link to={"contact"}>Contact</Link> { " |  "}
                <Link to={"about"}>About Us</Link> { " |  "}
                <hr></hr>
                <Routes>
                    <Route path='/' element={<Home/>}/>
                    <Route path='/home' element={<Home/>}/>
                    <Route path='/contact' element={<ContactUs/>}/>
                    <Route path='/about' element={<AboutUs/>}/>
                    <Route path='*' element={<NotFound/>}/>
                </Routes>
            </>);
}

export default Launcher;