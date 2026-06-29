import { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { CreditCard, Minus, Plus, QrCode, ShoppingCart, Trash2 } from 'lucide-react';
import QRCode from 'react-qr-code';
import { toast, ToastContainer } from 'react-toastify';
import { ClearCart, DecCart, IncCart, OrderDetails, RemoveFromCart } from './store';
import { formatCurrency, isValidEmail } from './utils/format';

const coupons = {
  RAM10: 10,
  RAM20: 20,
  RAM30: 30,
};

function Cart() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart);
  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [customerEmail, setCustomerEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    const couponDiscount = coupon ? Math.round((subtotal * coupon.percent) / 100) : 0;
    const taxableAmount = Math.max(0, subtotal - couponDiscount);
    const tax = Math.round(taxableAmount * 0.05);
    const shipping = subtotal >= 499 || subtotal === 0 ? 0 : 29;
    const total = taxableAmount + tax + shipping;
    return { subtotal, couponDiscount, taxableAmount, tax, shipping, total };
  }, [cartItems, coupon]);

  const emailIsValid = isValidEmail(customerEmail);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      toast.info('Enter a coupon code first');
      return;
    }
    if (!coupons[code]) {
      setCoupon(null);
      toast.error('Invalid coupon code');
      return;
    }
    setCoupon({ code, percent: coupons[code] });
    setCouponInput('');
    toast.success(`${code} applied`);
  };

  const placeOrder = () => {
    setEmailTouched(true);
    if (!emailIsValid) {
      toast.error('Enter a valid email for your receipt');
      return;
    }

    const order = {
      orderId: `ORD-${Date.now()}`,
      date: new Date().toLocaleString('en-IN'),
      items: cartItems,
      paymentMethod,
      email: customerEmail.trim(),
      totals,
    };

    dispatch(OrderDetails(order));
    dispatch(ClearCart());
    toast.success('Order placed successfully');
    navigate('/orders');
  };

  if (cartItems.length === 0) {
    return (
      <main className="page-shell">
        <ToastContainer position="top-right" autoClose={1800} />
        <section className="empty-state">
          <span className="empty-state__icon">
            <ShoppingCart size={32} />
          </span>
          <h1>Your cart is empty</h1>
          <p>Add fresh products to build your order. Your cart will stay saved on this device.</p>
          <Link className="btn btn--primary" to="/veg">Start shopping</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell cart-page">
      <ToastContainer position="top-right" autoClose={1800} />
      <div className="section-heading">
        <p className="eyebrow">Checkout</p>
        <h1>Your shopping cart</h1>
      </div>

      <section className="cart-layout">
        <div className="cart-items-panel">
          {cartItems.map((item) => (
            <article key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} />
              <div>
                <p className="cart-item__unit">{item.unit}</p>
                <h3>{item.name}</h3>
                <p>{formatCurrency(item.price)} each</p>
              </div>
              <div className="quantity-control" aria-label={`${item.name} quantity`}>
                <button type="button" onClick={() => dispatch(DecCart(item))} aria-label={`Decrease ${item.name}`}>
                  <Minus size={16} />
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => dispatch(IncCart(item))} aria-label={`Increase ${item.name}`}>
                  <Plus size={16} />
                </button>
              </div>
              <strong>{formatCurrency(item.price * item.quantity)}</strong>
              <button className="icon-button" type="button" onClick={() => dispatch(RemoveFromCart(item))} aria-label={`Remove ${item.name}`}>
                <Trash2 size={18} />
              </button>
            </article>
          ))}
        </div>

        <aside className="summary-panel">
          <h2>Order summary</h2>
          <div className="coupon-row">
            <input
              value={couponInput}
              onChange={(event) => setCouponInput(event.target.value)}
              placeholder="RAM10, RAM20, RAM30"
              aria-label="Coupon code"
            />
            <button className="btn btn--secondary" type="button" onClick={applyCoupon}>Apply</button>
          </div>
          {coupon && <p className="success-text">{coupon.code} saves {formatCurrency(totals.couponDiscount)}</p>}

          <div className="summary-lines">
            <SummaryLine label="Subtotal" value={totals.subtotal} />
            <SummaryLine label="Coupon discount" value={-totals.couponDiscount} />
            <SummaryLine label="GST estimate" value={totals.tax} />
            <SummaryLine label="Shipping" value={totals.shipping} />
            <SummaryLine label="Total" value={totals.total} strong />
          </div>

          <div className="payment-toggle" role="group" aria-label="Payment method">
            <button
              className={paymentMethod === 'upi' ? 'is-active' : ''}
              type="button"
              onClick={() => setPaymentMethod('upi')}
            >
              <QrCode size={18} />
              UPI
            </button>
            <button
              className={paymentMethod === 'card' ? 'is-active' : ''}
              type="button"
              onClick={() => setPaymentMethod('card')}
            >
              <CreditCard size={18} />
              Card
            </button>
          </div>

          {paymentMethod === 'upi' ? (
            <div className="payment-card">
              <QRCode value={`upi://pay?pa=srirambadisa1938-2@oksbi&pn=RamStore&am=${totals.total}&cu=INR`} size={132} />
              <p>Scan to pay {formatCurrency(totals.total)}</p>
              <small>UPI ID: srirambadisa1938-2@oksbi</small>
            </div>
          ) : (
            <div className="payment-card payment-card--muted">
              <p>Card payment is simulated for this demo checkout.</p>
              <small>No card details are collected.</small>
            </div>
          )}

          <label className="form-field">
            Email for receipt
            <input
              type="email"
              value={customerEmail}
              onBlur={() => setEmailTouched(true)}
              onChange={(event) => setCustomerEmail(event.target.value)}
              placeholder="you@example.com"
            />
          </label>
          {emailTouched && !emailIsValid && <p className="error-text">Please enter a valid email address.</p>}

          <button className="btn btn--primary btn--full" type="button" onClick={placeOrder}>
            Complete purchase
          </button>
        </aside>
      </section>
    </main>
  );
}

function SummaryLine({ label, value, strong = false }) {
  return (
    <div className={strong ? 'summary-line summary-line--strong' : 'summary-line'}>
      <span>{label}</span>
      <strong>{formatCurrency(value)}</strong>
    </div>
  );
}

export default Cart;
