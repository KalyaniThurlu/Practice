import { useState } from "react";



const ShoppingCard = () => {
    const [categories,setCatagories]=useState([]);
    
  return (
    <div>
      <nav
        style={{
          width: "100%",
          height: "50px",
          backgroundColor: "pink",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 20px",
        }}
      >
        <span style={{ fontWeight: "bold" }}>My App</span>

      
      
        <i
          className="bi bi-cart"
          style={{ fontSize: "24px", cursor: "pointer" }}
        ></i>
      </nav>

      <h2>This is Shopping Cart</h2>
      <div style={{display:"grid",gridTemplate:"colum"}}>
        <header>
            <select name="" id="">
                <option value="">mens clothes</option>
                 <option value="">womens clothes</option>
                  <option value="">electronic clothes</option>
            </select>
        </header>
        <main>fghjkl</main>
      </div>
    </div>
  );
};

export default ShoppingCard;
