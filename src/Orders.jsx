import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PackageCheck } from 'lucide-react';
import { formatCurrency } from './utils/format';

function Orders() {
  const orders = useSelector((state) => state.orders);

  if (orders.length === 0) {
    return (
      <main className="page-shell">
        <section className="empty-state">
          <PackageCheck size={42} />
          <h1>No orders yet</h1>
          <p>Completed demo orders will appear here and stay saved on this device.</p>
          <Link className="btn btn--primary" to="/veg">Shop now</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <div className="section-heading">
        <p className="eyebrow">Order history</p>
        <h1>Your orders</h1>
      </div>

      <section className="orders-list">
        {orders.map((order) => (
          <article key={order.orderId} className="order-card">
            <div className="order-card__header">
              <div>
                <p className="eyebrow">{order.paymentMethod.toUpperCase()} payment</p>
                <h2>{order.orderId}</h2>
                <p>{order.date}</p>
              </div>
              <strong>{formatCurrency(order.totals.total)}</strong>
            </div>
            <ul>
              {order.items.map((item) => (
                <li key={item.id}>
                  <span>{item.name} x {item.quantity}</span>
                  <strong>{formatCurrency(item.price * item.quantity)}</strong>
                </li>
              ))}
            </ul>
            <p className="order-card__email">Receipt email: {order.email}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Orders;
