import Cards from "../../Components/Cards";
import { useState, useEffect } from "react";
import axios from "axios";

function Naruto() {
    const [data, setData] = useState(null)
    const baseUrl = "https://dattebayo-api.onrender.com"

    const fetchData = async () => {
      try{
          const apiResdata = await axios.get(`${baseUrl}/characters`)
          setData(apiResdata.data.characters)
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
        <h1>Naruto</h1>
        <Cards narutoData={data}/>
      </>
    )
}

export default Naruto