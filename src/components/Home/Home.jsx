import React from 'react'
import "./Home.css"
import man from "../../assets/man.png"
import {TypeAnimation} from "react-type-animation";

function Home() {
  return (
    <div id="Home">
   <div className='lefthome'>
    <div className="homedetails">
       <div className="line1">I'M</div>
       <div className="line2">NEHA SINGH</div>
       <div className="line3">
        <TypeAnimation
        sequence={["A FULL-STACK WEB DEVELOPER","A UI/UX DESIGNER","A SOFTWARE ENGINEER","A FREELANCER","A PROBLEM SOLVER"]}
          speed={180}
          eraseSpeed={1000}
          eraseDelay={500}
          typingDelay={50}
          cursor='|'
        />
       </div>
       <button>HIRE ME</button>
    </div>

   </div>
   <div className='righthome'>
      <img src={ man } alt="" />
   </div>
    </div>
  )
}

export default Home