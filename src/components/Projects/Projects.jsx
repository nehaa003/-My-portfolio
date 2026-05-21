// import React from "react";
// import "./Projects.css";
// import Card from "../Card/Card";

// import ise from "../../assets/ise.png";
// import va from "../../assets/va.png";

// function Projects() {
//   return (
//     <div id="projects">
//       <h1 id="para">PROJECTS</h1>

//       <div className="slider">
//         <Card title="ECOMMERCE WEBSITE" image={ise} />
//         <Card title="AI-CHATBOT FOR COLLEGE" image={va} />
//       </div>
//     </div>
//   );
// }

// export default Projects;


import React from "react";
import "./Projects.css";
import Card from "../Card/Card";

function Projects() {
  return (
    <div id="projects">
      <h1 id="para">PROJECTS</h1>

      <div className="slider">
        <Card title="ECOMMERCE WEBSITE"  />
        <Card title="AI-CHATBOT FOR COLLEGE" />
      </div>
    </div>
  );
}

export default Projects;