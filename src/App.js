import React, { useState } from "react";
import "./style.css";

const instagram = "https://www.instagram.com/gudinos_wood_fire_pizza/";
const instagramDm = "https://ig.me/m/gudinos_wood_fire_pizza";
const logoUrl = "https://files.catbox.moe/lgqw95.jpg";
const toppings = ["Pepperoni", "Salami", "Bacon", "Sausage", "Chicken", "Ham", "Mushrooms", "Bell pepper", "Spinach", "Black olives", "Pineapple", "Jalapeño", "Ricotta cheese"];
const sauces = ["Red sauce", "White sauce", "Pesto sauce", "BBQ sauce"];
const menuGroups = [
  { title: "Classic pizza", items: [
    { name: "Doña Margherita", price: 17, description: "Tomato sauce, basil, fresh mozzarella." },
    { name: "Pepperoni", price: 16, description: "Tomato sauce, Parmesan cheese, mozzarella & pepperoni." },
    { name: "Classic Cheese", price: 15, description: "Tomato sauce, Parmesan cheese & mozzarella." },
  ] },
  { title: "Most wanted", items: [
    { name: "BBQ Chicken +", price: 20, description: "BBQ sauce, mozzarella, chicken, pineapple, bacon & jalapeño." },
    { name: "Meat Lover", price: 22, description: "Tomato sauce, mozzarella, salami, pepperoni, ham, bacon & sausage." },
    { name: "Hawaiian +", price: 20, description: "Tomato sauce, mozzarella, ham, pineapple, bacon & jalapeño." },
  ] },
  { title: "Signature", items: [
    { name: "Doña Ricotta", price: 23, description: "White sauce, fresh mozzarella, mushrooms, spinach, sausage & ricotta cheese." },
    { name: "Don Alfredo", price: 20, description: "White sauce, fresh mozzarella, mushrooms & chicken." },
    { name: "#12", price: 20, description: "Tomato sauce, mozzarella, pepperoni, jalapeño, sausage & hot-honey drizzle." },
  ] },
];
const photos = [
  { src: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=85&w=1200&auto=format&fit=crop", alt: "Freshly baked wood-fired pizza topped with basil" },
  { src: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=85&w=1200&auto=format&fit=crop", alt: "A whole pizza ready to share" },
  { src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=85&w=1200&auto=format&fit=crop", alt: "Handcrafted pizza with fresh toppings" },
];
const priceFor = (pizza) => 15 + pizza.toppings.length * 2;

function InstagramLink({ children, className = "button" }) {
  return <a className={className} href={instagram} target="_blank" rel="noreferrer">{children}</a>;
}

function Checkout() {
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState([]);
  const [sauce, setSauce] = useState("Red sauce");
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState("");
  const toggle = (topping) => setSelected((current) => current.includes(topping) ? current.filter((item) => item !== topping) : [...current, topping]);
  const addPizza = () => {
    setCart((current) => [...current, { id: `${Date.now()}-${Math.random()}`, name: "Build-your-own cheese pizza", toppings: [...selected], sauce, quantity }]);
    setSelected([]); setQuantity(1); setNotice("Pizza added to your order.");
  };
  const total = cart.reduce((sum, pizza) => sum + priceFor(pizza) * pizza.quantity, 0);
  const orderText = cart.map((pizza, index) => `${index + 1}. ${pizza.quantity} × ${pizza.name} (${pizza.sauce}${pizza.toppings.length ? `; add: ${pizza.toppings.join(", ")}` : "; no extra toppings"}) — $${priceFor(pizza) * pizza.quantity}`).join("\n");
  const sendOrder = async () => {
    if (!cart.length) return;
    const message = `Hi Gudino's! I'd like to request this order:\n\n${orderText}\n\nEstimated menu total: $${total}. Please confirm availability and final details.`;
    try { await navigator.clipboard.writeText(message); setNotice("Order copied. Instagram DM is opening—paste the order into Gudino’s chat and tap Send."); }
    catch { setNotice(`Instagram DM is opening. Copy and send this order: ${message}`); }
    window.open(instagramDm, "_blank", "noopener,noreferrer");
  };
  return <section id="checkout" style={{ padding: "88px 24px", background: "var(--cream)" }}>
    <div style={{ maxWidth: 920, margin: "auto" }}>
      <p className="section-kicker" style={{ textAlign: "center" }}>BUILD YOUR ORDER</p>
      <h2 style={{ font: "600 clamp(38px, 5vw, 58px)/1.1 var(--serif)", margin: "12px 0", textAlign: "center" }}>Build your own</h2>
      <p style={{ maxWidth: 560, margin: "0 auto 30px", color: "var(--muted)", fontSize: 14, lineHeight: 1.8, textAlign: "center" }}>Start with a $15 cheese pizza, choose a sauce, then add toppings for $2 each. No payment is taken here; Gudino’s will confirm your request.</p>
      <div className="menu-card" style={{ maxWidth: "none" }}>
        <div className="menu-card-top"><span>CHEESE PIZZA · $15</span><span className="menu-flame" aria-hidden="true">✳</span></div>
        <label style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 24, fontSize: 13, fontWeight: 600 }}>Choose sauce <select value={sauce} onChange={(event) => setSauce(event.target.value)} style={{ padding: "8px 10px", border: "1px solid #d8cabb", background: "white" }}>{sauces.map((item) => <option key={item}>{item}</option>)}</select></label>
        <p className="topping-label">ADD TOPPINGS <span>+ $2 each</span></p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 10 }}>
          {toppings.map((topping) => <label key={topping} style={{ display: "flex", alignItems: "center", gap: 9, padding: "11px 12px", border: "1px solid #d8cabb", borderRadius: 3, cursor: "pointer", fontSize: 13 }}><input type="checkbox" checked={selected.includes(topping)} onChange={() => toggle(topping)} style={{ accentColor: "var(--orange)", width: 16, height: 16 }} />{topping}</label>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginTop: 24 }}>
          <label style={{ fontSize: 13, fontWeight: 600 }}>Quantity <select aria-label="Pizza quantity" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} style={{ marginLeft: 10, padding: "8px 10px", border: "1px solid #d8cabb", background: "white" }}>{Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
          <strong style={{ color: "var(--orange)", font: "600 20px var(--serif)" }}>This pizza: ${(15 + selected.length * 2) * quantity}</strong>
          <button className="button" type="button" onClick={addPizza}>Add to order</button>
        </div>
        <p style={{ color: "var(--muted)", fontSize: 12, lineHeight: 1.7, margin: "24px 0 0" }}><strong>Specialty pizzas and wings:</strong> Browse the full menu above, then message Gudino’s to request those items.</p>
      </div>
      <div style={{ maxWidth: 760, margin: "26px auto 0", padding: 24, border: "1px solid #e2d8ca", background: "#fff" }}>
        <h3 style={{ font: "600 25px var(--serif)", margin: "0 0 14px" }}>Your order</h3>
        {!cart.length ? <p style={{ color: "var(--muted)", fontSize: 13 }}>Your order is empty. Add a pizza above to get started.</p> : <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>{cart.map((pizza) => <li key={pizza.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, borderTop: "1px solid #eee5da", padding: "13px 0", fontSize: 13 }}><span>{pizza.quantity} × {pizza.name} — {pizza.sauce}{pizza.toppings.length ? `, ${pizza.toppings.join(", ")}` : " — no extra toppings"}</span><span style={{ whiteSpace: "nowrap" }}>${priceFor(pizza) * pizza.quantity} <button type="button" aria-label={`Remove ${pizza.name} from order`} onClick={() => setCart((current) => current.filter((item) => item.id !== pizza.id))} style={{ border: 0, background: "transparent", color: "var(--orange)", cursor: "pointer", marginLeft: 8 }}>Remove</button></span></li>)}</ul>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, borderTop: "1px solid #d8cabb", paddingTop: 16, marginTop: 8 }}><strong>Estimated total</strong><strong style={{ color: "var(--orange)", font: "600 24px var(--serif)" }}>${total}</strong></div>
        <button className="button" type="button" disabled={!cart.length} onClick={sendOrder} style={{ marginTop: 18, opacity: cart.length ? 1 : .55, cursor: cart.length ? "pointer" : "not-allowed" }}>Continue to Gudino’s Instagram DM ↗</button>
        {notice && <p role="status" style={{ color: "var(--muted)", fontSize: 12, whiteSpace: "pre-wrap" }}>{notice}</p>}
        <p style={{ color: "var(--muted)", fontSize: 11, lineHeight: 1.6, marginBottom: 0 }}>Instagram requires you to send the message yourself. Menu estimate only; no payment is collected. Orders are requests until availability and final details are confirmed.</p>
      </div>
    </div>
  </section>;
}

function MenuItem({ item }) {
  return <article style={{ borderTop: "1px solid #ded1c2", padding: "14px 0" }}><div style={{ display: "flex", justifyContent: "space-between", gap: 14, alignItems: "baseline" }}><h4 style={{ margin: 0, fontSize: 15, textTransform: "uppercase" }}>{item.name}</h4><strong style={{ whiteSpace: "nowrap" }}>${item.price.toFixed(2)}</strong></div><p style={{ color: "#51473e", fontSize: 13, lineHeight: 1.6, margin: "6px 0 0" }}>{item.description}</p></article>;
}

function MenuPanel({ title, children, style = {} }) {
  return <section style={{ background: "#f7f1e7", color: "var(--ink)", border: "1px solid #e5d7c4", borderTop: "4px solid #bd332b", padding: "24px 26px", borderRadius: 4, ...style }}><h3 style={{ font: "700 21px var(--serif)", textTransform: "uppercase", color: "#a72c25", margin: "0 0 14px" }}>{title}</h3>{children}</section>;
}

export default function App() {
  return <div className="site-shell">
    <header className="topbar"><a className="brand" href="#home" aria-label="Gudino's Wood Fired Pizza home"><span className="brand-mark" aria-hidden="true">G</span><span>GUDINO’S <small>WOOD FIRED PIZZA</small></span></a><nav aria-label="Main navigation"><a href="#story">Our story</a><a href="#menu">Menu</a><a href="#checkout">Build your own</a><a href="#gallery">Gallery</a><a href="#events">Catering</a><InstagramLink className="nav-cta">Message us <span aria-hidden="true">↗</span></InstagramLink></nav></header>
    <main>
      <section className="hero" id="home"><div className="hero-image" role="img" aria-label="Gudinos Wood Fire Pizza Catering Co logo over a flaming wood-fired oven" style={{ backgroundImage: `url(${logoUrl})` }} /><div className="hero-shade" /><div className="hero-copy"><p className="eyebrow">SAN JOSE · BAY AREA</p><h1>Good pizza.<br /><em>Real fire.</em><br />Good people.</h1><p className="hero-intro">Handcrafted, wood-fired pizza made for neighborhood gatherings, celebrations, and the moments worth sharing.</p><div className="hero-actions"><InstagramLink>Ask about catering <span aria-hidden="true">↗</span></InstagramLink><a className="text-link" href="#menu">Explore the menu <span aria-hidden="true">↓</span></a></div></div><div className="hero-stamp" aria-label="Made with fire and care"><span>MADE WITH</span><strong>♥</strong><span>FIRE & CARE</span></div></section>
      <section className="intro section-wrap" id="story"><div className="section-kicker">A LITTLE ABOUT US <span>✳</span></div><div className="intro-copy"><h2>From our oven<br />to your gathering.</h2><div><p>Gudino’s is a San Jose mobile pizza business bringing handcrafted pies and the warmth of a traditional wood-fired oven to local events and celebrations.</p><p>Planning a get-together? Send us a message on Instagram and tell us a little about your event.</p><InstagramLink className="inline-link">Let’s talk about your event <span aria-hidden="true">↗</span></InstagramLink></div></div></section>
      <section className="menu-section" id="menu"><div className="menu-heading"><p className="eyebrow">SIMPLE, FRESH, MADE TO SHARE</p><h2>The kitchen menu</h2><p>Wood-fired favorites, made for sharing.</p></div>
        <div style={{ maxWidth: 1120, margin: "auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,340px),1fr))", gap: 18 }}>
          {menuGroups.map((group) => <MenuPanel key={group.title} title={group.title}>{group.items.map((item) => <MenuItem key={item.name} item={item} />)}</MenuPanel>)}
          <MenuPanel title="Build your own"><div style={{ display: "flex", justifyContent: "space-between", gap: 14 }}><strong>Cheese pizza</strong><strong>$15.00</strong></div><p style={{ fontSize: 13, lineHeight: 1.7, color: "#51473e" }}>Choose sauce · $2 per topping</p><p style={{ fontSize: 13, lineHeight: 1.8, color: "#51473e" }}><strong style={{ color: "#a72c25" }}>SAUCES</strong><br />{sauces.join(" · ")}<br /><strong style={{ color: "#a72c25" }}>TOPPINGS</strong><br />{toppings.join(" · ")}</p><a className="inline-link" href="#checkout">Build an order request ↓</a></MenuPanel>
          <MenuPanel title="Babes favorite"><p style={{ fontSize: 13, lineHeight: 1.7, color: "#51473e" }}>Pesto sauce, Parmesan cheese, mozzarella & chicken.</p><p style={{ fontSize: 11, color: "var(--muted)" }}>Price not shown on supplied menu — message to confirm.</p></MenuPanel>
          <MenuPanel title="Traditional wings"><p style={{ fontSize: 14, lineHeight: 1.9, color: "#51473e" }}>8 pieces <strong style={{ float: "right" }}>$15.00</strong><br />16 pieces <strong style={{ float: "right" }}>$28.00</strong><br />24 pieces <strong style={{ float: "right" }}>$40.00</strong></p><p style={{ fontSize: 13, lineHeight: 1.7, color: "#51473e" }}><strong style={{ color: "#a72c25" }}>FLAVORS</strong><br />Buffalo · Mango Habanero · BBQ</p></MenuPanel>
        </div><p style={{ textAlign: "center", color: "#f2c289", font: "600 20px var(--serif)", margin: "38px auto 0" }}>WE CATER TOO! · <a href="tel:+14089104535" style={{ color: "white", textDecoration: "none" }}>(408) 910-4535</a></p>
      </section>
      <Checkout />
      <section className="gallery section-wrap" id="gallery"><div className="gallery-heading"><div><p className="section-kicker">FRESH FROM THE OVEN</p><h2>A few good slices.</h2></div><InstagramLink className="inline-link">More on Instagram <span aria-hidden="true">↗</span></InstagramLink></div><div className="photo-grid">{photos.map((photo, index) => <figure className={`photo photo-${index + 1}`} key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption>WOOD-FIRED · MADE TO SHARE</figcaption></figure>)}</div></section>
      <section className="catering" id="events"><div className="catering-art" role="img" aria-label="Pizza baked in a wood-fired oven" /><div className="catering-copy"><p className="eyebrow">BRING THE OVEN TO YOUR EVENT</p><h2>Your people.<br /><em>Our pizza.</em></h2><p>From community get-togethers to private celebrations, Gudino’s brings a little fire and a lot of flavor to the Bay Area.</p><InstagramLink>Ask about catering <span aria-hidden="true">↗</span></InstagramLink><p className="small-note">Call (408) 910-4535 or share your date, guest count, and location in your message.</p></div></section>
      <section className="final-cta"><p className="section-kicker">LET’S MAKE IT A GOOD ONE</p><h2>Have an event<br />in mind?</h2><p>Send us a message on Instagram to ask about catering and availability.</p><InstagramLink>Message Gudino’s</InstagramLink></section>
    </main><footer className="footer"><a className="footer-brand" href="#home">GUDINO’S <span>WOOD FIRED PIZZA</span></a><p>Handcrafted with fire in San Jose, California.</p><a className="footer-link" href="tel:+14089104535">(408) 910-4535</a><InstagramLink className="footer-link">Instagram ↗</InstagramLink><small>© {new Date().getFullYear()} Gudino’s Wood Fired Pizza</small></footer>
  </div>;
}
