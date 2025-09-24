const { useState, useMemo } = React;

function formatCurrency(value){
  return value.toLocaleString('en-US',{style:'currency',currency:'USD'});
}

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Italy Pizza', subtitle: 'Extra cheese and topping', price: 681, image: 'src/assets/products/italy.jpg' },
  { id: 2, name: 'Combo Plate', subtitle: 'Extra cheese and topping', price: 681, image: 'src/assets/products/churras.jpg' },
  { id: 3, name: 'Spanish Rice', subtitle: 'Extra garlic', price: 681, image: 'src/assets/products/macarão.jpg' }
];

function QuantityInput({ value, onChange }){
  const decrease = () => onChange(Math.max(1, value - 1));
  const increase = () => onChange(value + 1);
  const handle = (e) => {
    const n = Number(e.target.value || 0);
    onChange(Math.max(1, isNaN(n) ? 1 : n));
  };
  return (
    <div className="qty">
      <button onClick={decrease}><img alt="-" src="src/assets/icons/minus.svg" /></button>
      <input value={value} onChange={handle} />
      <button onClick={increase}><img alt="+" src="src/assets/icons/plus.svg" /></button>
    </div>
  );
}

function CartItem({ item, onQty, onRemove }){
  return (
    <div className="cart-item">
      <img className="thumb" src={item.image} alt={item.name} />
      <div>
        <div className="item-title">{item.name}</div>
        <div className="muted">{item.subtitle}</div>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:16}}>
        <QuantityInput value={item.quantity} onChange={(q)=>onQty(item.id,q)} />
        <div className="price">{formatCurrency(item.price * item.quantity)}</div>
      </div>
      <button className="icon-btn" title="Remover" onClick={()=>onRemove(item.id)}>
        <img alt="trash" src="src/assets/icons/trash.svg" />
      </button>
    </div>
  );
}

function PaymentSidebar({ subtotal, shipping=4, onCheckout, disabled }){
  const total = subtotal + shipping;
  return (
    <aside className="sidebar">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{fontWeight:700,fontSize:18}}>Card Details</div>
        <div style={{width:34,height:34,borderRadius:999,overflow:'hidden'}}>
          <img alt="user" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" style={{width:'100%',height:'100%',objectFit:'cover'}} />
        </div>
      </div>
      <div className="muted" style={{color:'rgba(255,255,255,.9)',marginTop:8}}>Card type</div>
      <div className="card-types">
        <img src="src/assets/cards/mastercard.svg" alt="Mastercard" />
        <img src="src/assets/cards/visa.svg" alt="Visa" />
        <img src="src/assets/cards/rupay.svg" alt="RuPay" />
        <div className="card-chip" style={{background:'rgba(255,255,255,.15)',color:'#fff'}}>See all</div>
      </div>
      <div className="field">
        <label>Name on card</label>
        <input placeholder="Name" />
      </div>
      <div className="field">
        <label>Card Number</label>
        <input placeholder="1111 2222 3333 4444" />
      </div>
      <div className="field field-row">
        <div className="field">
          <label>Expiration date</label>
          <input placeholder="mm/yy" />
        </div>
        <div className="field">
          <label>CVV</label>
          <input placeholder="123" />
        </div>
      </div>
      <div className="summary">
        <div className="summary-row"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
        <div className="summary-row"><span>Shipping</span><span>{formatCurrency(shipping)}</span></div>
        <div className="summary-row" style={{fontWeight:700}}><span>Total (Tax incl.)</span><span>{formatCurrency(total)}</span></div>
      </div>
      <button className="checkout" onClick={onCheckout} disabled={disabled}>
        {formatCurrency(total)} — Checkout →
      </button>
    </aside>
  );
}

function App(){
  const [items, setItems] = useState(
    INITIAL_PRODUCTS.map(p=>({ ...p, quantity: 1 }))
  );

  const subtotal = useMemo(()=>
    items.reduce((acc, it)=> acc + it.price * it.quantity, 0)
  ,[items]);

  const setQuantity = (id, q) => {
    setItems(prev => prev.map(it => it.id === id ? { ...it, quantity: q } : it));
  };

  const removeItem = (id) => setItems(prev => prev.filter(it => it.id !== id));

  const addProduct = (product) => {
    setItems(prev => {
      const existing = prev.find(p=>p.id===product.id);
      if(existing){
        return prev.map(p=> p.id===product.id ? { ...p, quantity: p.quantity + 1 } : p);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleCheckout = () => alert('Pedido confirmado!');

  return (
    <div className="container">
      <div className="page-title"><img alt="back" src="src/assets/icons/arrow-left.svg" /> Shopping Continue</div>

      <div className="section-title">Shopping cart</div>
      <div className="muted">You have {items.length} item(s) in your cart</div>

      <div className="layout" style={{marginTop:16}}>
        <section className="cart">
          {items.map(item => (
            <CartItem key={item.id} item={item} onQty={setQuantity} onRemove={removeItem} />
          ))}
        </section>

        <PaymentSidebar subtotal={subtotal} onCheckout={handleCheckout} disabled={items.length===0} />
      </div>

      <div style={{marginTop:24,display:'flex',gap:12}}>
        <button className="icon-btn" onClick={()=>addProduct(INITIAL_PRODUCTS[0])}>Adicionar Pizza</button>
        <button className="icon-btn" onClick={()=>addProduct(INITIAL_PRODUCTS[1])}>Adicionar Combo</button>
        <button className="icon-btn" onClick={()=>addProduct(INITIAL_PRODUCTS[2])}>Adicionar Rice</button>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);


