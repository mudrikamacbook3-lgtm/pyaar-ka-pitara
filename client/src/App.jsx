import React, { useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Gift, Heart, Menu, MessageCircle, Sparkles, X, Instagram, ChevronDown } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const WA = import.meta.env.VITE_WHATSAPP_NUMBER || "919876543210";
const categories = ["All", "Wedding Hampers", "Trousseau", "Baby Shower", "Birthday", "Custom Gifts"];
const fallbackProducts = [
  { _id:"wedding", name:"The Wedding Edit", category:"Wedding Hampers", description:"A thoughtful celebration hamper with keepsakes, treats and personalised details.", priceFrom:2499, featured:true, image:"https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1000&q=85" },
  { _id:"trousseau", name:"The Bridal Trousseau", category:"Trousseau", description:"Beautifully curated trousseau boxes and packing for the bride's special moments.", priceFrom:3999, featured:true, image:"https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1000&q=85" },
  { _id:"baby", name:"Little One Celebration", category:"Baby Shower", description:"Soft colours, sweet surprises and thoughtful gifts for a growing family.", priceFrom:1799, featured:true, image:"https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=85" },
  { _id:"birthday", name:"First Birthday Magic", category:"Birthday", description:"Personalised birthday hampers and memorable return-gift ideas.", priceFrom:1499, featured:true, image:"https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85" },
  { _id:"custom", name:"Made Just for You", category:"Custom Gifts", description:"Tell us your occasion, colours and budget. We will create something personal.", priceFrom:null, featured:true, image:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1000&q=85" }
];

function App() {
  const [products, setProducts] = useState(fallbackProducts);
  const [active, setActive] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [form, setForm] = useState({ name:"", phone:"", email:"", occasion:"Wedding", date:"", budget:"", message:"" });

  useEffect(() => { fetch(`${API}/products`).then(r => r.ok ? r.json() : Promise.reject()).then(data => { if (data.length) setProducts(data); }).catch(() => {}); }, []);
  const visible = useMemo(() => active === "All" ? products : products.filter(p => p.category === active), [active, products]);
  const openWhatsApp = (text = "Hello! I would love to enquire about a customised gift hamper.") => window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setSending(true); setNotice("");
    try {
      const response = await fetch(`${API}/inquiries`, { method:"POST", headers:{ "Content-Type":"application/json" }, body:JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Could not send enquiry.");
      setNotice("Thank you! Your enquiry has been received. We'll be in touch soon.");
      setForm({ name:"", phone:"", email:"", occasion:"Wedding", date:"", budget:"", message:"" });
    } catch {
      const msg = `Hello! I'd like to enquire about a ${form.occasion} hamper. My name is ${form.name}, phone: ${form.phone}. ${form.message}`;
      openWhatsApp(msg); setNotice("Your WhatsApp message is ready. Please send it to complete your enquiry.");
    } finally { setSending(false); }
  }

  return <div>
    <div className="topline">THOUGHTFUL DETAILS. BEAUTIFULLY WRAPPED. MADE WITH LOVE.</div>
    <header className="header wrap">
      <a className="brand" href="#"><span className="brand-mark"><Gift size={21}/></span><span><b>Pyaar Ka Pitara</b><small>KHUSHIYON KA PITARA</small></span></a>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      <nav className={menuOpen ? "nav open" : "nav"}>
        <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a><a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a><a href="#process" onClick={() => setMenuOpen(false)}>How it works</a><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        <button className="nav-cta" onClick={() => setModalOpen(true)}>Create a hamper <ArrowUpRight size={15}/></button>
      </nav>
    </header>

    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={14}/> THE ART OF GIFTING</div>
          <h1>Some moments<br/>deserve <em>more</em><br/>than a gift.</h1>
          <p>Beautifully curated hampers for life's most meaningful celebrations. Thoughtful, personal and wrapped with love.</p>
          <div className="hero-actions"><a className="button dark" href="#collections">Explore collections <ArrowRight size={16}/></a><button className="text-button" onClick={() => setModalOpen(true)}>Let's create yours <ArrowUpRight size={16}/></button></div>
          <div className="hero-note"><Heart size={15}/> Made thoughtfully, just for your occasion</div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1607344645866-009c320c5ab8?auto=format&fit=crop&w=1400&q=90" alt="Elegant gift hamper wrapped with care"/>
          <div className="image-stamp"><span>THE</span><b>JOY OF<br/>GIVING</b><span>EST. WITH LOVE</span></div>
        </div>
        <div className="hero-vertical">CELEBRATE BEAUTIFULLY — EVERY LITTLE DETAIL MATTERS</div>
      </section>

      <section className="intro wrap"><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h2>Not just a hamper.<br/><em>A feeling, thoughtfully packed.</em></h2><p>From the first ribbon to the final little note, we bring your gifting ideas to life with personal touches and a whole lot of heart.</p></section>

      <section id="collections" className="collections wrap">
        <div className="section-head"><div><span className="eyebrow">CURATED FOR YOUR MOMENTS</span><h2>Find your <em>occasion.</em></h2></div><p>Every celebration has its own story.<br/>Let's make yours unforgettable.</p></div>
        <div className="filters">{categories.map(c => <button key={c} className={active===c ? "filter active" : "filter"} onClick={() => setActive(c)}>{c}</button>)}</div>
        <div className="product-grid">{visible.map((p, i) => <article className="product-card" key={p._id}><div className="product-photo"><img src={p.image || fallbackProducts[i % fallbackProducts.length].image} alt={p.name}/><span className="product-number">0{i+1}</span><button className="quick-enquire" onClick={() => openWhatsApp(`Hello! I am interested in ${p.name}. Please share details.`)}>Enquire <ArrowUpRight size={14}/></button></div><div className="product-meta"><span>{p.category}</span>{p.priceFrom ? <span>FROM ₹{Number(p.priceFrom).toLocaleString("en-IN")}</span> : <span>MADE TO ORDER</span>}</div><h3>{p.name}</h3><p>{p.description}</p></article>)}</div>
        <div className="center-action"><button className="button outline" onClick={() => setModalOpen(true)}>Have something in mind? <ArrowUpRight size={16}/></button></div>
      </section>

      <section id="story" className="story">
        <div className="story-image"><img src="https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=1200&q=85" alt="Thoughtfully wrapped gifts"/></div>
        <div className="story-copy"><span className="eyebrow">A NOTE FROM OUR WORKSHOP</span><h2>Made by hand.<br/><em>Given from the heart.</em></h2><p>We believe the best gifts feel like they were made for one person, one moment, one beautiful memory. Our little gifting studio brings together thoughtful details, lovely packaging and your personal ideas.</p><p>Tell us what you're celebrating. We'll take care of the thoughtful bits.</p><button className="text-button" onClick={() => setModalOpen(true)}>Get to know our work <ArrowUpRight size={16}/></button></div>
      </section>

      <section id="process" className="process wrap"><span className="eyebrow">SIMPLE, PERSONAL, LOVELY</span><h2>Your idea, our <em>little magic.</em></h2><div className="steps"><div><span>01</span><h3>Tell us the occasion</h3><p>Share the celebration, date, colour palette and the feeling you want your gift to have.</p></div><div><span>02</span><h3>Make it personal</h3><p>We'll discuss your hamper, thoughtful details, packaging and budget together.</p></div><div><span>03</span><h3>Ready to delight</h3><p>Your hamper is carefully put together, beautifully finished and ready for its big moment.</p></div></div></section>

      <section className="quote-band"><span>“</span><p>The loveliest gifts are the ones that make someone feel truly remembered.</p><small>GIFT A LITTLE HAPPINESS</small></section>

      <section id="contact" className="contact wrap"><div><span className="eyebrow">LET'S MAKE SOMETHING BEAUTIFUL</span><h2>Have a celebration<br/>coming <em>up?</em></h2><p>Tell us a little about it. We'll help you dream up a hamper that feels just right.</p><div className="contact-links"><button onClick={() => openWhatsApp() }><MessageCircle size={17}/> Chat on WhatsApp</button><a href="https://www.instagram.com/" target="_blank" rel="noreferrer"><Instagram size={17}/> Follow our work</a></div></div>
        <form className="enquiry-form" onSubmit={submit}><div className="form-title"><b>Start your enquiry</b><span>We'd love to hear from you.</span></div>
          <div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} required placeholder="Your name"/></label><label>Phone number<input name="phone" value={form.phone} onChange={update} required placeholder="+91"/></label></div>
          <label>Email address <span className="optional">(optional)</span><input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com"/></label>
          <div className="form-row"><label>Occasion<select name="occasion" value={form.occasion} onChange={update}>{["Wedding","Trousseau","Baby Shower","First Birthday","Birthday","Festive Gifting","Other"].map(x=><option key={x}>{x}</option>)}</select></label><label>Approx. budget<input name="budget" value={form.budget} onChange={update} placeholder="e.g. ₹3,000–₹5,000"/></label></div>
          <label>Tell us a little more<textarea name="message" value={form.message} onChange={update} rows="3" placeholder="Quantity, colours, ideas, delivery location..."/></label>
          <button className="button dark submit" disabled={sending}>{sending ? "Sending..." : "Send enquiry"} <ArrowRight size={16}/></button>{notice && <p className="notice" role="status">{notice}</p>}
        </form>
      </section>
    </main>
    <footer className="footer"><div className="wrap footer-inner"><a className="brand" href="#"><span className="brand-mark"><Gift size={21}/></span><span><b>Pyaar Ka Pitara</b><small>KHUSHIYON KA PITARA</small></span></a><span>Made with love, for moments that matter.</span><span>© {new Date().getFullYear()} Pyaar Ka Pitara</span></div></footer>

    {modalOpen && <div className="modal-backdrop" onClick={() => setModalOpen(false)}><div className="modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setModalOpen(false)}><X/></button><span className="eyebrow">YOUR CELEBRATION, YOUR WAY</span><h2>Let's create something <em>personal.</em></h2><p>Share your ideas in our enquiry form and we'll help you bring them to life.</p><button className="button dark" onClick={() => {setModalOpen(false); document.querySelector("#contact").scrollIntoView({behavior:"smooth"});}}>Start an enquiry <ArrowRight size={16}/></button></div></div>}
    <button className="floating-wa" onClick={() => openWhatsApp()} aria-label="Chat on WhatsApp"><MessageCircle size={22}/></button>
  </div>;
}
export default App;
