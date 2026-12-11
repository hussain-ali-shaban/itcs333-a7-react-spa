import React, { useState, useEffect } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  // Load the items once when the app starts.
  useEffect(() => {
    async function loadItems() {
      try {
        const res = await fetch('/api/items');
        if (!res.ok) {
          throw new Error('Request failed');
        }
        setItems(await res.json());
      } catch (e) {
        setError('Error: failed to load items.');
      } finally {
        setLoading(false);
      }
    }
    loadItems();
  }, []);

  // Send the new item to the API, then add it to the list on screen.
  async function addItem(name) {
    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    if (!res.ok) {
      throw new Error('Request failed');
    }
    const created = await res.json();
    setItems((current) => [...current, created]);
  }

  return (
    <div>
      <h1>Items</h1>

      {loading && <p role="status">Loading...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && (
        <ItemList items={items} onSelect={setSelected} />
      )}

      {selected && (
        <ItemDetail item={selected} onClose={() => setSelected(null)} />
      )}

      <AddItemForm onAdd={addItem} />
    </div>
  );
}
