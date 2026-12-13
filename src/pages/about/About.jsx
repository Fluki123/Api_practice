import Greeting from "../../Components/Greeting";
import { useState } from "react";

function About() {
      const [name, setName] = useState("Hi am Raymark");
      return (
        <>
        <h1>About Page</h1>
        {/* <Greeting pageTitle="About" name={name} aboutme="Education EVSU age 21"/> */}
      
     </>
      )
}

export default About