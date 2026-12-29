'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { searchCatalogueItems } from '@/lib/catalogueSearch.mjs';
import styles from './Prototype.module.css';

type Mode = 'home' | 'catalogue' | 'product' | 'enquire';
const categories = [
  { name: 'Research & test', tag: 'POWER ELECTRONICS', count: 'Power supplies · Loads · Grid simulation', href: '/redesign-preview/catalogue' },
  { name: 'Environmental testing', tag: 'RELIABILITY', count: 'Temperature · Humidity · Vibration', href: '/redesign-preview/catalogue' },
  { name: 'Education & training', tag: 'LEARNING LABS', count: 'Engineering teaching systems', href: '/redesign-preview/catalogue' },
  { name: 'Power systems', tag: 'GRID & PROTECTION', count: 'Relay · Protection · Substation testing', href: '/redesign-preview/catalogue' },
  { name: 'Pilot plants', tag: 'PROCESS ENGINEERING', count: 'Applied process learning and research', href: '/redesign-preview/catalogue' },
  { name: 'Oil & gas', tag: 'INDUSTRIAL', count: 'Specialist hazardous-area equipment', href: '/redesign-preview/catalogue' },
];
const products = [
  { name: 'N75500 Series', model: 'NGI N75500', aliases: 'N75500 N75500 series regenerative grid simulator AC power source power amplifier', category: 'Power electronics', type: 'Regenerative grid simulator', href: '/redesign-preview/products/ngi-n75500', verified: true },
  { name: 'Battery simulators', model: 'NGI', aliases: 'battery simulator battery test', category: 'Power electronics', type: 'Battery test equipment', href: 'https://www.ngi-tech.com/Battery-simulators', verified: false },
  { name: 'DC electronic loads', model: 'NGI', aliases: 'DC electronic load programmable load', category: 'Power electronics', type: 'Electronic loads', href: 'https://www.ngi-tech.com/Dc-electronic-loads', verified: false },
  { name: 'Temperature & humidity chambers', model: 'Sanwood', aliases: 'temperature humidity chamber environmental', category: 'Environmental', type: 'Environmental chamber', href: 'https://www.sanwood.cc/Temperature-Humidity-Test-Chamber-pl577699.html', verified: false },
  { name: 'Relay & protection testing', model: 'Ponovo', aliases: 'relay protection IEC61850 primary injection', category: 'Power systems', type: 'Power system test equipment', href: 'https://www.ponovo.net/relay-and-protection-testing/', verified: false },
  { name: 'PLUGY systems', model: 'PEM', aliases: 'PLUGY education training power electronics', category: 'Education', type: 'Power electronics education', href: 'https://www.pemodule.com/plugy-system', verified: false },
];

export default function Prototype({ mode }: { mode: Mode }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All equipment');
  const [product, setProduct] = useState('NGI N75500 Series');
  const [sent, setSent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (mode === 'enquire') {
      const params = new URLSearchParams(window.location.search);
      const selected = params.get('product');
      if (selected) setProduct(selected);
    }
  }, [mode]);

  const filtered = useMemo(() => searchCatalogueItems(products, query, category), [query, category]);

  function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return <div className={styles.site}>
    <div className={styles.topline}>ENGINEERING EQUIPMENT & TECHNICAL SUPPORT <span>ABU DHABI, UNITED ARAB EMIRATES</span></div>
    <header className={styles.header}>
      <Link href="/redesign-preview" className={styles.brand} aria-label="Probetek preview home"><Image src="/probetek/logo.png" width={170} height={58} alt="Probetek Engineering" priority /></Link>
      <button className={styles.menuButton} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">☰</button>
      <nav className={menuOpen ? styles.navOpen : styles.nav} aria-label="Main navigation">
        <Link href="/redesign-preview">Home</Link><Link href="/redesign-preview/catalogue">Equipment</Link><Link href="/redesign-preview/solutions">Solutions</Link><Link href="/redesign-preview/services">Services</Link><Link href="/redesign-preview/company">About</Link><Link href="/redesign-preview/contact">Contact</Link>
        <Link className={styles.navCta} href="/redesign-preview/enquire">Talk to an engineer <span>↗</span></Link>
      </nav>
    </header>

    {mode === 'home' && <>
      <main>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><span className={styles.dot}></span> ENGINEERING SOLUTIONS · UAE</p>
            <h1>Test with confidence.<br/><em>Build with precision.</em></h1>
            <p className={styles.lead}>Specialist equipment for research, power testing and technical education — backed by practical engineering support in the UAE.</p>
            <div className={styles.actions}><Link className={styles.primary} href="/redesign-preview/catalogue">Explore equipment <span>→</span></Link><Link className={styles.secondary} href="/redesign-preview/enquire">Discuss your application</Link></div>
            <div className={styles.heroFoot}><span>01 / EQUIPMENT SELECTION</span><span>02 / SYSTEM INTEGRATION</span><span>03 / LOCAL SUPPORT</span></div>
          </div>
          <div className={styles.heroVisual}><Image src="/probetek/home/ngi-grid-simulator.webp" alt="NGI N75500 regenerative grid simulator equipment" fill priority sizes="(max-width: 800px) 100vw, 52vw" style={{objectFit:'contain'}}/><div className={styles.imageLabel}><span>FEATURED TECHNOLOGY</span><strong>NGI N75500 Series</strong><small>Regenerative grid simulation</small></div><div className={styles.visualIndex}>PTK / 001</div></div>
        </section>
        <section className={styles.trustStrip}><div><strong>UAE-based</strong><span>Local engineering contact</span></div><div><strong>Specialist portfolio</strong><span>Research, testing & education</span></div><div><strong>Application-led</strong><span>Start with your test requirement</span></div></section>
        <section className={styles.partnerStrip} aria-label="Technology partners">
          <p className={styles.eyebrow}>TECHNOLOGY PARTNERS / EXISTING SITE BRAND ASSETS</p>
          <div className={styles.partnerLogos}>
            <div><Image src="/probetek/partners/ngi.webp" alt="NGI Technologies" width={112} height={48} /></div>
            <div><Image src="/probetek/partners/pemodule.png" alt="PEModule" width={112} height={48} /></div>
            <div><Image src="/probetek/partners/edibon.png" alt="EDIBON" width={112} height={48} /></div>
            <div><Image src="/probetek/partners/ponovo.png" alt="PONOVO" width={112} height={48} /></div>
            <div><Image src="/probetek/partners/sanwood.png" alt="Sanwood" width={112} height={48} /></div>
            <div><Image src="/probetek/partners/clampco.png" alt="Clampco Sistemi" width={112} height={48} /></div>
          </div>
        </section>
        <section className={styles.section}>
          <div className={styles.sectionHead}><div><p className={styles.eyebrow}>FIND THE RIGHT SYSTEM</p><h2>Equipment for the work<br/>you need to do.</h2></div><Link className={styles.textLink} href="/redesign-preview/catalogue">View full catalogue ↗</Link></div>
          <div className={styles.categoryGrid}>{categories.map((c,i)=><Link href="/redesign-preview/catalogue" className={styles.categoryCard} key={c.name}><span className={styles.cardNo}>0{i+1} / {c.tag}</span><h3>{c.name}</h3><p>{c.count}</p><span className={styles.cardArrow}>↗</span></Link>)}</div>
        </section>
        <section className={styles.featureBand}><div><p className={styles.eyebrow}>FEATURED EQUIPMENT / NGI TECHNOLOGIES</p><h2>Regenerative grid simulation.<br/>Made practical.</h2><p>Explore the N75500 Series for programmable AC/DC grid simulation, four-quadrant operation and regenerative energy feedback.</p><Link className={styles.primary} href="/redesign-preview/products/ngi-n75500">Explore N75500 <span>→</span></Link></div><div className={styles.featureStat}><strong>25 kVA</strong><span>Maximum stated series output</span><small>Manufacturer-published series specification</small></div></section>
        <section className={styles.section + ' ' + styles.supportSection}><div><p className={styles.eyebrow}>MORE THAN EQUIPMENT SUPPLY</p><h2>Engineering support<br/>that stays in the picture.</h2></div><div className={styles.supportSteps}><article><b>01</b><div><h3>Understand the application</h3><p>Share what you need to measure, validate, teach or operate.</p></div></article><article><b>02</b><div><h3>Identify the right fit</h3><p>Compare relevant equipment, configurations and manufacturer information.</p></div></article><article><b>03</b><div><h3>Plan the next step</h3><p>Discuss integration, installation, commissioning and ongoing support.</p></div></article></div></section>
        <section className={styles.cta}><div><p className={styles.eyebrow}>HAVE A TEST REQUIREMENT?</p><h2>Start with the question.<br/>We’ll help with the equipment.</h2></div><Link className={styles.primary} href="/redesign-preview/enquire">Talk to Probetek <span>→</span></Link></section>
      </main>
    </>}

    {mode === 'catalogue' && <main className={styles.inner}>
      <div className={styles.breadcrumb}>Home / <strong>Equipment catalogue</strong></div>
      <p className={styles.eyebrow}>PRODUCT DISCOVERY / UAE</p><h1 className={styles.pageTitle}>Find equipment<br/><em>for your application.</em></h1>
      <p className={styles.lead}>Search by model, manufacturer, equipment type or application. Manufacturer links open in a new tab.</p>
      <div className={styles.searchPanel}><label htmlFor="catalogue-search">Search the equipment catalogue</label><input id="catalogue-search" type="search" placeholder="Try “N75500”, “battery simulator” or “environmental chamber”" value={query} onChange={e=>setQuery(e.target.value)}/><div className={styles.filterRow}><label htmlFor="category-filter">Filter by category</label><select id="category-filter" value={category} onChange={e=>setCategory(e.target.value)}><option>All equipment</option><option>Power electronics</option><option>Environmental</option><option>Power systems</option><option>Education</option></select><span className={styles.resultCount}>{filtered.length} results</span></div></div>
      <div className={styles.resultsGrid}>{filtered.map(item=><article className={styles.productCard} key={item.name}><div className={styles.productThumb}>{item.verified ? <Image src="/probetek/home/ngi-grid-simulator.webp" alt="NGI N75500 Series equipment" fill sizes="(max-width:700px) 90vw, 30vw" style={{objectFit:'contain'}}/> : <span className={styles.thumbMark}>PTK / EQUIPMENT</span>}</div><div className={styles.productBody}><span className={styles.productCategory}>{item.category} / {item.model}</span><h2>{item.name}</h2><p>{item.type}</p><div className={styles.productLinks}>{item.verified ? <Link href={item.href}>View product details ↗</Link> : <a href={item.href} target="_blank" rel="noopener noreferrer">Manufacturer website ↗ <small>External link</small></a>}<Link href={'/redesign-preview/enquire?product='+encodeURIComponent(item.model+' '+item.name)}>Request a quote →</Link></div></div></article>)}</div>
      {filtered.length===0 && <div className={styles.empty}><strong>No matching equipment found.</strong><p>Try a model number, a broader equipment type or clear the category filter.</p><button onClick={()=>{setQuery('');setCategory('All equipment')}}>Clear search and filters</button></div>}
      <p className={styles.disclaimer}>Catalogue note: only the N75500 model has a dedicated verified product profile in this prototype. Other entries are category-level discovery links; confirm exact models and configurations with the manufacturer.</p>
    </main>}

    {mode === 'product' && <main className={styles.inner}>
      <div className={styles.breadcrumb}><Link href="/redesign-preview">Home</Link> / <Link href="/redesign-preview/catalogue">Equipment</Link> / <strong>NGI N75500 Series</strong></div>
      <div className={styles.productHero}><div><p className={styles.eyebrow}>NGI TECHNOLOGIES / AC POWER SOURCE</p><h1 className={styles.pageTitle}>N75500 Series<br/><em>Regenerative grid simulator.</em></h1><p className={styles.lead}>A programmable grid simulator with four-quadrant operation and regenerative power feedback for demanding power-electronics test environments.</p><div className={styles.actions}><Link className={styles.primary} href="/redesign-preview/enquire?product=NGI%20N75500%20Series">Request a quotation <span>→</span></Link><a className={styles.secondary} href="https://www.ngi-tech.com/Power-grid-simulator/n75500-series-high-performance-regenerative-grid-simulator" target="_blank" rel="noopener noreferrer">Manufacturer product page ↗</a></div></div><div className={styles.productImage}><Image src="/probetek/home/ngi-grid-simulator.webp" alt="NGI N75500 Series regenerative grid simulator" fill sizes="(max-width:800px) 100vw, 45vw" style={{objectFit:'contain'}}/></div></div>
      <div className={styles.specGrid}><div><span>MAX. SERIES OUTPUT</span><strong>25 kVA</strong><small>Manufacturer-stated series capability</small></div><div><span>OUTPUT VOLTAGE</span><strong>0–350 V</strong><small>Line-to-neutral</small></div><div><span>FREQUENCY</span><strong>1–500 Hz</strong><small>Adjustable output frequency</small></div><div><span>HARMONICS</span><strong>Up to 50th</strong><small>Simulation and analysis</small></div></div>
      <section className={styles.detailSection}><p className={styles.eyebrow}>DESIGNED FOR COMPLEX GRID CONDITIONS</p><h2>Test beyond the ideal waveform.</h2><div className={styles.detailGrid}><article><h3>Four-quadrant operation</h3><p>Simulate bidirectional power exchange between the grid and the device under test.</p></article><article><h3>Regenerative feedback</h3><p>Energy absorbed from the device under test can be fed back to the local grid. Manufacturer states regenerative efficiency up to 90%.</p></article><article><h3>Flexible output modes</h3><p>Supports single-phase, three-phase, reverse-phase and split-phase configurations, subject to model configuration.</p></article><article><h3>Programmable waveforms</h3><p>Harmonic and inter-harmonic waveform synthesis, programmable output impedance and grid-disturbance simulation.</p></article></div></section>
      <section className={styles.applications}><p className={styles.eyebrow}>APPLICATION AREAS / MANUFACTURER REFERENCE</p><div className={styles.pills}><span>PV inverters</span><span>Energy storage systems</span><span>EV charging & OBC</span><span>Power conversion systems</span><span>UPS & power electronics</span><span>Research laboratories</span></div></section>
      <div className={styles.sourceNote}><strong>Technical source</strong><p>Specifications above are transcribed from NGI’s published N75500 Series product page. Confirm exact model configuration, ratings and applicable test standards against the current datasheet before procurement.</p><a href="https://www.ngi-tech.com/Power-grid-simulator/n75500-series-high-performance-regenerative-grid-simulator" target="_blank" rel="noopener noreferrer">NGI official product page ↗ <small>External manufacturer link</small></a></div>
    </main>}

    {mode === 'enquire' && <main className={styles.inner}>
      <div className={styles.breadcrumb}><Link href="/redesign-preview">Home</Link> / <strong>Product enquiry</strong></div>
      <div className={styles.enquiryLayout}><div><p className={styles.eyebrow}>TALK TO OUR ENGINEERING TEAM</p><h1 className={styles.pageTitle}>Tell us what<br/><em>you’re working on.</em></h1><p className={styles.lead}>Share the equipment or application you have in mind. This prototype form is a safe demonstration and will not send or store an enquiry.</p><div className={styles.contactAside}><strong>Probetek Engineering</strong><span>Office M2, Building 10, Al Nahyan Camp Tower, Abu Dhabi, UAE</span><a href="mailto:info@probetek.ae">info@probetek.ae</a><a href="tel:+971585823253">+971 58 582 3253</a></div></div>
      <form className={styles.form} onSubmit={submitDemo}>
        <div className={styles.demoBanner}>DEMO MODE · No data is transmitted</div>
        {sent ? <div className={styles.success} role="status"><strong>Demo enquiry captured locally.</strong><p>No message was sent. The live contact form remains unchanged; this preview is not connected to Supabase.</p><button type="button" onClick={()=>setSent(false)}>Edit enquiry</button></div> : <>
          <label htmlFor="enquiry-product">Equipment of interest</label><input id="enquiry-product" value={product} onChange={e=>setProduct(e.target.value)} required maxLength={200}/>
          <div className={styles.formRow}><div><label htmlFor="enquiry-name">Name</label><input id="enquiry-name" name="name" autoComplete="name" required maxLength={120} placeholder="Full name"/></div><div><label htmlFor="enquiry-email">Email</label><input id="enquiry-email" type="email" name="email" autoComplete="email" required maxLength={254} placeholder="name@organisation.com"/></div></div>
          <label htmlFor="enquiry-subject">Subject</label><input id="enquiry-subject" name="subject" value={`Product enquiry — ${product}`} required maxLength={200}/>
          <label htmlFor="enquiry-message">Application / technical requirements</label><textarea id="enquiry-message" name="message" rows={5} required maxLength={10000} placeholder="What are you looking to test, measure or validate?"/>
          <div className={styles.honeypot} aria-hidden="true"><label htmlFor="enquiry-website">Leave this field empty</label><input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off"/></div>
          <p className={styles.privacyCopy}>We use your details to respond to your enquiry and manage related business correspondence. See our <a href="/privacy-policy">Privacy Policy</a>.</p>
          <label className={styles.consent}><input type="checkbox"/> <span>Optional: I would like to receive future product news and updates from Probetek Engineering. I can unsubscribe at any time.</span></label>
          <button className={styles.primary + ' ' + styles.submit} type="submit">Preview enquiry submission →</button>
        </>}
      </form></div>
    </main>}

    <footer className={styles.footer}><div className={styles.footerBrand}><Image src="/probetek/logo.png" width={145} height={50} alt="Probetek Engineering"/><p>Specialist technology.<br/>Practical engineering support.<br/>Here in the UAE.</p></div><div><strong>Explore</strong><Link href="/redesign-preview/catalogue">Equipment catalogue</Link><Link href="/redesign-preview/services">Engineering services</Link><Link href="/redesign-preview/company">About Probetek</Link></div><div><strong>Contact</strong><span>Abu Dhabi, UAE</span><a href="mailto:info@probetek.ae">info@probetek.ae</a><a href="tel:+971585823253">+971 58 582 3253</a></div><div className={styles.footerBottom}>© Probetek Engineering · Preview environment · Not connected to live enquiry processing</div></footer>
    <a className={styles.floating} href="https://wa.me/971585823253" target="_blank" rel="noopener noreferrer" aria-label="Contact Probetek on WhatsApp">↗</a>
  </div>;
}
