export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transactions">
      <h3>History</h3>
      <ul>
        {transactions.length === 0 && <p>No transactions yet.</p>}
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? "minus" : "plus"}>
            {t.text}
            <span>
              ₹{t.amount.toFixed(2)}
            </span>
            <button onClick={() => onDelete(t.id)} className="delete-btn">
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
