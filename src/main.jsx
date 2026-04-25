import React from "react";
import { createRoot } from "react-dom/client";
import { Phone, Mail, MapPin, Film, Music, Clock, ShieldCheck } from "lucide-react";
import "./styles.css";

const images = {
  logo: "/images/logo.png",
  hero: "/images/hero.jpg",
  bunks: "/images/bunks.jpg",
  lounge: "/images/lounge.jpg",
  rearSuite: "/images/rear-suite.jpg",
  galley: "/images/galley.jpg",
  wide: "/images/wide.jpg",
};

function App() {
  return (
    <main>
      <header className="header">
        <div className="nav">
          <img src={images.logo} alt="East to West Touring logo" />
          <div className="nav-links">
            <a href="#coaches">Coaches</a>
            <a href="#services">Services</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-btn" href="#contact">Check Availability</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-card">
          <img src={images.logo} alt="East to West Touring" className="hero-logo" />
          <p className="eyebrow">Atlanta-based • Available nationwide</p>
          <h1>12-Bunk Entertainer Coaches for Tours, Film & Production</h1>
          <p>Comfortable, production-aware transportation for artists, crews, management, and film teams. Built for long miles, last-minute needs, and real touring schedules.</p>
          <div className="btn-row">
            <a className="btn dark" href="#contact">Request Availability</a>
            <a className="btn light" href="mailto:darren@easttowesttouring.com">Email Us</a>
          </div>
        </div>
      </section>

      <section className="features">
        <Feature icon={<Music />} title="Touring Artists" text="Built for bands, crews, worship artists, and long-haul routing." />
        <Feature icon={<Film />} title="Film Production" text="Useful as talent transport, green room, or holding space." />
        <Feature icon={<Clock />} title="Last-Minute Ready" text="Available for emergency replacement and rescue work." />
        <Feature icon={<ShieldCheck />} title="Professional Operation" text="Driver-based service with compliance in mind." />
      </section>

      <section id="coaches" className="section">
        <p className="section-label">The coach</p>
        <h2>Designed for rest, privacy, and road life.</h2>
        <p className="intro">East to West Touring provides 12-bunk entertainer coaches for the realities of touring and production work. These are not standard charter buses. They are mobile work-and-rest spaces built for overnight travel, long days, and changing schedules.</p>
        <div className="cards">
          <Card img={images.bunks} title="12 Private Bunks" text="Curtained bunk spaces for artists, crew, and production teams." />
          <Card img={images.lounge} title="Lounge & Dinette" text="Comfortable space for meals, meetings, or downtime between stops." />
          <Card img={images.rearSuite} title="Private Rear Suite" text="A separate rear space for talent, management, or extended rest." />
        </div>
      </section>

      <section id="services" className="section split">
        <div className="photo-frame"><img src={images.galley} alt="Entertainer coach galley" /></div>
        <div>
          <p className="section-label">Where we fit</p>
          <h2>Touring, film, and emergency coverage.</h2>
          <Service title="Artist & Crew Touring" text="Overnight routing for bands, worship artists, production crews, and management teams." />
          <Service title="Film Production Support" text="Use as a rolling green room, talent holding space, wardrobe overflow, or production support vehicle." />
          <Service title="Emergency Replacement Coaches" text="Available for last-minute rescue work when another coach cancels, breaks down, or schedules change fast." />
          <Service title="Nationwide Routing" text="Atlanta-based with access to Southeast, Nashville, and national touring routes." />
        </div>
      </section>

      <section id="gallery" className="section">
        <p className="section-label">Interior gallery</p>
        <h2>A practical, comfortable space on the road.</h2>
        <p className="intro">Clean interiors, private bunks, shared lounge space, and production-friendly amenities for long days and late nights.</p>
        <div className="gallery">
          <img className="big" src={images.wide} alt="Entertainer coach bunk hallway" />
          <img src={images.bunks} alt="Bunk area" />
          <img src={images.lounge} alt="Lounge area" />
          <img src={images.rearSuite} alt="Rear suite" />
          <img src={images.galley} alt="Galley" />
        </div>
      </section>

      <section id="contact" className="contact">
        <div>
          <p className="section-label yellow">Availability</p>
          <h2>Need a coach for a tour, shoot, or last-minute move?</h2>
          <p>Send your dates, pickup city, destination, passenger count, and any production needs. We will respond as quickly as possible.</p>
        </div>
        <div className="contact-card">
          <h3>Contact East to West Touring</h3>
          <Contact icon={<Mail />} label="Email" value="darren@easttowesttouring.com" href="mailto:darren@easttowesttouring.com" />
          <Contact icon={<Phone />} label="Phone" value="Add Google Voice / business number here" />
          <Contact icon={<MapPin />} label="Base" value="Atlanta, Georgia" />
          <p className="note">Replace the phone placeholder with your Google Voice, OpenPhone, or other business number before launch.</p>
        </div>
      </section>

      <footer>© {new Date().getFullYear()} East to West Touring. Entertainer coach transportation based in Atlanta, Georgia.</footer>
    </main>
  );
}

function Feature({ icon, title, text }) {
  return <div className="feature"><span>{icon}</span><div><h3>{title}</h3><p>{text}</p></div></div>;
}
function Card({ img, title, text }) {
  return <article className="card"><img src={img} alt={title} /><div><h3>{title}</h3><p>{text}</p></div></article>;
}
function Service({ title, text }) {
  return <div className="service"><h3>{title}</h3><p>{text}</p></div>;
}
function Contact({ icon, label, value, href }) {
  const row = <div className="contact-row"><span>{icon}</span><div><p>{label}</p><strong>{value}</strong></div></div>;
  return href ? <a className="contact-link" href={href}>{row}</a> : row;
}

createRoot(document.getElementById("root")).render(<App />);
