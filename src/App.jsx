import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate } from "react-router-dom";

const img = {
  city:
    "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1400&q=85",
  office:
    "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85",
  team:
    "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
  woman:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=85",
  restaurant:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=85",
  food:
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85",
  building:
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
  shops:
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85",
  cafe:
    "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85",
  hotel:
    "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=85",
  salon:
    "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85",
  fitness:
    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=85",
  healthcare:
    "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85",
  market:
    "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1200&q=85",
  fashion:
    "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=85",
  auto:
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
  homes:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
};

const listings = [
  { title: "Royal Taste Restaurant", category: "Restaurant", rating: "4.9", image: img.restaurant, location: "Downtown" },
  { title: "Urban Office Hub", category: "Coworking", rating: "4.8", image: img.office, location: "Central Business District" },
  { title: "Green Leaf Cafe", category: "Cafe", rating: "4.7", image: img.cafe, location: "West End" },
  { title: "Skyline Hotel", category: "Hotel", rating: "4.9", image: img.hotel, location: "Harbour View" },
  { title: "Glow Beauty Salon", category: "Beauty", rating: "4.6", image: img.salon, location: "City Centre" },
  { title: "Peak Fitness Club", category: "Fitness", rating: "4.8", image: img.fitness, location: "Northside" },
];

const categories = [
  ["Restaurants", "🍽", img.restaurant],
  ["Retail", "🛍", img.shops],
  ["Hotels", "🏨", img.hotel],
  ["Health", "⚕", img.healthcare],
  ["Beauty", "✂", img.salon],
  ["Fitness", "🏋", img.fitness],
  ["Professional", "💼", img.office],
  ["Real Estate", "🏢", img.building],
];

const heroReference = new URL(
  "./assets/hero-clean.png",
  import.meta.url,
).href;

const nigerianStates = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

const homeCategories = [
  ["Restaurants & Food", "restaurant"],
  ["Fashion & Beauty", "beauty"],
  ["Automobiles", "auto"],
  ["Real Estate", "estate"],
  ["Technology", "tech"],
  ["Events", "events"],
  ["Home Services", "home"],
  ["Photography", "camera"],
  ["More", "more"],
];

const homeListings = [
  { title: "Royal Taste Restaurant", category: "Restaurant", rating: "4.9", image: img.restaurant, location: "Lagos, Nigeria", reviews: "120" },
  { title: "Bella Styles Fashion", category: "Fashion", rating: "4.8", image: img.fashion, location: "Abuja, Nigeria", reviews: "86" },
  { title: "AutoCare Plus", category: "Automobile", rating: "4.7", image: img.auto, location: "Port Harcourt, Nigeria", reviews: "94" },
  { title: "Dream Homes NG", category: "Real Estate", rating: "4.9", image: img.homes, location: "Enugu, Nigeria", reviews: "68" },
];

function Logo() {
  return (
    <Link className="logo" to="/" aria-label="BizConnect home">
      <span className="logo-mark">B</span>
      <span>
        <b>Biz</b>Connect
        <small>Grow Together</small>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <Logo />
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
        ☰
      </button>
      <nav className={open ? "nav open" : "nav"}>
        <NavLink to="/" onClick={close}>Home</NavLink>
        <NavLink to="/explore" onClick={close}>Explore</NavLink>
        <NavLink to="/categories" onClick={close}>Categories</NavLink>
        <NavLink to="/about" onClick={close}>About</NavLink>
        <NavLink to="/contact" onClick={close}>Contact</NavLink>
        <NavLink to="/login" className="nav-login" onClick={close}>Log in</NavLink>
        <Link className="btn btn-small" to="/join" onClick={close}>Join Now</Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>Connecting local businesses with the people who need them.</p>
        </div>
        <div><h4>Explore</h4><Link to="/explore">Businesses</Link><Link to="/categories">Categories</Link><Link to="/restaurant/royal-taste">Featured listing</Link></div>
        <div><h4>Company</h4><Link to="/about">About us</Link><Link to="/contact">Contact</Link><Link to="/contact-compact">Quick contact</Link></div>
        <div><h4>Join</h4><Link to="/join">Add your business</Link><Link to="/login">Sign in</Link><a href="#newsletter">Newsletter</a></div>
      </div>
      <div className="footer-bottom">© 2026 BizConnect. All rights reserved.</div>
    </footer>
  );
}

function HomeLogo({ footer = false }) {
  return (
    <Link className={footer ? "home-logo home-logo-footer" : "home-logo"} to="/" aria-label="BizConnect home">
      <span className="home-logo-mark">B</span>
      <span className="home-logo-text"><b>Biz</b>Connect<small>Discover. Connect. Grow.</small></span>
    </Link>
  );
}

function HomeHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="home-header">
      <HomeLogo />
      <button className="home-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">☰</button>
      <nav className={open ? "home-nav open" : "home-nav"}>
        <NavLink to="/" className="home-nav-active" onClick={() => setOpen(false)}>Home</NavLink>
        <NavLink to="/explore" onClick={() => setOpen(false)}>Businesses <span>⌄</span></NavLink>
        <NavLink to="/categories" onClick={() => setOpen(false)}>Categories</NavLink>
        <NavLink to="/about" onClick={() => setOpen(false)}>About</NavLink>
        <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
      </nav>
      <div className="home-header-actions">
        <button className="home-search-icon" aria-label="Search">⌕</button>
        <Link to="/login">Login</Link>
        <Link className="home-register" to="/join">Register</Link>
      </div>
    </header>
  );
}

function HomeFooter() {
  return (
    <footer className="home-footer">
      <div className="home-footer-main">
        <div><HomeLogo footer /><p>Discover. Connect. Grow.</p></div>
        <div><h4>Quick Links</h4><Link to="/">Home</Link><Link to="/explore">Businesses</Link><Link to="/categories">Categories</Link></div>
        <div><h4>Support</h4><Link to="/contact">Help Center</Link><Link to="/contact">Contact Us</Link><Link to="/about">FAQs</Link></div>
        <div><h4>Follow Us</h4><div className="social-links"><a href="#facebook" aria-label="Facebook">f</a><a href="#x" aria-label="X">X</a><a href="#instagram" aria-label="Instagram">◎</a><a href="#youtube" aria-label="YouTube">▶</a><a href="#linkedin" aria-label="LinkedIn">in</a></div></div>
        <div className="newsletter"><h4>Subscribe to our newsletter</h4><form onSubmit={(e) => e.preventDefault()}><input type="email" placeholder="Enter your email address" /><button>Subscribe</button></form></div>
      </div>
      <div className="home-footer-bottom"><span>© 2025 BizConnect. All rights reserved.</span><div><a href="#privacy">Privacy Policy</a><a href="#terms">Terms of Service</a><a href="#cookies">Cookie Settings</a></div></div>
      <a className="back-top" href="#top" aria-label="Back to top">↑</a>
    </footer>
  );
}

function PageShell({ children, className = "" }) {
  return (
    <div className={`page ${className}`}>
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function SearchBar({ large = false }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const submit = (event) => {
    event.preventDefault();
    navigate(`/explore?q=${encodeURIComponent(query)}`);
  };
  return (
    <form className={large ? "search-bar large" : "search-bar"} onSubmit={submit}>
      <span>⌕</span>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="What are you looking for?" />
      <input placeholder="Location" aria-label="Location" />
      <button className="btn" type="submit">Search</button>
    </form>
  );
}

function HomeSearch() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const submit = (event) => {
    event.preventDefault();
    navigate(`/explore?q=${encodeURIComponent(query)}`);
  };
  return (
    <form className="home-search" onSubmit={submit}>
      <span className="home-search-symbol">⌕</span>
      <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search for businesses (e.g. restaurants, salons...)" />
      <select aria-label="State">
        <option>All States</option>
        {nigerianStates.map((state) => <option key={state}>{state}</option>)}
      </select>
      <button type="submit">Search</button>
    </form>
  );
}

function HomeCategoryIcon({ type }) {
  const paths = {
    restaurant: <><path d="M4 3v7m4-7v7M4 7h4m-2-4v18M15 3v18m0-18c3 0 5 3 5 6v4h-5" /></>,
    beauty: <><circle cx="6" cy="17" r="3" /><circle cx="18" cy="17" r="3" /><path d="M8.5 15.5 16.5 7.5M15.5 15.5 7.5 7.5M10 6l2 2 2-2" /></>,
    auto: <><path d="M4 14l2-6h12l2 6M3 14h18v5h-2v-2H5v2H3v-5Zm4-6 1-3h8l1 3" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
    estate: <><path d="M3 11 12 4l9 7v9H3v-9Zm6 9v-6h6v6" /></>,
    tech: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8M12 17v4" /></>,
    events: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4m10-4v4M3 10h18M7 14h3m4 0h3M7 18h3" /></>,
    home: <><path d="M3 11 12 4l9 7v9H3v-9Zm5 9v-6h8v6" /></>,
    camera: <><path d="M4 7h4l2-3h4l2 3h4v13H4V7Z" /><circle cx="12" cy="13" r="4" /></>,
    more: <><circle cx="5" cy="12" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="19" cy="12" r="1.5" /></>,
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[type]}</svg>;
}

function ListingCard({ item }) {
  return (
    <article className="listing-card">
      <div className="listing-image" style={{ backgroundImage: `url(${item.image})` }}>
        <span>Featured</span>
      </div>
      <div className="listing-body">
        <div className="listing-category">{item.category}</div>
        <h3>{item.title}</h3>
        <p>📍 {item.location}</p>
        <div className="listing-footer"><b>★ {item.rating}</b><Link to="/restaurant/royal-taste">View details →</Link></div>
      </div>
    </article>
  );
}

function Discover() {
  useEffect(() => {
    const elements = document.querySelectorAll(".home-animated");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("in-view"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page home-page" id="top">
      <HomeHeader />
      <main>
        <section
          className="home-hero home-hero-reference"
          style={{ "--hero-reference": `url("${heroReference}")` }}
          aria-label="Discover, connect and grow with BizConnect"
        />
        <section className="home-categories home-animated">
          <div className="home-section-title"><h2><i></i>Popular Categories</h2><Link to="/categories">View All Categories <span>→</span></Link></div>
          <div className="home-category-row">
            {homeCategories.map(([label, type]) => (
              <Link className="home-category" to="/categories" key={label}>
                <span><HomeCategoryIcon type={type} /></span>
                <b>{label}</b>
              </Link>
            ))}
          </div>
        </section>
        <section className="home-featured home-animated">
          <div className="home-section-title"><h2><i></i>Featured Businesses</h2><Link to="/explore">View All Businesses <span>→</span></Link></div>
          <div className="home-listings">
            {homeListings.map((item) => (
              <article className="home-listing" key={item.title}>
                <div className="home-listing-photo" style={{ backgroundImage: `url(${item.image})` }}><span>✓ Verified</span></div>
                <div className="home-listing-info">
                  <h3>{item.title}</h3>
                  <p>{item.category} · ★ {item.rating} ({item.reviews})</p>
                  <p>⌖ {item.location}</p>
                  <Link to="/restaurant/royal-taste">View Details <span>→</span></Link>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="home-register-band home-animated">
          <div className="home-register-icon">⌂</div>
          <div><h2>Are you a business owner?</h2><p>Get your business on BizConnect and reach more customers.</p></div>
          <Link to="/join">Register Your Business <span>→</span></Link>
        </section>
      </main>
      <HomeFooter />
    </div>
  );
}

function Explore() {
  return (
    <PageShell>
      <section className="page-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,82,43,.92),rgba(0,82,43,.4)),url(${img.city})` }}>
        <div><span className="eyebrow">Find local services</span><h1>Explore Businesses</h1><p>Discover trusted businesses and services in your area.</p></div>
      </section>
      <section className="section">
        <SearchBar large />
        <div className="explore-layout">
          <aside className="filters">
            <h3>Filter results</h3>
            {["Category", "Location", "Rating", "Price range"].map((name) => <label key={name}>{name}<select><option>Any {name.toLowerCase()}</option></select></label>)}
            <button className="btn full">Apply filters</button>
          </aside>
          <div>
            <div className="result-top"><h2>Businesses near you</h2><select><option>Most popular</option><option>Highest rated</option></select></div>
            <div className="listing-grid">{listings.map((item) => <ListingCard item={item} key={item.title} />)}</div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Categories() {
  return (
    <PageShell>
      <section className="page-hero categories-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,82,43,.95),rgba(0,82,43,.45)),url(${img.city})` }}>
        <div><span className="eyebrow">Browse with ease</span><h1>Business Categories</h1><p>Find exactly what you need across a growing network of local businesses.</p></div>
      </section>
      <section className="section">
        <div className="section-heading"><div><span>ALL CATEGORIES</span><h2>Explore by industry</h2></div></div>
        <div className="category-grid">
          {categories.map(([name, icon, image]) => <Link to="/explore" className="category-card" key={name}><div style={{ backgroundImage: `url(${image})` }}><span>{icon}</span></div><h3>{name}</h3><p>Explore local {name.toLowerCase()}</p></Link>)}
        </div>
      </section>
      <section className="section muted">
        <div className="section-heading"><div><span>POPULAR NOW</span><h2>Top-rated local businesses</h2></div></div>
        <div className="listing-grid">{listings.slice(0, 3).map((item) => <ListingCard item={item} key={item.title} />)}</div>
      </section>
    </PageShell>
  );
}

function About() {
  return (
    <PageShell>
      <section className="page-hero about-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,82,43,.95),rgba(0,82,43,.35)),url(${img.city})` }}>
        <div><span className="eyebrow">About BizConnect</span><h1>Connecting communities<br />through local business.</h1><p>We make it easier for people and local businesses to find each other.</p></div>
      </section>
      <section className="section about-story">
        <div className="story-image" style={{ backgroundImage: `url(${img.office})` }}></div>
        <div><span>OUR STORY</span><h2>Built for local growth</h2><p>BizConnect began with one simple idea: every community deserves an easy way to discover the businesses around it.</p><p>Today we help business owners build visibility and help customers make confident choices.</p><Link className="text-link" to="/join">Join our community →</Link></div>
      </section>
      <section className="section muted">
        <div className="section-heading centered"><div><span>WHY WE EXIST</span><h2>Purpose that connects us</h2></div></div>
        <div className="value-grid">{[["🤝", "Connect", "Bring people and local businesses together."], ["🌱", "Grow", "Help small businesses reach new customers."], ["🏘", "Community", "Strengthen the places where we live."], ["✓", "Trust", "Make every connection clear and reliable."]].map(([icon, title, text]) => <div className="value-card" key={title}><b>{icon}</b><h3>{title}</h3><p>{text}</p></div>)}</div>
      </section>
      <section className="stats"><div><b>10K+</b><span>Businesses</span></div><div><b>500K+</b><span>Customers</span></div><div><b>30+</b><span>Categories</span></div><div><b>1M+</b><span>Connections</span></div></section>
    </PageShell>
  );
}

function ContactForm({ compact = false }) {
  const [sent, setSent] = useState(false);
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <form className={compact ? "contact-form compact" : "contact-form"} onSubmit={submit}>
      <h2>{compact ? "Send us a message" : "How can we help?"}</h2>
      {sent && <div className="success">Thanks! We’ll get back to you shortly.</div>}
      <div className="form-row"><label>First name<input required placeholder="Your name" /></label><label>Last name<input required placeholder="Last name" /></label></div>
      <label>Email address<input required type="email" placeholder="you@example.com" /></label>
      <label>Subject<select><option>General inquiry</option><option>Add a business</option><option>Support</option></select></label>
      <label>Message<textarea required placeholder="Tell us how we can help..." rows="5"></textarea></label>
      <button className="btn full" type="submit">Send message</button>
    </form>
  );
}

function Contact() {
  return (
    <PageShell>
      <section className="page-hero contact-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,82,43,.94),rgba(0,82,43,.35)),url(${img.team})` }}>
        <div><span className="eyebrow">We’re here for you</span><h1>Contact Us</h1><p>Have a question or want to grow with BizConnect? Let’s talk.</p></div>
      </section>
      <section className="section contact-layout">
        <div>
          <span>GET IN TOUCH</span><h2>We’d love to hear from you</h2><p>Our team is ready to help customers and business owners.</p>
          <div className="contact-methods"><div><b>☎</b><span><strong>Call us</strong>+1 (555) 234-5678</span></div><div><b>✉</b><span><strong>Email us</strong>hello@bizconnect.com</span></div><div><b>⌖</b><span><strong>Visit us</strong>125 Market Street, New York</span></div></div>
        </div>
        <ContactForm />
      </section>
      <section className="map-strip"><div><span>OUR OFFICE</span><h2>Come say hello</h2><p>Monday–Friday, 9am–5pm</p></div><div className="map-art">⌖<small>BizConnect Office</small></div></section>
    </PageShell>
  );
}

function ContactCompact() {
  return (
    <PageShell>
      <section className="compact-contact">
        <div className="compact-copy" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,82,43,.96),rgba(0,82,43,.55)),url(${img.team})` }}>
          <span>CONTACT BIZCONNECT</span><h1>Let’s make<br />great things happen.</h1><p>Tell us what you need and we’ll connect you with the right team.</p>
          <div className="mini-contact"><span>☎ +1 (555) 234-5678</span><span>✉ hello@bizconnect.com</span></div>
        </div>
        <ContactForm compact />
      </section>
    </PageShell>
  );
}

function Join() {
  const [done, setDone] = useState(false);
  return (
    <PageShell>
      <section className="join-layout">
        <div className="join-copy" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,82,43,.97),rgba(0,82,43,.55)),url(${img.team})` }}>
          <span>GROW WITH US</span><h1>Join BizConnect</h1><p>Put your business in front of customers who are ready to discover it.</p>
          <ul><li>✓ Create a professional business profile</li><li>✓ Reach local customers</li><li>✓ Manage inquiries in one place</li><li>✓ Build trust with reviews</li></ul>
        </div>
        <form className="auth-card" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          <h2>Create a business account</h2><p>Start growing your local presence today.</p>
          {done && <div className="success">Your account is ready to set up!</div>}
          <label>Business name<input required placeholder="Your business name" /></label>
          <label>Email address<input required type="email" placeholder="you@business.com" /></label>
          <label>Phone number<input required placeholder="+1 (555) 000-0000" /></label>
          <label>Password<input required type="password" placeholder="Create a password" /></label>
          <label>Category<select><option>Restaurant</option><option>Retail</option><option>Professional services</option></select></label>
          <button className="btn full" type="submit">Create account</button>
          <small>Already have an account? <Link to="/login">Log in</Link></small>
        </form>
      </section>
    </PageShell>
  );
}

function Login() {
  const [done, setDone] = useState(false);
  return (
    <PageShell>
      <section className="login-layout">
        <div className="login-visual" style={{ backgroundImage: `linear-gradient(90deg,rgba(0,82,43,.9),rgba(0,82,43,.25)),url(${img.team})` }}>
          <div><span>WELCOME BACK</span><h1>Let’s grow<br />together.</h1><p>Sign in to manage your business and connect with customers.</p></div>
        </div>
        <form className="auth-card" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          <h2>Welcome back</h2><p>Sign in to your BizConnect account.</p>
          {done && <div className="success">Signed in successfully.</div>}
          <label>Email address<input required type="email" placeholder="you@example.com" /></label>
          <label>Password<input required type="password" placeholder="Your password" /></label>
          <div className="form-options"><label><input type="checkbox" /> Remember me</label><a href="#forgot">Forgot password?</a></div>
          <button className="btn full" type="submit">Log in</button>
          <div className="divider">or continue with</div>
          <div className="social-row"><button type="button">G Google</button><button type="button">f Facebook</button></div>
          <small>New to BizConnect? <Link to="/join">Create an account</Link></small>
        </form>
      </section>
    </PageShell>
  );
}

function Restaurant() {
  return (
    <PageShell>
      <section className="restaurant-hero" style={{ backgroundImage: `linear-gradient(0deg,rgba(0,0,0,.72),rgba(0,0,0,.15)),url(${img.restaurant})` }}>
        <div><span>RESTAURANT · DOWNTOWN</span><h1>Royal Taste Restaurant</h1><p>★ 4.9 · 320 reviews · Open until 10pm</p></div>
      </section>
      <section className="section restaurant-layout">
        <div className="restaurant-main">
          <div className="detail-tabs"><button className="active">Overview</button><button>Menu</button><button>Reviews</button><button>Photos</button></div>
          <h2>Welcome to Royal Taste</h2>
          <p>Experience a warm atmosphere, thoughtful service and flavourful dishes made with locally sourced ingredients.</p>
          <div className="feature-row"><div><b>🍽</b><span><strong>Dining</strong>Dine-in & takeaway</span></div><div><b>♿</b><span><strong>Accessible</strong>Wheelchair friendly</span></div><div><b>💳</b><span><strong>Payments</strong>Card & cash</span></div></div>
          <h2>Popular dishes</h2>
          <div className="menu-grid">{[["Grilled special", "Chef's signature", "$24"], ["Fresh seafood", "Daily catch", "$29"], ["Garden platter", "Fresh seasonal", "$18"]].map(([name, desc, price]) => <div className="menu-item" key={name} style={{ backgroundImage: `url(${img.food})` }}><div><b>{name}</b><span>{desc}</span><strong>{price}</strong></div></div>)}</div>
        </div>
        <aside className="booking-card">
          <h3>Book a table</h3><p>Reserve your spot for today.</p>
          <label>Date<input type="date" /></label><label>Time<select><option>6:30 PM</option><option>7:30 PM</option><option>8:30 PM</option></select></label><label>Guests<select><option>2 guests</option><option>3 guests</option><option>4 guests</option></select></label>
          <button className="btn full">Check availability</button>
          <div className="booking-info"><span>⌖ 124 Market Street</span><span>☎ +1 (555) 876-1234</span><span>◷ Mon–Sun, 11am–10pm</span></div>
        </aside>
      </section>
    </PageShell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Discover />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/categories" element={<Categories />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/contact-compact" element={<ContactCompact />} />
      <Route path="/join" element={<Join />} />
      <Route path="/login" element={<Login />} />
      <Route path="/restaurant/royal-taste" element={<Restaurant />} />
      <Route path="*" element={<Discover />} />
    </Routes>
  );
}
