
import axios from "axios";
import { useEffect, useState } from "react";
import "./covid19.css"
const Covid19 = () => {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios
      .get("https://disease.sh/v3/covid-19/countries")
      .then((res) => {
        console.log(res.data);
        setItems(res.data);
        setMsg("Data fetched successfully");
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  return (
    <div >
      <h2 className="heading">COVID-19 Data by Country</h2>
      <p>{msg}</p>

      <ul>
        {items.map((country) => (
          <li
            key={country.country}



          >
            <h3 >{country.country}</h3>
            <p
            >Confirmed: {country.cases}</p>
            <p >Deceased: {country.deaths}</p>
            <p >Recovered: {country.recovered}</p>
            <p >Updated :{country.updated}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Covid19;
