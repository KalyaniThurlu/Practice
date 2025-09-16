
import axios from "axios";
import { useState } from "react";

const PostApi = () => {
  const [name, setName] = useState("");
  const [id, setId] = useState("");
  const [price, setPrice] = useState("");
  const [year, setYear] = useState("");
  const [cpu, setCpu] = useState("");
  const [hardDisk, setHardDisk] = useState("");
  const [msg, setMsg] = useState("");

  const postData = () => {
    const dataUpdated = {
      name: name,
      data: {
        year: Number(year),
        price: Number(price),
        "CPU model":  "Intel Core i9",
        "Hard disk size":  "1 TB",
      },
    };
    axios
      .post(`https://api.restful-api.dev/objects${id}`, dataUpdated)
      .then((res) => {
        console.log(res.data);
        setMsg("Data posted");
      })
      .catch((error) => {
        console.error(error);
      });
  };

  return (
    <div>
      <h2>This Is Post Api</h2>
      <p>{msg}</p>
     Id: <input
        type="text"
    
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <br />
      Name:{" "}
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      Year:{" "}
      <input
        type="text"
        value={year}
        onChange={(e) => setYear(e.target.value)}
      />
      <br />
      Price:{" "}
      <input
        type="text"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <br />
      CPU:{" "}
      <input
        type="text"
        value={cpu}
        onChange={(e) => setCpu(e.target.value)}
      />
      <br />
      Hard Disk:{" "}
      <input
        type="text"
        value={hardDisk}
        onChange={(e) => setHardDisk(e.target.value)}
      />
      <br />
      <button onClick={postData}>Post Data</button>
    </div>
  );
};

export default PostApi;
