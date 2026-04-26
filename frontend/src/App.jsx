import { useEffect, useState } from "react";
import API from "./api";
import ItemForm from "./components/ItemForm";
import ItemList from "./components/ItemList";

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);

  const fetchItems = async () => {
    try {
      const res = await API.get("/");
      setItems(res.data);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (itemData) => {
    try {
      await API.post("/", itemData);
      fetchItems();
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  const updateItem = async (id, itemData) => {
    try {
      await API.put(`/${id}`, itemData);
      setEditingItem(null);
      fetchItems();
    } catch (error) {
      console.error("Error updating item:", error);
    }
  };

  const deleteItem = async (id) => {
    try {
      await API.delete(`/${id}`);
      fetchItems();
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
  };

  return (
    <div className="container">
      <h1>Item Manager</h1>
      <ItemForm
        addItem={addItem}
        updateItem={updateItem}
        editingItem={editingItem}
      />
      <ItemList items={items} onEdit={handleEdit} onDelete={deleteItem} />
    </div>
  );
}

export default App;