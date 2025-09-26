
import axios from "axios";
import { useEffect, useState } from "react";

const GetApi = () => {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios
      .get("https://api.restful-api.dev/objects")
      .then((res) => {
        console.log(res.data);
        setItems(res.data);
        setMsg("Data get");
      })
      .catch((error) => {
        console.log(error);
        
      });
  }, []); 

  return (
    <div>
      <h2>This is get API</h2>
      <h1>{msg}</h1>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <h3>{item.name}</h3>
            <p>ID: {item.id}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GetApi;
