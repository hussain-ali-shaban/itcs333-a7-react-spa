import React from 'react';

// Shows the details of the selected item.
export default function ItemDetail({ item, onClose }) {
  return (
    <div>
      <h2>Details</h2>
      <p>Price: ${item.price}</p>
      <button type="button" onClick={onClose}>Close</button>
    </div>
  );
}