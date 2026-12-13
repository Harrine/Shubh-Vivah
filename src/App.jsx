import React, { useEffect, useMemo, useState } from "react";
import { ArrowDown, ArrowUpRight, CalendarDays, Clock3, MapPin, Music2, Volume2, VolumeX, Heart, Send, Flower2 } from "lucide-react";
import { wedding } from "./weddingData";

function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return { days: Math.floor(diff / 86400000), hours: Math.floor(diff / 3600000) % 24, minutes: Math.floor(diff / 60000) % 60, seconds: Math.floor(diff / 1000) % 60 };
}

function Reveal({ children, className = "" }) {
  const [visible, setVisible] = useState(false);
  const ref = React.useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } }, { threshold: 0.12 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>{children}</div>;
}

function Ornament({ children }) { return <div className="ornament-heading"><span></span><b>{children}</b><span></span></div>; }

function Header() {
  return <header className="topbar"><a className="brand" href="#home">Dodiya Family<small>THE WEDDING CELEBRATION</small></a><nav><a href="#invitation">Invitation</a><a href="#celebrations">Celebrations</a><a href="#venue">Venue</a><a className="nav-rsvp" href="#rsvp">RSVP <ArrowUpRight size={14} /></a></nav></header>;

  // return <header className="topbar"><a className="brand" href="#home">शुभ विवाह <small>THE WEDDING CELEBRATION</small></a><nav><a href="#invitation">Invitation</a><a href="#celebrations">Celebrations</a><a href="#venue">Venue</a><a className="nav-rsvp" href="#rsvp">RSVP <ArrowUpRight size={14}/></a></nav></header>;
}

function Hero() {
  return <section className="hero" id="home">
    <div className="hero-topline"><span>॥ श्री गणेशाय नमः ॥</span><span>{wedding.dateLabel}</span></div>
    <div className="hero-frame">
      <div className="hero-art"><div className="art-halo"></div><img src="/radhakrish.png" alt="Traditional-inspired illustration of Radha and Krishna beneath a flowering arch" /><span className="art-caption">प्रेम • भक्ति • मंगल</span></div>
      <div className="hero-copy">
        <p className="eyebrow">WITH THE DIVINE BLESSINGS OF RADHA & KRISHNA</p>
        <p className="ganesh">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ</p>
        <h1>शुभ <em>विवाह</em></h1>
        <div className="name-lockup"><span>{wedding.bride}</span><i>&</i><span>{wedding.groom}</span></div>
        <p className="hero-message">Two families, two hearts, one sacred beginning.<br />With joy in our hearts, we invite you to celebrate with us.</p>
        <a className="gold-button" href="#invitation">Explore Wedding Celebrations <ArrowDown size={16} /></a>
      </div>
    </div>
    {/* <div className="hero-bottom"><span>AN INVITATION FILLED WITH LOVE</span><span>✦</span><span>GUJARATI WEDDING CELEBRATION</span></div> */}
    <div className="petals" aria-hidden="true">{Array.from({ length: 13 }, (_, i) => <i key={i} style={{ "--i": i }} />)}</div>
  </section>;
}

function Invitation() {
  return <section className="section invitation-section" id="invitation"><Reveal><Ornament>With folded hands & joyful hearts</Ornament><div className="invitation-card">
    <div className="card-corner top-left">❧</div><div className="card-corner top-right">❧</div>
    <p className="small-blessing">॥ श्री राधे कृष्ण ॥</p><h2>A beautiful beginning,<br /><em>A lifetime of togetherness.</em></h2>
    <p>With the blessings of the Almighty and the eternal love of Radha and Krishna, we joyfully invite you to celebrate the beginning of a beautiful new journey.</p>
    <p>Together with our families, we request the honour of your gracious presence as we celebrate the union of two souls and two families.</p>
    <div className="signature">{wedding.familyNames}</div>
    <div className="card-corner bottom-left">❧</div><div className="card-corner bottom-right">❧</div>
  </div></Reveal></section>;
}

function EventCard({ event, index }) {
  return <Reveal className={`event-wrap ${event.theme}`}><article className={`event-card ${index === 3 ? "grand-event" : ""}`}>
    <div className="event-art"><span className="event-symbol">{event.symbol}</span><span className="event-art-label">{event.theme === "garba" ? "રાસ • ગરબા" : event.theme === "haldi" ? "હળદર" : event.theme === "wedding" ? "સાત ફેરા" : "શુભ આરંભ"}</span></div>
    <div className="event-content"><div className="event-kicker">{event.day} <span>•</span> {event.dayTitle}</div><h3>{event.name}</h3><p>{event.description}</p>
      <div className="event-meta"><span><CalendarDays size={15} />{event.date}</span><span><Clock3 size={15} />{event.time}</span><span><MapPin size={15} />{event.venue}</span></div>
    </div>
    {index === 3 && <div className="grand-stamp">THE<br />SACRED<br />UNION</div>}
  </article></Reveal>;
}

function Celebrations() {
  return <section className="section celebrations" id="celebrations"><Reveal><p className="eyebrow center">FOUR MOMENTS • TWO UNFORGETTABLE DAYS</p><Ornament>Our Wedding Celebrations</Ornament><p className="section-intro">Every ritual carries a blessing, every celebration makes a memory. We would be honoured to have you with us.</p></Reveal>
    <div className="day-heading"><span>01</span><div><small>17 FEBRUARY 2027</small><h3>Celebration of Traditions</h3></div><i></i></div>
    <div className="events-grid">{wedding.events.slice(0, 2).map((e, i) => <EventCard event={e} index={i} key={e.name} />)}</div>
    <div className="day-heading second"><span>02</span><div><small>18 FEBRUARY 2027</small><h3>Celebration of Love</h3></div><i></i></div>
    <div className="events-grid">{wedding.events.slice(2).map((e, i) => <EventCard event={e} index={i + 2} key={e.name} />)}</div>
  </section>;
}

function Countdown() {
  const time = useCountdown(wedding.weddingDate);
  return <section className="countdown-section"><div className="countdown-inner"><p className="eyebrow">THE MOMENT WE HAVE BEEN WAITING FOR</p><h2>Until <em>forever begins</em></h2><div className="countdown-grid">{Object.entries(time).map(([unit, value]) => <div className="count-unit" key={unit}><strong>{String(value).padStart(2, "0")}</strong><span>{unit}</span></div>)}</div><p className="countdown-date">{wedding.dateLabel}</p></div></section>;
}

function Venue() {
  const map = "https://maps.app.goo.gl/7BbPNwqQ93perL4A9";
  // const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.mapsQuery)}`;
  return <section className="section venue-section" id="venue"><Reveal><Ornament>Where we celebrate</Ornament><div className="venue-card"><div className="venue-copy"><p className="eyebrow">A PLACE FOR BEAUTIFUL MEMORIES</p><h2>{wedding.venue}</h2><p className="venue-address"><MapPin size={17} />{wedding.address}</p><a className="gold-button" href={map} target="_blank" rel="noreferrer">Get Directions <ArrowUpRight size={16} /></a></div><a className="map-panel" href={map} target="_blank" rel="noreferrer" aria-label="Open venue in Google Maps"><div className="map-lines"></div><div className="map-pin"><MapPin size={24} /><span>CELEBRATE<br />WITH US</span></div><span className="map-open">OPEN IN MAPS ↗</span></a></div></Reveal></section>;
}

function Family() {
  return <section className="family-section"><Reveal><Flower2 className="family-flower" size={28} /><p className="eyebrow">YOUR BLESSINGS MEAN THE WORLD TO US</p><h2>Come as guests,<br /><em>leave as family.</em></h2><p>Your presence and blessings will make our celebrations even more special. Join us as we create beautiful memories filled with love, laughter, music and togetherness.</p><div className="family-details"><ul className="family-members" aria-label="Family members"><li>Paresh Dodiya</li><li>Rina Dodiya</li><li>Harshit Dodiya</li></ul><div className="family-business"><h3>Shree Chamundeshwari Electricals</h3><a href="tel:+919374510292" aria-label="Call 9374510292">+91 93745 10292</a></div></div></Reveal></section>;
}

function RSVP() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", guests: "2", attendance: "Joyfully accept", message: "" });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); const body = `Guest: ${form.name}%0AGuests: ${form.guests}%0AAttendance: ${form.attendance}%0AMessage: ${encodeURIComponent(form.message)}`; window.location.href = `mailto:?subject=${encodeURIComponent("Wedding RSVP - " + form.name)}&body=${body}`; setSent(true); };
  return <section className="section rsvp-section" id="rsvp"><Reveal><Ornament>Kindly grace us with your response</Ornament><div className="rsvp-card"><div className="rsvp-intro"><span className="rsvp-flourish">❦</span><h2>Will you join<br /><em>our celebration?</em></h2><p>We cannot wait to celebrate these precious moments with you.</p></div><form onSubmit={submit}><label>Guest Name<input name="name" value={form.name} onChange={update} placeholder="Your full name" required /></label><div className="form-row"><label>Number of Guests<select name="guests" value={form.guests} onChange={update}>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n}</option>)}</select></label><label>Attendance<select name="attendance" value={form.attendance} onChange={update}><option>Joyfully accept</option><option>Regretfully decline</option></select></label></div><label>Message <span className="optional">(optional)</span><textarea name="message" value={form.message} onChange={update} placeholder="A blessing or a little note..." rows="3" /></label><button className="gold-button submit-button" type="submit">Send RSVP <Send size={15} /></button>{sent && <small className="form-note">Your email app should open with your RSVP details. Please send the email to confirm.</small>}</form></div></Reveal></section>;
}

function Footer() {
  return <footer className="footer"><div className="footer-art"><img src="/radhakrish.png" alt="Radha and Krishna illustration" /></div><p className="small-blessing">॥ राधे राधे ॥</p><h2>Two hearts, one beautiful journey,<br /><em>and a lifetime of togetherness.</em></h2><p>With love and blessings, we await your presence.</p><div className="footer-names">{wedding.bride} <span>♥</span> {wedding.groom}</div><small>MADE WITH LOVE • {wedding.dateLabel}</small></footer>;
}

function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = React.useRef(null);
  const toggle = async () => {
    if (!audioRef.current) return;
    if (playing) { audioRef.current.pause(); setPlaying(false); }
    else { try { await audioRef.current.play(); setPlaying(true); } catch { setPlaying(false); alert("Add your licensed instrumental track at public/music/soft-flute.mp3 to enable music."); } }
  };
  return <><audio ref={audioRef} src="/music/mangalrangPiano.mp3" loop /><button className="music-toggle" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>{playing ? <Volume2 size={17} /> : <VolumeX size={17} />}<span>{playing ? "Music on" : "Music off"}</span></button></>;
}

export default function App() {
  useEffect(() => { const els = document.querySelectorAll('a[href^="#"]'); const go = (e) => { const target = document.querySelector(e.currentTarget.getAttribute("href")); if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); } }; els.forEach(el => el.addEventListener("click", go)); return () => els.forEach(el => el.removeEventListener("click", go)); }, []);
  return <>
  <Header />
    <main>
      <Hero />
      <Invitation />
      <Celebrations />
      <Countdown />
      <Venue />
      <Family />
      {/* <RSVP /> */}
      <Footer />
    </main>
    <MusicToggle />
  </>;
}