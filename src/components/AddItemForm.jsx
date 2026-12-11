import React, { useState } from 'react';

// Form to add a new item. The name must not be empty.
export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === '') {
      setMessage('Name is required.');
      return;
    }

    try {
      await onAdd(name.trim());
      setName('');
      setMessage('');
    } catch (e) {
      setMessage('Could not save the item.');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>New item</h2>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Add</button>
      {message && <p>{message}</p>}
    </form>
  );
}