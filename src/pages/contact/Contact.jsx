import Cards from "../../Components/Cards";
import { useState, useEffect } from "react";
import axios from "axios";

const Contact = () => {
    const [data, setData] = useState(null)
    const baseUrl = "https://api.tenrai.org/v1"

    const fetchData = async () => {
      try{
          const apiResdata = await axios.get(`${baseUrl}/anime/1`)
          setData(apiResdata.data.data)
      }
      catch(error){
        console.error("Error fetching data:", error)
      }
    }

    useEffect(() => {
        fetchData();
    }, []);

    return (
      <>
        <h1>Cowboy Bebop</h1>
        <Cards animeData={data}/>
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