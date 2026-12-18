export default function ItemDetail({ item, onClose }) {
  if (!item) {
    return null;
  }
  const price = Number(item.price).toFixed(2);
  return (
    <section>
      <h2>Item details</h2>
      <p>{`ID: ${item.id}`}</p>
      <p>{`Name: ${item.name}`}</p>
      <p>{`Price: $${price}`}</p>
      <button type="button" onClick={onClose}>Close</button>
    </section>
  );
}