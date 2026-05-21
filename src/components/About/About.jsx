import React from 'react'
import "./About.css"
import Card from '../Card/Card'
import mern from "../../assets/mern.png"
import java from "../../assets/java.png"
import dsa from "../../assets/dsa.png"

function About() {
  return (
    <div id="about">
      <div className="leftabout">
        <div className="circle-line">
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
          <div className="line"></div>
          <div className="circle"></div>
        </div>
        <div className="aboutdetails">
          <div className="personalinfo">
            <h1>Personal Info</h1>
            <ul>
              <li>
                <span>NAME</span> : NEHA SINGH
              </li>
              <li>
                <span>EMAIL</span> : 5xxneha@gmail.com
              </li>
              <li>
                <span>PHONE</span> : 1234567890
              </li>
              <li>
                <span>AGE</span> : 21 YEARS
              </li>
              <li>
                <span>LANGUAGE KNOWN</span> : ENGLISH, HINDI
              </li>
            </ul>
          </div>
          <div className="Education">
            <h1>Education</h1>
            <ul>
              <li>
                <span>DEGREE</span> : B-TECH(CSE)
              </li>
              <li>
                <span>UNIVERSITY</span> : RKDF UNIVERSITY
              </li>
              <li>
                <span>CGPA</span> : 8.76
              </li>
              <li>
                <span>GRADE</span> : A+
              </li>
              
            </ul>
          </div>
          <div className="Skills">
            <h1>Skills</h1>
            <ul>
              <li>
                <span>PROGRAMMING LANGUAGES</span> : C, C++, JAVA, PYTHON , JAVASCRIPT, CSS, REACT JS
              </li>
              <li>
                <span>dsa</span> : strivers sheet
              </li>
              
              
              
            </ul>
          </div>
          

        </div>

      </div>
      <div className="rightabout">
      <Card  title="MERN STACK WEB DEVELOPER" image={mern}/>
       <Card title="JAVA" image={java}/>
        <Card title="DSA" image={dsa}/>

      </div>

    </div>
  )
}

export default About