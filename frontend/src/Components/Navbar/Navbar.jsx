import React, { use } from "react";
import {Link as ScrollLink} from "react-scroll";
import {Link as RouterLink,useLocation,useNavigate} from "react-router-dom";
import "./Navbar.css";

export default function Navbar(){
    const location = useLocation();
    const navigate=useNavigate();

    const handleScroll=(id)=>{
        if(location.pathname!=="/")
        {
            navigate("/");//Move to the home page first
            setTimeout(()=>{
                const element=document.getElementById(id);
                if(element)
                {
                    element.scrollIntoView({behavior:"smooth"});
                }
            },100);
        }
    };

    return(
        <nav>
            <ul>
                <li><ScrollLink to="home" smooth={true} duration={300} onClick={()=>handleScroll("home")}>Home</ScrollLink></li>
                <li><ScrollLink to="about" smooth={true} duration={300} onClick={()=>handleScroll("about")}>About</ScrollLink></li>
                <li><ScrollLink to="services" smooth={true} duration={300} onClick={()=>handleScroll("services")}>Services</ScrollLink></li>
                <li><ScrollLink to="gallery" smooth={true} duration={300} onClick={()=>handleScroll("gallery")}>Gallery</ScrollLink></li>
                <li><ScrollLink to="contact" smooth={true} duration={300} onClick={()=>handleScroll("contact")}>Contact</ScrollLink></li>
                <li><RouterLink to="/login">Login</RouterLink></li>
                

            </ul>
        </nav>
    );

}