import Greeting from "../../Components/Greeting";
import { useState } from "react";
import Cards from "../../Components/Cards";
import axois from "axios";


const  Contact = () => {
    const [data, setData] = useState(null)
    const baseUrl = "https://dattebayo-api.onrender.com"

    const fetchData = async () => {
      try{
          const apiResdata = await axois.get(`${baseUrl}/characters`)
          console.log("Fetched data:", apiResdata)
          setData(apiResdata.data.items)
          console.log("Data state updated:", data)
      }
       catch(error){
        console.error("Error fecthing data:", error)
       }
    }

    useEffect(() => {
        fetchData();
    }, []);
      return (
        <>
        <h1>Contact Page</h1>
        {/* <Greeting pageTitle="Contact" name={name} cemail="Company" bio="Bio"/> */}
     </>
      )
}

export default Contact




















      //  const [cemail, setCemail] = useState("author@example.com");
      //       const [bio, setBio] = useState("Try ");

         {/* <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
         <input type="text" value={cemail} onChange={(e) => setCemail(e.target.value)} />
         <input type="text" value={bio} onChange={(e) => setBio(e.target.value)} />
         <h1>{name}</h1>
         <h1>{cemail}</h1>
         <h1>{bio}</h1> */}