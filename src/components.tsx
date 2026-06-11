import Link from "next/link";
import { properties } from "./data";

export function Header() {
  return <><div className="topbar">Private consultations available <span>(555) 014-7821</span></div><header className="header"><Link href="/" className="brand"><b>A</b><span>ALLIANCE<small>REALTORS</small></span></Link><nav><Link href="/properties">Properties</Link><Link href="/buy">Buy</Link><Link href="/sell">Sell</Link><Link href="/neighborhoods">Neighborhoods</Link><Link href="/about">About</Link></nav><Link href="/contact" className="btn small">Talk to an advisor</Link></header></>;
}

export function Footer() {
  return <footer><div className="footer-grid"><div><Link href="/" className="brand light"><b>A</b><span>ALLIANCE<small>REALTORS</small></span></Link><p>Considered guidance for exceptional real estate decisions.</p></div><div><h4>Explore</h4><Link href="/properties">Properties</Link><Link href="/neighborhoods">Neighborhoods</Link><Link href="/agents">Our agents</Link><Link href="/journal">Journal</Link></div><div><h4>Services</h4><Link href="/buy">Buy a home</Link><Link href="/sell">Sell with us</Link><Link href="/contact">Request a valuation</Link><Link href="/contact">Relocation</Link></div><div><h4>Visit</h4><p>125 Market Street<br/>Westbrook, CA 94016</p><p>hello@alliancerealtors.com<br/>(555) 014-7821</p></div></div><div className="fine"><span>© 2026 Alliance Realtors</span><span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · Equal Housing Opportunity</span></div></footer>;
}

export function PropertyCard({p}:{p:typeof properties[number]}) {
  return <Link href={`/properties/${p.slug}`} className="property-card"><div className="image-wrap"><img src={p.image} alt={`${p.address}, ${p.city}`}/><span className="pill">{p.type}</span></div><div className="property-info"><p className="eyebrow">{p.city}</p><h3>{p.address}</h3><div><strong>{p.price}</strong><span>{p.beds} Beds · {p.baths} Baths · {p.sqft} Sq Ft</span></div></div></Link>;
}

export function PageHero({eyebrow,title,text}:{eyebrow:string,title:string,text:string}) {
  return <section className="page-hero"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{text}</p></section>;
}

export function CTA() {
  return <section className="cta"><p className="eyebrow">Let&apos;s begin</p><h2>Your next move deserves<br/><em>the right alliance.</em></h2><p>Tell us what you&apos;re looking for. We&apos;ll bring market intelligence, discretion, and a clear plan.</p><Link href="/contact" className="btn cream">Start a conversation</Link></section>;
}
