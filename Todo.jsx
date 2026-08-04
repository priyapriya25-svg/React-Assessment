import { useState } from "react";
function List(){
    const [items, setItems] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const addItem = () => {
        if (inputValue.trim()) {
            setItems([...items, inputValue]);
            setInputValue("");
        }
    };

    return(
        <>
         
        <h1>todo application</h1>
        <input
            type="text"
            placeholder="Add a new task"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={addItem}>Add</button>
        <button onClick={() => setItems([])}>Delete</button>
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        </>
    )
}
export default List;