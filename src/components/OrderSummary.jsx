import { formatUsd } from '../money.js'

export default function OrderSummary({ lines, subtotalCents, onEdit }) {
  return (
    <section className="checkout-summary" aria-labelledby="checkout-summary-title">
      <div className="checkout-summary-heading">
        <h2 id="checkout-summary-title">{onEdit ? 'Order summary' : 'Demo order summary'}</h2>
        {onEdit && (
          <button type="button" aria-haspopup="dialog" aria-controls="shopping-bag" onClick={(event) => onEdit(event.currentTarget)}>
            Edit Bag
          </button>
        )}
      </div>
      <ul className="checkout-lines">
        {lines.map(({ product, quantity, unitCents, totalCents }) => (
          <li key={product.id}>
            <img src={product.image} alt="" width="61" height="64" />
            <div>
              <h3>{product.name}</h3>
              <p>Qty {quantity} · {formatUsd(unitCents)} each</p>
            </div>
            <span className="checkout-line-total">{formatUsd(totalCents)}</span>
          </li>
        ))}
      </ul>
      <dl className="checkout-totals">
        <div><dt>Subtotal</dt><dd>{formatUsd(subtotalCents)}</dd></div>
        <div className="checkout-total"><dt>Demo order total</dt><dd>{formatUsd(subtotalCents)}</dd></div>
      </dl>
    </section>
  )
}
