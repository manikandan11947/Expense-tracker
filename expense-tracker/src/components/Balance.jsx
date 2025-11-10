export default function Balance({ transactions }) {
  const total = transactions
    .reduce((acc, item) => acc + item.amount, 0)
    .toFixed(2);

  return (
    <div className="balance">
      <h2>Your Balance</h2>
      <h3>₹{total}</h3>
    </div>
  );
}
