
import { useState, useEffect } from "react";
import axios from "axios";

function GetApi() {
  const [items, setItems] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    axios
      .get("https://api.restful-api.dev/objects")
      .then((res) => {
        setItems(res.data);
      })
      .catch((error) => {
        setMsg("Error fetching data");
        console.error(error);
      });
  }, []);

  return (
    <div>
      <h1>API Data</h1>
      {msg && <p>{msg}</p>}
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.name || "No name"}</li>
        ))}
      </ul>
    </div>
  );
}

export default GetApi;
