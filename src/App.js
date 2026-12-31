import React, { useState } from "react";
import "./style.css";

const instagram = "https://www.instagram.com/gudinos_wood_fire_pizza/";
const instagramDm = "https://ig.me/m/gudinos_wood_fire_pizza";
const toppings = ["Pepperoni", "Jalapeño", "Ham", "Mushroom", "Bacon", "Pineapple", "Sausage", "Salami"];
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
  const [cart, setCart] = useState([]);
  const [notice, setNotice] = useState("");
  const toggle = (topping) => setSelected((current) => current.includes(topping) ? current.filter((item) => item !== topping) : [...current, topping]);
  const addPizza = () => {
    setCart((current) => [...current, { id: `${Date.now()}-${Math.random()}`, name: "Cheese pizza", toppings: [...selected], quantity }]);
    setSelected([]);
    setQuantity(1);
    setNotice("Pizza added to your order.");
  };
  const total = cart.reduce((sum, pizza) => sum + priceFor(pizza) * pizza.quantity, 0);
  const orderText = cart.map((pizza, index) => `${index + 1}. ${pizza.quantity} × ${pizza.name}${pizza.toppings.length ? ` (add: ${pizza.toppings.join(", ")})` : " (no extra toppings)"} — $${priceFor(pizza) * pizza.quantity}`).join("\n");
  const sendOrder = async () => {
    if (!cart.length) return;
    const message = `Hi Gudino's! I'd like to place this order:\n\n${orderText}\n\nEstimated menu total: $${total}. Please confirm availability and final details.`;
    try {
      await navigator.clipboard.writeText(message);
      setNotice("Order copied. Instagram DM is opening—paste the order into Gudino’s chat and tap Send to place it.");
    } catch {
      setNotice(`Instagram DM is opening. Copy and send this order: ${message}`);
    }
    window.open(instagramDm, "_blank", "noopener,noreferrer");
  };

  return <section id="checkout" style={{ padding: "88px 24px", background: "var(--cream)" }}>
    <div style={{ maxWidth: 920, margin: "auto" }}>
      <p className="section-kicker" style={{ textAlign: "center" }}>BUILD YOUR ORDER</p>
      <h2 style={{ font: "600 clamp(38px, 5vw, 58px)/1.1 var(--serif)", margin: "12px 0", textAlign: "center" }}>Checkout</h2>
      <p style={{ maxWidth: 560, margin: "0 auto 30px", color: "var(--muted)", fontSize: 14, lineHeight: 1.8, textAlign: "center" }}>Choose a pizza, customize it with toppings, and send your request on Instagram. No payment is taken here; Gudino’s will confirm availability and details.</p>
      <div className="menu-card" style={{ maxWidth: "none" }}>
        <div className="menu-card-top"><span>CHOOSE YOUR PIZZA</span><span className="menu-flame" aria-hidden="true">✳</span></div>
        <div className="menu-main"><div><h3>Cheese pizza</h3><p>Classic, melty, and fresh from the oven.</p></div><strong>$15</strong></div>
        <p className="topping-label">ADD TOPPINGS <span>+ $2 each</span></p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: 10 }}>
          {toppings.map((topping) => <label key={topping} style={{ display: "flex", alignItems: "center", gap: 9, padding: "11px 12px", border: "1px solid #d8cabb", borderRadius: 3, cursor: "pointer", fontSize: 13 }}><input type="checkbox" checked={selected.includes(topping)} onChange={() => toggle(topping)} style={{ accentColor: "var(--orange)", width: 16, height: 16 }} />{topping}</label>)}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 14, marginTop: 24 }}>
          <label style={{ fontSize: 13, fontWeight: 600 }}>Quantity <select aria-label="Pizza quantity" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} style={{ marginLeft: 10, padding: "8px 10px", border: "1px solid #d8cabb", background: "white" }}>{Array.from({ length: 10 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
          <strong style={{ color: "var(--orange)", font: "600 20px var(--serif)" }}>This pizza: ${(15 + selected.length * 2) * quantity}</strong>
          <button className="button" type="button" onClick={addPizza}>Add to order</button>
        </div>
        <p style={{ color: "var(--muted)", fontSize: 12, lineHeight: 1.7, margin: "24px 0 0" }}><strong>Specialty pizzas:</strong> Gudino’s specialty options and prices haven’t been added yet. Only the currently listed cheese pizza is available in this order builder.</p>
      </div>
      <div style={{ maxWidth: 760, margin: "26px auto 0", padding: "24px", border: "1px solid #e2d8ca", background: "#fff" }}>
        <h3 style={{ font: "600 25px var(--serif)", margin: "0 0 14px" }}>Your order</h3>
        {!cart.length ? <p style={{ color: "var(--muted)", fontSize: 13 }}>Your order is empty. Add a pizza above to get started.</p> : <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>{cart.map((pizza) => <li key={pizza.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, borderTop: "1px solid #eee5da", padding: "13px 0", fontSize: 13 }}><span>{pizza.quantity} × {pizza.name}{pizza.toppings.length ? ` — ${pizza.toppings.join(", ")}` : " — no extra toppings"}</span><span style={{ whiteSpace: "nowrap" }}>${priceFor(pizza) * pizza.quantity} <button type="button" aria-label={`Remove ${pizza.name} from order`} onClick={() => setCart((current) => current.filter((item) => item.id !== pizza.id))} style={{ border: 0, background: "transparent", color: "var(--orange)", cursor: "pointer", marginLeft: 8 }}>Remove</button></span></li>)}</ul>}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, borderTop: "1px solid #d8cabb", paddingTop: 16, marginTop: 8 }}><strong>Estimated total</strong><strong style={{ color: "var(--orange)", font: "600 24px var(--serif)" }}>${total}</strong></div>
        <button className="button" type="button" disabled={!cart.length} onClick={sendOrder} style={{ marginTop: 18, opacity: cart.length ? 1 : .55, cursor: cart.length ? "pointer" : "not-allowed" }}>Continue to Gudino’s Instagram DM ↗</button>
        {notice && <p role="status" style={{ color: "var(--muted)", fontSize: 12, whiteSpace: "pre-wrap" }}>{notice}</p>}
        <p style={{ color: "var(--muted)", fontSize: 11, lineHeight: 1.6, marginBottom: 0 }}>Instagram requires you to send the message yourself. Menu estimate only; no payment is collected. Orders are requests until availability and final details are confirmed.</p>
      </div>
    </div>
  </section>;
}

export default function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Gudino's Wood Fired Pizza home"><span className="brand-mark" aria-hidden="true">G</span><span>GUDINO’S <small>WOOD FIRED PIZZA</small></span></a>
        <nav aria-label="Main navigation">
          <a href="#story">Our story</a><a href="#menu">Menu</a><a href="#checkout">Checkout</a><a href="#gallery">Gallery</a><a href="#events">Catering</a>
          <InstagramLink className="nav-cta">Message us <span aria-hidden="true">↗</span></InstagramLink>
        </nav>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-image" role="img" aria-label="Wood-fired pizza with fresh toppings" /><div className="hero-shade" />
          <div className="hero-copy"><p className="eyebrow">SAN JOSE · BAY AREA</p><h1>Good pizza.<br /><em>Real fire.</em><br />Good people.</h1><p className="hero-intro">Handcrafted, wood-fired pizza made for neighborhood gatherings, celebrations, and the moments worth sharing.</p><div className="hero-actions"><InstagramLink>Ask about catering <span aria-hidden="true">↗</span></InstagramLink><a className="text-link" href="#menu">Explore the menu <span aria-hidden="true">↓</span></a></div></div>
          <div className="hero-stamp" aria-label="Made with fire and care"><span>MADE WITH</span><strong>♥</strong><span>FIRE & CARE</span></div>
        </section>
        <section className="intro section-wrap" id="story"><div className="section-kicker">A LITTLE ABOUT US <span>✳</span></div><div className="intro-copy"><h2>From our oven<br />to your gathering.</h2><div><p>Gudino’s is a San Jose mobile pizza business bringing handcrafted pies and the warmth of a traditional wood-fired oven to local events and celebrations.</p><p>Planning a get-together? Send us a message on Instagram and tell us a little about your event.</p><InstagramLink className="inline-link">Let’s talk about your event <span aria-hidden="true">↗</span></InstagramLink></div></div></section>
        <section className="menu-section" id="menu"><div className="menu-heading"><p className="eyebrow">SIMPLE, FRESH, MADE TO SHARE</p><h2>The menu</h2><p>Start with cheese, then make it yours.</p></div><div className="menu-card"><div className="menu-card-top"><span>GUDINO’S</span><span className="menu-flame" aria-hidden="true">✳</span></div><div className="menu-main"><div><h3>Cheese pizza</h3><p>Classic, melty, and fresh from the oven.</p></div><strong>$15</strong></div><div className="menu-rule" /><p className="topping-label">ADD YOUR FAVORITES <span>+ $2 each</span></p><ul className="topping-list">{toppings.map((topping) => <li key={topping}>{topping}</li>)}</ul><p className="menu-note">Additional charge may apply for credit card payments.</p><div style={{ textAlign: "center", marginTop: 24 }}><a className="button" href="#checkout">Customize and checkout ↓</a></div></div></section>
        <Checkout />
        <section className="gallery section-wrap" id="gallery"><div className="gallery-heading"><div><p className="section-kicker">FRESH FROM THE OVEN</p><h2>A few good slices.</h2></div><InstagramLink className="inline-link">More on Instagram <span aria-hidden="true">↗</span></InstagramLink></div><div className="photo-grid">{photos.map((photo, index) => <figure className={`photo photo-${index + 1}`} key={photo.src}><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption>WOOD-FIRED · MADE TO SHARE</figcaption></figure>)}</div></section>
        <section className="catering" id="events"><div className="catering-art" role="img" aria-label="Pizza baked in a wood-fired oven" /><div className="catering-copy"><p className="eyebrow">BRING THE OVEN TO YOUR EVENT</p><h2>Your people.<br /><em>Our pizza.</em></h2><p>From community get-togethers to private celebrations, Gudino’s brings a little fire and a lot of flavor to the Bay Area.</p><InstagramLink>Ask about catering <span aria-hidden="true">↗</span></InstagramLink><p className="small-note">Share your date, guest count, and location in your message.</p></div></section>
        <section className="final-cta"><p className="section-kicker">LET’S MAKE IT A GOOD ONE</p><h2>Have an event<br />in mind?</h2><p>Send us a message on Instagram to ask about catering and availability.</p><InstagramLink>Message Gudino’s</InstagramLink></section>
      </main>
      <footer className="footer"><a className="footer-brand" href="#home">GUDINO’S <span>WOOD FIRED PIZZA</span></a><p>Handcrafted with fire in San Jose, California.</p><InstagramLink className="footer-link">Instagram ↗</InstagramLink><small>© {new Date().getFullYear()} Gudino’s Wood Fired Pizza</small></footer>
    </div>
  );
}
