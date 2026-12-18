const URL_ITEMS = () => `${window.location.origin}/api/items`;

export async function getItems() {
  const res = await fetch(URL_ITEMS());
  if (!res.ok) {
    throw new Error('Failed to load items');
  }
  return res.json();
}

export async function addItem(item) {
  const res = await fetch(URL_ITEMS(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item)
  });
  if (!res.ok) {
    throw new Error('Failed to add item');
  }
  return res.json();
}