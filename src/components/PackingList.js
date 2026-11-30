import React ,{useState}from "react";
import Item from "./Item";

function PackingList({ items, handleDeleteItem, handleToggleItem }) {
 
  const [search, setSearch] = useState("");

  const shownItems = items.filter((item) =>
    item.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="list">
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {shownItems.map((item) => (
          <Item
            key={item.id}
            item={item}
            handleDeleteItem={handleDeleteItem}
            handleToggleItem={handleToggleItem}
          />
        ))}
      </ul>
    </div>
  );
}


export default PackingList