import { useEffect, useState } from 'react';
import { getItems, addItem } from './api';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import ItemForm from './components/ItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let ignore = false;
    getItems()
      .then((data) => {
        if (!ignore) { setItems(data); setLoading(false); }
      })
      .catch((err) => {
        if (!ignore) { setError(err.message); setLoading(false); }
      });
    return () => { ignore = true; };
  }, []);

  async function handleAdd(name) {
    const saved = await addItem({ name, price: 0 });
    setItems((current) => [...current, saved]);
  }

  return (
    <div>
      <h1>Items</h1>
      {loading && <p role="status">Loading...</p>}
      {error && <p>{`Error: ${error}`}</p>}
      {!loading && !error && (
        <>
          <ItemList items={items} onSelect={setSelected} />
          <ItemDetail item={selected} onClose={() => setSelected(null)} />
          <ItemForm onAdd={handleAdd} />
        </>
      )}
    </div>
  );
}