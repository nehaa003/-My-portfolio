import React from "react";
import "./Nav.css";
import { Link } from "react-scroll";

function Nav() {
  let menu=React.useRef()
  console.log(menu)
  let mobile=React.useRef()
  console.log(mobile)
  return (
    <nav>
      <h1>PORTFOLIO</h1>
       <ul className='desktopmenu'>
        <Link to="Home" activeClass='active' spy={true} smooth={true} duration={500}>
          <li>Home</li>
        </Link>

        <Link to="About" activeClass='active'spy={true} smooth={true} duration={500}>
          <li>About</li>
        </Link>

        <Link to="Project" activeClass='active' spy={true} smooth={true} duration={500}>
          <li>Project</li>
        </Link>

        <Link to="Contact" activeClass='active' spy={true} smooth={true} duration={500}>
          <li>Contact</li>
        </Link>
      </ul>
      <div className="hamburger" ref={menu} onClick={()=>{
          mobile.current.classList.toggle("activemobile") 
          menu.current.classList.toggle("activeham") 
      }
      }> 
        <div className="ham"></div>
        <div className="ham"></div>
        <div className="ham"></div>
      </div>

       <ul className='mobilemenu' ref={mobile}>
        <Link to="Home" activeClass='active' spy={true} smooth={true} duration={500}>
          <li>Home</li>
        </Link>

        <Link to="About" activeClass='active'spy={true} smooth={true} duration={500}>
          <li>About</li>
        </Link>

        <Link to="Project" activeClass='active' spy={true} smooth={true} duration={500}>
          <li>Project</li>
        </Link>

        <Link to="Contact" activeClass='active' spy={true} smooth={true} duration={500}>
          <li>Contact</li>
        </Link>
      </ul>
    </nav>
  );
}

export default Nav;