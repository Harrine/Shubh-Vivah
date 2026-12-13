import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  MapPin,
  Music2,
  Volume2,
  VolumeX,
  Heart,
  Send,
  Flower2,
} from "lucide-react";
import { wedding } from "./weddingData";

function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, new Date(target).getTime() - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
  };
}

function Reveal({ children, className = "" }) {
  const [visible, setVisible] = useState(false);
  const ref = React.useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

function Ornament({ children }) {
  return (
    <div className="ornament-heading">
      <span></span>
      <b>{children}</b>
      <span></span>
    </div>
  );
}

function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="#home">
        Dodiya Family<small>THE WEDDING CELEBRATION</small>
      </a>
      <nav>
        <a href="#invitation">Invitation</a>
        <a href="#celebrations">Celebrations</a>
        <a href="#venue">Venue</a>
        <a className="nav-rsvp" href="#rsvp">
          RSVP <ArrowUpRight size={14} />
        </a>
      </nav>
    </header>
  );

  // return <header className="topbar"><a className="brand" href="#home">शुभ विवाह <small>THE WEDDING CELEBRATION</small></a><nav><a href="#invitation">Invitation</a><a href="#celebrations">Celebrations</a><a href="#venue">Venue</a><a className="nav-rsvp" href="#rsvp">RSVP <ArrowUpRight size={14}/></a></nav></header>;
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-topline">
        <span>॥ श्री गणेशाय नमः ॥</span>
        <span>{wedding.dateLabel}</span>
      </div>
      <div className="hero-frame">
        <div className="hero-art">
          <div className="art-halo"></div>
          <img
            src="/radhakrish.png"
            alt="Traditional-inspired illustration of Radha and Krishna beneath a flowering arch"
          />
          <span className="art-caption">प्रेम • भक्ति • मंगल</span>
        </div>
        <div className="hero-copy">
          <p className="eyebrow">
            WITH THE DIVINE BLESSINGS OF RADHA & KRISHNA
          </p>
          <p className="ganesh">वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ</p>
          <h1>
            शुभ <em>विवाह</em>
          </h1>
          <div className="name-lockup">
            <span>{wedding.bride}</span>
            <i>&</i>
            <span>{wedding.groom}</span>
          </div>
          <p className="hero-message">
            Two families, two hearts, one sacred beginning.
            <br />
            With joy in our hearts, we invite you to celebrate with us.
          </p>
          <a className="gold-button" href="#invitation">
            Explore Wedding Celebrations <ArrowDown size={16} />
          </a>
        </div>
      </div>
      {/* <div className="hero-bottom"><span>AN INVITATION FILLED WITH LOVE</span><span>✦</span><span>GUJARATI WEDDING CELEBRATION</span></div> */}
    </section>
  );
}

function Invitation() {
  return (
    <section className="section invitation-section" id="invitation">
      <Reveal>
        <Ornament>With folded hands & joyful hearts</Ornament>
        <div className="invitation-card">
          <div className="card-corner top-left">❧</div>
          <div className="card-corner top-right">❧</div>
          <p className="small-blessing">॥ श्री राधे कृष्ण ॥</p>
          <h2>
            A beautiful beginning,
            <br />
            <em>A lifetime of togetherness.</em>
          </h2>
          <p>
            With the blessings of the Almighty and the eternal love of Radha and
            Krishna, we joyfully invite you to celebrate the beginning of a
            beautiful new journey.
          </p>
          <p>
            Together with our families, we request the honour of your gracious
            presence as we celebrate the union of two souls and two families.
          </p>
          <div className="signature">{wedding.familyNames}</div>
          <div className="card-corner bottom-left">❧</div>
          <div className="card-corner bottom-right">❧</div>
        </div>
      </Reveal>
    </section>
  );
}


function EventIllustration({ theme, symbol }) {
  if (theme === "mandap") {
    // Sculpted, authentic Lord Ganapati silhouette with tiered Mukut, fanned ears, and lotus pedestal
    return (
      <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
        {/* Soft Sacred Aura */}
        <circle cx="90" cy="74" r="56" fill="none" stroke="var(--gold)" strokeWidth="1" strokeDasharray="2 4" opacity="0.7" />
        <circle cx="90" cy="74" r="49" fill="none" stroke="var(--gold)" strokeWidth="0.75" opacity="0.45" />

        {/* Three-Tiered Royal Mukut (Crown) */}
        <path d="M90 12 L92 17 L90 20 L88 17 Z" fill="var(--maroon)" />
        <path
          d="M73 35 Q90 22 107 35 L103 27 Q90 18 77 27 Z"
          fill="var(--gold)"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M66 46 L70 34 Q90 28 110 34 L114 46 Z"
          fill="var(--gold)"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Crown Band & Jewels */}
        <path d="M64 46 Q90 42 116 46" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="90" cy="36" r="2.6" fill="var(--maroon)" />
        <circle cx="77" cy="39" r="1.6" fill="var(--ivory)" />
        <circle cx="103" cy="39" r="1.6" fill="var(--ivory)" />

        {/* Large Fanned Elephant Ears */}
        <path
          d="M65 50 C44 42, 26 52, 28 71 C30 88, 46 95, 64 87"
          fill="#f1dfbd"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M61 56 C46 51, 35 58, 36 71 C37 81, 47 86, 60 81"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        <path
          d="M115 50 C136 42, 154 52, 152 71 C150 88, 134 95, 116 87"
          fill="#f1dfbd"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M119 56 C134 51, 145 58, 144 71 C143 81, 133 86, 120 81"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />

        {/* Sculpted Forehead, Cheeks & Tapering Trunk (Unified Shape) */}
        <path
          d="M66 47
             C64 56, 60 66, 63 76
             C66 84, 75 87, 82 86
             C81 97, 83 109, 94 111
             C104 113, 109 105, 105 98
             C102 94, 96 96, 97 101
             C98 103, 100 103, 100 101
             C99 105, 93 105, 91 100
             C89 95, 92 88, 97 86
             C105 87, 114 84, 117 76
             C120 66, 116 56, 114 47
             Q90 43 66 47 Z"
          fill="var(--ivory)"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Sacred Tilak on Forehead */}
        <path d="M87 50 V58 M93 50 V58 M87 58 Q90 61 93 58" fill="none" stroke="var(--maroon)" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="90" cy="54" r="1.4" fill="var(--gold)" />

        {/* Gentle Arched Brows & Serene Eyes */}
        <path d="M71 63 Q77 59 83 63 M97 63 Q103 59 109 63" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M72 68 Q77 71 82 68 M98 68 Q103 71 108 68" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

        {/* Tusks (One full right tusk, traditional broken left tusk) */}
        <path d="M74 82 Q66 87 65 94 Q71 91 77 85" fill="var(--gold)" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M106 82 Q112 85 114 89 L109 90 Q106 87 103 85" fill="var(--gold)" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />

        {/* Lotus Seat & Auspicious Flourish */}
        <path
          d="M90 119 C85 124, 85 130, 90 134 C95 130, 95 124, 90 119 Z"
          fill="var(--maroon)"
          stroke="var(--gold)"
          strokeWidth="1.2"
        />
        <path
          d="M85 122 C75 122, 70 127, 74 133 C80 133, 85 129, 88 125
             M95 122 C105 122, 110 127, 106 133 C100 133, 95 129, 92 125"
          fill="var(--gold)"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path d="M52 139 Q90 147 128 139" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="47" cy="138" r="2" fill="var(--gold)" />
        <circle cx="133" cy="138" r="2" fill="var(--gold)" />
      </svg>
    );
  }

  if (theme === "haldi") {
    return (
      <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
        <path d="M90 20 V34 M83 27 H97" stroke="var(--gold)" strokeWidth="2" strokeLinecap="round" />
        <circle cx="90" cy="27" r="2" fill="var(--maroon)" />
        <path d="M38 22 Q64 46 90 27 Q116 46 142 22" fill="none" stroke="var(--gold)" strokeWidth="1.5" strokeDasharray="3 3" />

        <g transform="translate(46, 62)">
          <circle cx="0" cy="0" r="14" fill="#e1a83b" stroke="#a97022" strokeWidth="1.2" strokeDasharray="4 2" />
          <circle cx="0" cy="0" r="9.5" fill="#f2cf66" stroke="#a97022" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="4.5" fill="var(--maroon)" />
        </g>

        <g transform="translate(134, 62)">
          <circle cx="0" cy="0" r="14" fill="#e1a83b" stroke="#a97022" strokeWidth="1.2" strokeDasharray="4 2" />
          <circle cx="0" cy="0" r="9.5" fill="#f2cf66" stroke="#a97022" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="4.5" fill="var(--maroon)" />
        </g>

        <path d="M44 102 C28 92, 22 80, 32 76 C42 74, 48 88, 52 100 Z" fill="#d79e35" stroke="currentColor" strokeWidth="1.5" />
        <path d="M136 102 C152 92, 158 80, 148 76 C138 74, 132 88, 128 100 Z" fill="#d79e35" stroke="currentColor" strokeWidth="1.5" />

        <path d="M54 104 Q90 66 126 104 Z" fill="#f2cf66" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        <path d="M68 96 Q90 78 112 96" fill="none" stroke="#d79e35" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="90" cy="83" r="3.5" fill="var(--maroon)" />

        <ellipse cx="90" cy="105" rx="58" ry="13" fill="#fff3c9" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="90" cy="105" rx="48" ry="9" fill="none" stroke="var(--gold)" strokeWidth="1.25" />

        <path
          d="M32 105 C32 130, 56 140, 90 140 C124 140, 148 130, 148 105 Q90 122 32 105 Z"
          fill="#e8c66c"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M40 120 Q90 134 140 120" fill="none" stroke="var(--maroon)" strokeWidth="1.5" strokeDasharray="2 4" />

        <path d="M32 110 C22 108, 22 120, 34 120" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M148 110 C158 108, 158 120, 146 120" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />

        <path d="M68 139 L63 146 H117 L112 139 Z" fill="#d79e35" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
      </svg>
    );
  }

  if (theme === "garba") {
    return (
      <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
        <circle cx="90" cy="80" r="46" fill="none" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="3 4" />
        <circle cx="90" cy="80" r="36" fill="none" stroke="var(--gold)" strokeWidth="0.8" opacity="0.6" />

        <g transform="rotate(-45 90 80)">
          <rect x="26" y="75.5" width="128" height="9" rx="4.5" fill="var(--ivory)" stroke="currentColor" strokeWidth="2" />
          <path d="M46 76 V84 M54 76 V84 M70 76 V84 M78 76 V84 M102 76 V84 M110 76 V84 M126 76 V84 M134 76 V84" stroke="var(--gold)" strokeWidth="2.5" />
          <circle cx="62" cy="80" r="2" fill="var(--maroon)" />
          <circle cx="90" cy="80" r="2.5" fill="var(--maroon)" />
          <circle cx="118" cy="80" r="2" fill="var(--maroon)" />
          <circle cx="24" cy="80" r="5.5" fill="var(--gold)" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="156" cy="80" r="5.5" fill="var(--gold)" stroke="currentColor" strokeWidth="1.75" />
        </g>

        <g transform="rotate(45 90 80)">
          <rect x="26" y="75.5" width="128" height="9" rx="4.5" fill="var(--ivory)" stroke="currentColor" strokeWidth="2" />
          <path d="M46 76 V84 M54 76 V84 M70 76 V84 M78 76 V84 M102 76 V84 M110 76 V84 M126 76 V84 M134 76 V84" stroke="var(--maroon)" strokeWidth="2.2" />
          <circle cx="62" cy="80" r="2" fill="var(--gold)" />
          <circle cx="90" cy="80" r="2.5" fill="var(--gold)" />
          <circle cx="118" cy="80" r="2" fill="var(--gold)" />
          <circle cx="24" cy="80" r="5.5" fill="var(--gold)" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="156" cy="80" r="5.5" fill="var(--gold)" stroke="currentColor" strokeWidth="1.75" />
        </g>

        <path d="M41 129 L35 142 M41 129 L41 145 M41 129 L47 142" stroke="var(--gold)" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="35" cy="143" r="2" fill="var(--maroon)" />
        <circle cx="41" cy="146" r="2" fill="var(--maroon)" />
        <circle cx="47" cy="143" r="2" fill="var(--maroon)" />

        <path d="M139 129 L133 142 M139 129 L139 145 M139 129 L145 142" stroke="var(--gold)" strokeWidth="1.75" strokeLinecap="round" />
        <circle cx="133" cy="143" r="2" fill="var(--maroon)" />
        <circle cx="139" cy="146" r="2" fill="var(--maroon)" />
        <circle cx="145" cy="143" r="2" fill="var(--maroon)" />

        <path d="M90 16 L92.5 23.5 L100 26 L92.5 28.5 L90 36 L87.5 28.5 L80 26 L87.5 23.5 Z" fill="var(--gold)" />
        <path d="M90 124 L92 130 L98 132 L92 134 L90 140 L88 134 L82 132 L88 130 Z" fill="var(--gold)" />
        <circle cx="28" cy="80" r="2.2" fill="var(--maroon)" />
        <circle cx="152" cy="80" r="2.2" fill="var(--maroon)" />
      </svg>
    );
  }

  if (theme === "wedding") {
    // Royal Mandap with Groom & Bride taking Saat Phera around the Sacred Havan Kund
    return (
      <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
        {/* Top Kalash Spire */}
        <path d="M90 9 V14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="90" cy="16" r="2.5" fill="var(--maroon)" />
        <path d="M85 23 Q90 17 95 23 L93 27 H87 Z" fill="var(--gold)" stroke="currentColor" strokeWidth="1.2" />

        {/* Grand Mandap Canopy */}
        <path
          d="M24 52 C32 34, 64 32, 90 26 C116 32, 148 34, 156 52 Z"
          fill="var(--ivory)"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M38 52 C48 40, 68 37, 90 31 C112 37, 132 40, 142 52"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="1.4"
        />
        <path d="M20 52 H160" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />

        {/* Scalloped Toran Arch */}
        <path
          d="M40 52 Q52 63 65 55 Q77 65 90 55 Q103 65 115 55 Q128 63 140 52"
          fill="none"
          stroke="var(--maroon)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Mandap Pillars */}
        <path d="M32 52 V136 M37 52 V136 M143 52 V136 M148 52 V136" stroke="currentColor" strokeWidth="1.75" />
        <rect x="29" y="55" width="11" height="4.5" rx="1.2" fill="var(--gold)" stroke="currentColor" strokeWidth="1.1" />
        <rect x="140" y="55" width="11" height="4.5" rx="1.2" fill="var(--gold)" stroke="currentColor" strokeWidth="1.1" />
        <rect x="28" y="131" width="13" height="5" rx="1.2" fill="var(--gold)" stroke="currentColor" strokeWidth="1.1" />
        <rect x="139" y="131" width="13" height="5" rx="1.2" fill="var(--gold)" stroke="currentColor" strokeWidth="1.1" />

        {/* Phera Circle Track on Floor */}
        <ellipse cx="90" cy="133" rx="44" ry="4.5" fill="none" stroke="var(--gold)" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* GROOM (Left, walking right toward the sacred fire) */}
        <g>
          {/* Head & Royal Safa (Turban) with Kalgi */}
          <circle cx="62" cy="81" r="5" fill="var(--ivory)" stroke="currentColor" strokeWidth="1.5" />
          <path d="M56 79 Q62 72 68 79 Q62 81 56 79 Z" fill="var(--gold)" stroke="currentColor" strokeWidth="1.3" />
          <path d="M64 74 L67 69" stroke="var(--maroon)" strokeWidth="1.6" strokeLinecap="round" />

          {/* Sherwani Torso & Angavastram Stole */}
          <path
            d="M54 90 C54 87, 70 87, 70 90 L72 117 H52 Z"
            fill="var(--ivory)"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Maroon Stole & Gold Buttons */}
          <path d="M56 89 L68 112" stroke="var(--maroon)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="62" cy="95" r="1" fill="var(--gold)" />
          <circle cx="62" cy="101" r="1" fill="var(--gold)" />

          {/* Groom's Lower Steps (Walking in Phera) */}
          <path d="M57 117 L54 132 M66 117 L69 132" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          {/* Forward Arm holding Gathbandhan */}
          <path d="M69 93 L77 104" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </g>

        {/* Gathbandhan (Ceremonial Knot linking Groom's Stole & Bride's Dupatta) */}
        <path
          d="M68 106 Q77 113 84 107 Q95 113 107 106"
          fill="none"
          stroke="var(--maroon)"
          strokeWidth="1.6"
          strokeDasharray="2.5 2"
          strokeLinecap="round"
        />
        <circle cx="77" cy="109" r="2.2" fill="var(--gold)" stroke="var(--maroon)" strokeWidth="1" />

        {/* BRIDE (Right, following in Phera) */}
        <g>
          {/* Head, Maang Tikka & Bridal Odhni (Veil) */}
          <circle cx="117" cy="83" r="4.8" fill="var(--ivory)" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="115" cy="79" r="1.2" fill="var(--maroon)" />
          <path
            d="M112 80 Q118 74 123 81 L129 112 Q123 115 120 110"
            fill="var(--maroon)"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />

          {/* Bridal Choli & Flowing Flared Lehenga */}
          <path
            d="M111 91 H122 L120 101 H113 Z"
            fill="var(--maroon)"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M113 101 H120 L128 132 H105 Z"
            fill="var(--gold)"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {/* Lehenga Embroidered Border */}
          <path d="M107 127 H126" stroke="var(--maroon)" strokeWidth="2" />
          <path d="M116 102 L114 126 M118 102 L121 126" stroke="var(--ivory)" strokeWidth="0.9" opacity="0.8" />

          {/* Forward Arm holding Gathbandhan */}
          <path d="M112 94 L105 104" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        </g>

        {/* CENTER: Sacred Havan Kund & Rising Agni Flame */}
        <path
          d="M90 121 C83 115, 85 107, 90 101 C95 107, 97 115, 90 121 Z"
          fill="var(--gold)"
          stroke="var(--maroon)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <path
          d="M90 119 C87 116, 88 111, 90 108 C92 111, 93 116, 90 119 Z"
          fill="var(--ivory)"
        />
        {/* Stepped Fire Altar */}
        <path d="M79 122 H101 L98 128 H82 Z" fill="var(--gold)" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M82 128 H98 L95 134 H85 Z" fill="var(--maroon)" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />

        {/* Base Plinth */}
        <path d="M20 136 H160 M44 142 H136" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }


  return <span className="event-symbol">{symbol}</span>;
}

// function EventIllustration({ theme, symbol }) {
//   if (theme === "mandap") {
//     return (
//       <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
//         <path d="M62 43 67 24 79 35 90 14 101 35 113 24 118 43Z" fill="var(--gold)" stroke="currentColor" strokeWidth="2" />
//         <circle cx="90" cy="21" r="4" fill="var(--ivory)" />
//         <path d="M64 54C48 43 33 47 29 62c-4 17 10 31 34 31M116 54c16-11 31-7 35 8 4 17-10 31-34 31" fill="#f1dfbd" stroke="currentColor" strokeWidth="3" />
//         <ellipse cx="90" cy="67" rx="31" ry="29" fill="var(--ivory)" stroke="currentColor" strokeWidth="3" />
//         <path d="M76 65v2m28-2v2" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
//         <path d="M90 71c-9 10-7 18 2 21 9 3 12 10 5 15-6 5-15 2-17-5" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
//         <path d="M76 85c-6 2-9 7-10 12m38-12c6 2 9 7 10 12" fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
//         <path d="M81 49h18" stroke="var(--maroon)" strokeWidth="3" strokeLinecap="round" />
//         <circle cx="90" cy="47" r="3" fill="var(--maroon)" />
//         <path d="M72 112q18 12 36 0m-44 12q26 17 52 0" fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
//         <circle cx="90" cy="124" r="4" fill="var(--maroon)" />
//       </svg>
//     );
//   }

//   if (theme === "haldi") {
//     return (
//       <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
//         <path d="M90 30v22m-11-11h22m-19-8 16 16m0-16-16 16" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
//         <g fill="#e1a83b" stroke="#a97022" strokeWidth="1.5">
//           <circle cx="47" cy="65" r="8" /><circle cx="47" cy="53" r="6" /><circle cx="58" cy="61" r="6" /><circle cx="54" cy="74" r="6" /><circle cx="40" cy="74" r="6" /><circle cx="36" cy="61" r="6" />
//           <circle cx="133" cy="65" r="8" /><circle cx="133" cy="53" r="6" /><circle cx="144" cy="61" r="6" /><circle cx="140" cy="74" r="6" /><circle cx="126" cy="74" r="6" /><circle cx="122" cy="61" r="6" />
//         </g>
//         <ellipse cx="90" cy="111" rx="63" ry="17" fill="#fff3c9" stroke="currentColor" strokeWidth="3" />
//         <path d="M31 111q59 41 118 0l-10 20q-49 27-98 0Z" fill="#e8c66c" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
//         <ellipse cx="90" cy="106" rx="37" ry="11" fill="#d79e35" stroke="currentColor" strokeWidth="2" />
//         <path d="M58 105q32-32 64 0" fill="#f2cf66" stroke="currentColor" strokeWidth="2" />
//         <circle cx="78" cy="92" r="2" fill="#fff3c9" /><circle cx="91" cy="87" r="2" fill="#fff3c9" /><circle cx="103" cy="94" r="2" fill="#fff3c9" />
//         <path d="M46 139q44 12 88 0" fill="none" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round" />
//       </svg>
//     );
//   }

//   if (theme === "garba") {
//     return (
//       <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
//         <path d="m49 116 81-82M43 40l86 82" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
//         <path d="m62 101 7 7m7-21 7 7m7-21 7 7m7-21 7 7m-46-31 7-7m14 21 7-7m14 21 7-7m14 21 7-7m-51 64 7-7m14-7 7-7m14-7 7-7m-64-48 7 7m14 7 7 7m14 7 7 7" stroke="var(--gold)" strokeWidth="4" strokeLinecap="round" />
//         <circle cx="49" cy="116" r="8" fill="var(--gold)" /><circle cx="130" cy="34" r="8" fill="var(--gold)" />
//         <circle cx="43" cy="40" r="8" fill="var(--gold)" /><circle cx="129" cy="122" r="8" fill="var(--gold)" />
//         <path d="m90 20 3 8 8 3-8 3-3 8-3-8-8-3 8-3Zm-47 91 2 5 5 2-5 2-2 5-2-5-5-2 5-2Zm90-55 2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill="var(--gold)" />
//       </svg>
//     );
//   }

//   if (theme === "wedding") {
//     return (
//       <svg className="event-illustration" viewBox="0 0 180 160" aria-hidden="true" focusable="false">
//         <path d="M28 66Q90 5 152 66" fill="none" stroke="currentColor" strokeWidth="4" />
//         <path d="M35 64h110M40 64v70m100-70v70M32 134h18m80 0h18" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
//         <path d="M50 54q40 18 80 0" fill="none" stroke="var(--gold)" strokeWidth="3" />
//         <path d="M59 57v15m21-10v18m20-18v18m21-23v15" stroke="var(--gold)" strokeWidth="2" />
//         <circle cx="59" cy="74" r="3" fill="var(--gold)" /><circle cx="80" cy="83" r="3" fill="var(--gold)" /><circle cx="100" cy="83" r="3" fill="var(--gold)" /><circle cx="121" cy="74" r="3" fill="var(--gold)" />
//         <path d="M57 64v70m66-70v70" stroke="var(--gold)" strokeWidth="2" strokeDasharray="3 5" />
//         <circle cx="76" cy="99" r="7" fill="var(--maroon)" /><circle cx="104" cy="99" r="7" fill="var(--gold)" />
//         <path d="M66 121q10-19 20 0m8 0q10-19 20 0" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
//         <path d="M90 132c-9-9-4-15 0-21 4 6 9 12 0 21Z" fill="var(--gold)" stroke="currentColor" strokeWidth="2" />
//         <path d="M66 143h48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
//       </svg>
//     );
//   }

//   return <span className="event-symbol">{symbol}</span>;
// }

function EventCard({ event, index }) {
  return (
    <Reveal className={`event-wrap ${event.theme}`}>
      <article className={`event-card ${index === 3 ? "grand-event" : ""}`}>
        <div className="event-art">
          <EventIllustration theme={event.theme} symbol={event.symbol} />
          <span className="event-art-label">
            {event.theme === "garba"
              ? "રાસ • ગરબા"
              : event.theme === "haldi"
                ? "હળદર"
                : event.theme === "wedding"
                  ? "સાત ફેરા"
                  : "શુભ આરંભ"}
          </span>
        </div>
        <div className="event-content">
          <div className="event-kicker">
            {event.day} <span>•</span> {event.dayTitle}
          </div>
          <h3>{event.name}</h3>
          <p>{event.description}</p>
          <div className="event-meta">
            <span>
              <CalendarDays size={15} />
              {event.date}
            </span>
            <span>
              <Clock3 size={15} />
              {event.time}
            </span>
            <span>
              <MapPin size={15} />
              {event.venue}
            </span>
          </div>
        </div>
        {index === 3 && (
          <div className="grand-stamp">
            THE
            <br />
            SACRED
            <br />
            UNION
          </div>
        )}
      </article>
    </Reveal>
  );
}

function Celebrations() {
  return (
    <section className="section celebrations" id="celebrations">
      <Reveal>
        <p className="eyebrow center">FOUR MOMENTS • TWO UNFORGETTABLE DAYS</p>
        <Ornament>Our Wedding Celebrations</Ornament>
        <p className="section-intro">
          Every ritual carries a blessing, every celebration makes a memory. We
          would be honoured to have you with us.
        </p>
      </Reveal>
      <div className="day-heading">
        <span>01</span>
        <div>
          <small>17 FEBRUARY 2027</small>
          <h3>Celebration of Traditions</h3>
        </div>
        <i></i>
      </div>
      <div className="events-grid">
        {wedding.events.slice(0, 3).map((e, i) => (
          <EventCard event={e} index={i} key={e.name} />
        ))}
      </div>
      <div className="day-heading second">
        <span>02</span>
        <div>
          <small>18 FEBRUARY 2027</small>
          <h3>Celebration of Love</h3>
        </div>
        <i></i>
      </div>
      <div className="events-grid day-two-events">
        {wedding.events.slice(3).map((e, i) => (
          <EventCard event={e} index={i + 3} key={e.name} />
        ))}
      </div>
    </section>
  );
}

function Countdown() {
  const time = useCountdown(wedding.weddingDate);
  return (
    <section className="countdown-section">
      <div className="countdown-inner">
        <p className="eyebrow">THE MOMENT WE HAVE BEEN WAITING FOR</p>
        <h2>
          Until <em>forever begins</em>
        </h2>
        <div className="countdown-grid">
          {Object.entries(time).map(([unit, value]) => (
            <div className="count-unit" key={unit}>
              <strong>{String(value).padStart(2, "0")}</strong>
              <span>{unit}</span>
            </div>
          ))}
        </div>
        <p className="countdown-date">{wedding.dateLabel}</p>
      </div>
    </section>
  );
}

function Venue() {
  const map = "https://maps.app.goo.gl/7BbPNwqQ93perL4A9";
  // const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.mapsQuery)}`;
  return (
    <section className="section venue-section" id="venue">
      <Reveal>
        <Ornament>Where we celebrate</Ornament>
        <div className="venue-card">
          <div className="venue-copy">
            <p className="eyebrow">A PLACE FOR BEAUTIFUL MEMORIES</p>
            <h2>{wedding.venue}</h2>
            <p className="venue-address">
              <MapPin size={17} />
              {wedding.address}
            </p>
            <a
              className="gold-button"
              href={map}
              target="_blank"
              rel="noreferrer"
            >
              Get Directions <ArrowUpRight size={16} />
            </a>
          </div>
          <a
            className="map-panel"
            href={map}
            target="_blank"
            rel="noreferrer"
            aria-label="Open venue in Google Maps"
          >
            <div className="map-lines"></div>
            <div className="map-pin">
              <MapPin size={24} />
              <span>
                CELEBRATE
                <br />
                WITH US
              </span>
            </div>
            <span className="map-open">OPEN IN MAPS ↗</span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Family() {
  return (
    <section className="family-section">
      <Reveal>
        <Flower2 className="family-flower" size={28} />
        <p className="eyebrow">YOUR BLESSINGS MEAN THE WORLD TO US</p>
        <h2>
          Come as guests,
          <br />
          <em>leave as family.</em>
        </h2>
        <p>
          Your presence and blessings will make our celebrations even more
          special. Join us as we create beautiful memories filled with love,
          laughter, music and togetherness.
        </p>
        <div className="family-details">
          <ul className="family-members" aria-label="Family members">
            <li>Paresh Dodiya</li>
            <li>Rina Dodiya</li>
            <li>Harshit Dodiya</li>
          </ul>
          <div className="family-business">
            <h3>Shree Chamundeshwari Electricals</h3>
            <a href="tel:+919374510292" aria-label="Call 9374510292">
              +91 93745 10292
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function RSVP() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    guests: "2",
    attendance: "Joyfully accept",
    message: "",
  });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const body = `Guest: ${form.name}%0AGuests: ${form.guests}%0AAttendance: ${form.attendance}%0AMessage: ${encodeURIComponent(form.message)}`;
    window.location.href = `mailto:?subject=${encodeURIComponent("Wedding RSVP - " + form.name)}&body=${body}`;
    setSent(true);
  };
  return (
    <section className="section rsvp-section" id="rsvp">
      <Reveal>
        <Ornament>Kindly grace us with your response</Ornament>
        <div className="rsvp-card">
          <div className="rsvp-intro">
            <span className="rsvp-flourish">❦</span>
            <h2>
              Will you join
              <br />
              <em>our celebration?</em>
            </h2>
            <p>We cannot wait to celebrate these precious moments with you.</p>
          </div>
          <form onSubmit={submit}>
            <label>
              Guest Name
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Your full name"
                required
              />
            </label>
            <div className="form-row">
              <label>
                Number of Guests
                <select name="guests" value={form.guests} onChange={update}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Attendance
                <select
                  name="attendance"
                  value={form.attendance}
                  onChange={update}
                >
                  <option>Joyfully accept</option>
                  <option>Regretfully decline</option>
                </select>
              </label>
            </div>
            <label>
              Message <span className="optional">(optional)</span>
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                placeholder="A blessing or a little note..."
                rows="3"
              />
            </label>
            <button className="gold-button submit-button" type="submit">
              Send RSVP <Send size={15} />
            </button>
            {sent && (
              <small className="form-note">
                Your email app should open with your RSVP details. Please send
                the email to confirm.
              </small>
            )}
          </form>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-art">
        <img src="/radhakrish.png" alt="Radha and Krishna illustration" />
      </div>
      <p className="small-blessing">॥ राधे राधे ॥</p>
      <h2>
        Two hearts, one beautiful journey,
        <br />
        <em>and a lifetime of togetherness.</em>
      </h2>
      <p>With love and blessings, we await your presence.</p>
      <div className="footer-names">
        {wedding.bride} <span>♥</span> {wedding.groom}
      </div>
      <small>MADE WITH LOVE • {wedding.dateLabel}</small>
    </footer>
  );
}

function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const [needsInteraction, setNeedsInteraction] = useState(false);
  const audioRef = React.useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;
    audio.play().then(() => {
      if (!cancelled) {
        setPlaying(true);
        setNeedsInteraction(false);
      }
    }).catch((error) => {
      if (cancelled) return;
      setPlaying(false);
      if (error.name === "NotAllowedError") {
        setNeedsInteraction(true);
      } else {
        console.error("Unable to start wedding music.", error);
      }
    });

    return () => {
      cancelled = true;
      audio.pause();
    };
  }, []);

  const toggle = async () => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
      setNeedsInteraction(false);
    } else {
      try {
        await audioRef.current.play();
        setPlaying(true);
        setNeedsInteraction(false);
      } catch (error) {
        setPlaying(false);
        if (error.name === "NotAllowedError") {
          setNeedsInteraction(true);
        } else {
          console.error("Unable to play wedding music.", error);
        }
      }
    }
  };
  return (
    <>
      <audio ref={audioRef} src="/music/mangalrangPiano.mp3" loop />
      <button
        className="music-toggle"
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
      >
        {playing ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>{playing ? "Music on" : needsInteraction ? "Tap for music" : "Music off"}</span>
      </button>
    </>
  );
}

export default function App() {
  useEffect(() => {
    const els = document.querySelectorAll('a[href^="#"]');
    const go = (e) => {
      const target = document.querySelector(
        e.currentTarget.getAttribute("href"),
      );
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    };
    els.forEach((el) => el.addEventListener("click", go));
    return () => els.forEach((el) => el.removeEventListener("click", go));
  }, []);
  return (
    <>
      <Header />
      <div className="petals" aria-hidden="true">
        {Array.from({ length: 13 }, (_, i) => (
          <i key={i} style={{ "--i": i }} />
        ))}
      </div>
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
    </>
  );
}
