import React from 'react'
import contact from "../../assets/contact.png"
import "./contact.css"

function Contact() {
  return (
    <div id="con">
   <div className="leftcontact">
   <img src={contact} alt="" />
   </div>
   <div className="rightcontact">
    <form action="https://formspree.io/f/xbdbgvel" method="POST">
        <input name="username" type="text" placeholder='Name'/>
        <input name="email" type="email" 
        placeholder='Email'/>
        <textarea name="message" 
        id="textarea" placeholder='Message'></textarea>
        <button  id="button" type='submit'>SEND</button>

    </form>
   </div>

    </div>
  )
}

export default Contact