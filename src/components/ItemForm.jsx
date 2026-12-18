import { useState } from 'react';

export default function ItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === '') {
      setMessage('Name is required.');
      return;
    }
    setMessage('');
    setSaving(true);
    try {
      await onAdd(name.trim());
      setName('');
    } catch (err) {
      setMessage('Could not add the item. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="item-name">Name</label>
      <input id="item-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit" disabled={saving}>Add item</button>
      {message && <p role="alert">{message}</p>}
    </form>
  );
}