import "./item-manager-app.css"

import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  // Additional state for the other inputs (Category and Price)
  const [categoryInput, setCategoryInput] = useState("");
  const [priceInput, setPriceInput] = useState("0");

  // Helper: Get Icon based on category
  const getCategoryIcon = (cat) => {
    // Using inline styles for icon width since CSS is restricted
    const iconStyle = { width: '24px', verticalAlign: 'middle' };
    
    switch (cat) {
      case "Stationary": return <img src={stationaryLogo} alt="Stationary" style={iconStyle} />;
      case "Kitchenware": return <img src={kitchenwareLogo} alt="Kitchenware" style={iconStyle} />;
      case "Appliance": return <img src={applianceLogo} alt="Appliance" style={iconStyle} />;
      default: return cat;
    }
  };

  // Helper: Auto-generate ID
  const getNextId = () => {
    if (items.length === 0) return 1;
    return Math.max(...items.map(i => i.id)) + 1;
  };

  // Handler: Add Item
  const handleAddItem = () => {
    // 1. Get values
    const currentName = itemName.current.value.trim(); 
    const currentCat = categoryInput;
    const currentPrice = priceInput;

    // 2. Validation
    
    // Check Empty Name
    if (!currentName) {
      setErrorMsg("Item name must not be empty");
      return;
    }

    // Check Duplicate Name (Case Insensitive)
    const isDuplicate = items.some(item => item.name.toLowerCase() === currentName.toLowerCase());
    if (isDuplicate) {
      setErrorMsg("Item must not be duplicated");
      return;
    }

    // Check Category Selection
    if (!currentCat) {
      setErrorMsg("Please select a category");
      return;
    }

    // Check Price (Empty or Negative)
    if (currentPrice === "" || parseFloat(currentPrice) < 0) {
      setErrorMsg("Price must not be less than 0");
      return;
    }

    // 3. Success: Create and Add Item
    const newItem = {
      id: getNextId(),
      name: currentName,
      category: currentCat,
      price: parseFloat(currentPrice).toFixed(2) // Format to 2 decimals
    };

    setItems([...items, newItem]);

    // 4. Reset Form and Error
    itemName.current.value = ""; // Clear the Ref input
    setCategoryInput("");        // Clear state input
    setPriceInput("0");           // Clear state input
    setErrorMsg("");
  };

  // Handler: Delete Item
  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Item Management
      </div>
      <div id="data-area" style={{width: "80%", marginRight: "auto"}}>
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>
          <tbody>
            {/* 1. Render Existing Items */}
            {items.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{getCategoryIcon(item.category)}</td>
                <td>{item.price}</td>
                <td>
                  <img 
                    src={deleteLogo} 
                    alt="Delete" 
                    style={{ cursor: 'pointer', width: '20px', verticalAlign: 'middle' }}
                    onClick={() => handleDelete(item.id)}
                  />
                </td>
              </tr>
            ))}

            {/* 2. Render Input Form (Must be the LAST row) */}
            <tr>
              <td></td>
              <td>
                <input 
                  type="text" 
                  ref={itemName} 
                  placeholder="" 
                />
              </td>
              <td>
                <select 
                  value={categoryInput} 
                  onChange={(e) => setCategoryInput(e.target.value)}
                >
                  <option value=""></option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input 
                  type="number" 
                  value={priceInput} 
                  onChange={(e) => setPriceInput(e.target.value)}
                />
              </td>
              <td>
                <button onClick={handleAddItem}>Add Item</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div id="error-message" style={{color: 'red', marginTop: '10px'}}>
         {errorMsg}
      </div>
    </>
  );
}

export default ItemManager;