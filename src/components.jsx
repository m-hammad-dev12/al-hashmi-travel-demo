import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from 'framer-motion'
import {
  BriefcaseBusiness, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight,
  Clock, Compass, Facebook, Globe2, Headset, Instagram, Landmark, Linkedin, Mail, Map, MapPin,
  Menu, MessageCircle, Mountain, Phone, Plane, Plus, Quote, ReceiptText, Settings2, UserRound, Users, X,
} from 'lucide-react'
import {
  assurances, company, domestic, faqs, gallery, image, international, mapEmbed, mapUrl, navigation,
  packages, reviews, services, team, travelTypes, whatsapp, ziyarat,
} from './content'

const icons = { plane: Plane, landmark: Landmark, compass: Compass, globe: Globe2, mountain: Mountain,
  map: Map, receipt: ReceiptText, support: Headset, settings: Settings2, briefcase: BriefcaseBusiness }
const social = [
  ['Facebook', Facebook, 'https://www.facebook.com/AlHashmiPakistan'],
  ['Instagram', Instagram, 'https://www.instagram.com/alhashmi.pakistan/'],
  ['LinkedIn', Linkedin, 'https://www.linkedin.com/company/al-hashmi-travel-tours/'],
]
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Karachi', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())

export function Button({ children, href, className = '', ...props }) {
  return href
    ? <a className={'button ' + className} href={href} {...props}>{children}</a>
    : <button className={'button ' + className} type="button" {...props}>{children}</button>
}

function Brand({ footer = false }) {
  return <a className={'brand' + (footer ? ' brand-footer' : '')} href="#home" aria-label={company.name + ' home'}>
    <img src={image('logo')} alt="" width="145" height="54" />
  </a>
}

export function Navigation({ onPlan }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const close = () => setOpen(false)
  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) { close(); toggle.current?.focus() }
  }}>
    <div className="topbar"><div className="shell topbar-inner">
      <span><MapPin size={14} /> Blue Area, Islamabad, Pakistan</span>
      <div><span><Clock size={14} /> {company.hours}</span><a href={'tel:' + company.tel}><Phone size={14} /> {company.phone}</a></div>
    </div></div>
    <div className="shell nav-row">
      <Brand />
      <span className="demo-label">Redesign demo</span>
      <nav aria-label="Main navigation" id="site-navigation" className={open ? 'nav-links is-open' : 'nav-links'}>
        {navigation.map(([label, id]) => <a key={id} href={'#' + id} onClick={close}>{label}</a>)}
        <Button className="gold nav-mobile-cta" onClick={() => { close(); onPlan() }}>Plan Your Trip</Button>
      </nav>
      <Button className="nav-cta gold" onClick={onPlan}>Plan Your Trip</Button>
      <button type="button" className="icon-btn menu-toggle" ref={toggle} aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </div>
  </header>
}

function SelectType({ id, value, defaultValue, onChange, required = true }) {
  return <span className="select-wrap"><select name="type" id={id} value={value} defaultValue={defaultValue} onChange={onChange} required={required}>
    <option value="">Select type</option>
    {travelTypes.map(type => <option key={type}>{type}</option>)}
  </select><ChevronDown size={17} aria-hidden="true" /></span>
}

export function Hero({ onPlan }) {
  function handleSubmit(event) {
    event.preventDefault()
    const fields = Object.fromEntries(new FormData(event.currentTarget))
    onPlan({ destination: fields.destination.trim(), type: fields.type, date: fields.date, travelers: fields.travelers })
  }
  return <section id="home" className="hero" aria-labelledby="hero-heading">
    <div className="hero-photo">
      <img className="hero-img" src={image('hero')} alt="" fetchPriority="high" width="1920" height="1080" />
      <div className="hero-shade" />
      <div className="shell hero-content">
        <p className="eyebrow gold-text">Trusted Guidance. Exceptional Journeys.</p>
        <h1 id="hero-heading">Your Journey<br className="hero-break" /> Begins With <em>Trust.</em></h1>
        <p className="hero-copy">Discover unforgettable journeys with Al Hashmi Travel &amp; Tours. From sacred pilgrimages to international adventures, we make every journey comfortable and memorable.</p>
        <div className="actions"><Button href="#services" className="gold">Explore Our Services</Button><Button className="outline-white" onClick={() => onPlan()}>Plan Your Journey</Button></div>
      </div>
    </div>
    <div className="shell planner-wrap">
      <form className="planner" aria-label="Plan your journey" onSubmit={handleSubmit}>
        <label><span><MapPin size={17} /> Destination</span><input name="destination" placeholder="Where to?" required pattern=".*\S.*" maxLength={100} /></label>
        <label htmlFor="planner-type"><span><Compass size={17} /> Travel Type</span><SelectType id="planner-type" defaultValue="" /></label>
        <label><span><CalendarDays size={17} /> Departure Date</span><input name="date" type="date" min={today()} required /></label>
        <label><span><Users size={17} /> Travelers</span><input name="travelers" aria-label="Number of travelers" type="number" min="1" max="500" defaultValue="1" required /></label>
        <Button className="gold planner-button" type="submit">Search / Inquire</Button>
      </form>
    </div>
  </section>
}

function Counter({ number, suffix, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reducedMotion = useReducedMotion()
  const [value, setValue] = useState(number)
  useEffect(() => {
    if (!inView || reducedMotion) return
    const controls = animate(0, number, { duration: .75, onUpdate: next => setValue(Math.round(next)) })
    return () => controls.stop()
  }, [inView, number, reducedMotion])
  return <div ref={ref} className="stat">
    <strong aria-hidden="true">{value}{suffix}</strong>
    <strong className="sr-only">{number}{suffix}</strong>
    <span>{label}</span>
  </div>
}
export function Statistics() {
  return <section className="statistics" aria-label="Al Hashmi Travel & Tours in numbers">
    <div className="shell stat-grid"><Counter number={10} suffix="K+" label="Happy Clients" /><Counter number={30} suffix="+" label="Destinations" /><Counter number={20} suffix="+" label="Years of Experience" /></div>
  </section>
}

const Photo = ({ name, alt = '', eager = false, ...props }) =>
  <img src={image(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...props} />
export function Heading({ label, title, intro, centered = false }) {
  return <div className={'section-heading' + (centered ? ' centered' : '')}>
    {label && <p className="eyebrow">{label}</p>}
    <h2>{title}</h2>
    {intro && <p className="section-intro">{intro}</p>}
  </div>
}

export function About() {
  return <section className="section shell split" id="about">
    <figure className="editorial-photo"><Photo name="about" alt="A private jet on a runway at sunset" /></figure>
    <div>
      <Heading label="About Al Hashmi" title={<>An Islamabad team.<br /> A world of journeys.</>} />
      <p>Al Hashmi Travel &amp; Tours is an Islamabad-based travel agency dedicated to providing reliable, comfortable, and personalized travel experiences. We specialize in airline ticketing, Umrah packages, Iran and Iraq Ziyarat, domestic tourism, and international travel.</p>
      <dl className="about-values">
        <div><dt>Our mission</dt><dd>Make travel easier to plan, with practical guidance for each stage of the journey.</dd></div>
        <div><dt>Our commitment</dt><dd>Explain your options clearly, confirm costs with you, and stay available when plans change.</dd></div>
      </dl>
      <Button href="#why" className="outline">Learn More</Button>
    </div>
  </section>
}

export function Services({ onExplore }) {
  return <section className="section light-section" id="services"><div className="shell">
    <Heading label="Our Services" title={<>Travel, <em>planned with care.</em></>} intro="Arrange a flight, plan a pilgrimage, or build a tour around your own itinerary." />
    <div className="service-grid">
      {services.map(service => {
        const Icon = icons[service.icon]
        return <article className="service-card" key={service.title}>
          <div className="service-photo"><Photo name={service.img} /></div>
          <div className="service-body"><span className="service-icon"><Icon size={22} /></span><h3>{service.title}</h3><p>{service.description}</p>
            <Button href={service.section ? '#' + service.section : undefined} className="text-button" onClick={service.section ? undefined : () => onExplore(service)}
              aria-label={'Explore ' + service.title}>Explore More</Button>
          </div>
        </article>
      })}
    </div>
  </div></section>
}

export function Packages({ onPlan }) {
  return <section className="section dark-section" id="umrah"><div className="shell">
    <Heading label="Umrah Packages" title={<>Plan your <em>sacred journey.</em></>} intro="Choose a starting point for your Umrah itinerary. We’ll confirm hotels, transport, and support options for your dates." centered />
    <div className="package-grid">
      {packages.map(item => <article className={'package-card' + (item.featured ? ' featured' : '')} key={item.name}>
        {item.featured && <span className="package-featured">Featured Package</span>}
        <h3>{item.name}</h3><p className="starting">Starting From</p>
        <p className="price"><span>${item.price}</span> <small>USD</small></p>
        <ul>{item.features.map(feature => <li key={feature}><Check size={18} />{feature}</li>)}</ul>
        <Button className={item.featured ? 'gold' : 'outline-white'} onClick={() => onPlan({ type: travelTypes[1], destination: 'Makkah & Madinah', subject: item.name + ' Umrah package' })}>Inquiry Now</Button>
      </article>)}
    </div>
    <p className="package-note"><strong>Prices Subject to Availability.</strong> Confirm final pricing and inclusions with the travel team.</p>
  </div></section>
}

export function DestinationCard({ item, label, onExplore }) {
  return <article className="destination-card">
    <div className="destination-photo"><Photo name={item.img} /></div>
    <div className="destination-content"><p className="eyebrow"><MapPin size={14} /> {item.region}</p>
      <h3>{item.title}</h3><p>{item.description}</p>
      <Button className="text-button" onClick={() => onExplore(item)} aria-label={label + ' – ' + item.title}>{label}</Button>
    </div>
  </article>
}

export function DestinationSection({ isDomestic = false, onExplore, onPlan }) {
  const items = isDomestic ? domestic : international
  const type = isDomestic ? travelTypes[4] : travelTypes[3]
  return <section className={'section' + (isDomestic ? ' light-section' : '')} id={isDomestic ? 'domestic' : 'international'}><div className="shell">
    <Heading label={isDomestic ? 'Pakistan Domestic Tours' : 'International Tours'}
      title={isDomestic ? <>Discover <em>northern Pakistan.</em></> : <>Find your next <em>destination.</em></>}
      intro={isDomestic ? 'Explore mountain valleys, highland lakes, and scenic routes with a trip tailored to your group.' : 'Start with a city break or create a flexible route through the UK and Europe.'} />
    <div className="destination-grid">{items.map(item => <DestinationCard key={item.title} item={item} label={isDomestic ? 'Inquire About This Tour' : 'Explore Destination'} onExplore={isDomestic
      ? () => onPlan({ type, destination: item.title, subject: item.title })
      : () => onExplore({ ...item, type })} />)}</div>
  </div></section>
}

export function Ziyarat({ onExplore, onPlan }) {
  return <section className="section ziyarat-section" id="ziyarat"><div className="shell split">
    <figure className="editorial-photo ziyarat-photo"><Photo name="ziyaratFeature" alt="The Imam Hussain Shrine in Karbala, Iraq" /><figcaption>Karbala, Iraq</figcaption></figure>
    <div><Heading label="Iran & Iraq Ziyarat" title={<>Pilgrimage <em>with personal guidance.</em></>} />
      <p>Plan an Iraq itinerary, an Iran itinerary, or a combined pilgrimage. We can help with documentation, accommodation near key sites, airport transfers, and intercity transport. Dates and arrangements are confirmed in your quote.</p>
      <div className="pilgrimage-links">{ziyarat.map(place => <button type="button" key={place.title} onClick={() => onExplore({ ...place, type: travelTypes[2] })}>
        <MapPin size={17} /><span>{place.title}<small>{place.region}</small></span><ChevronRight size={16} />
      </button>)}</div>
      <Button className="navy" onClick={() => onPlan({ type: travelTypes[2], subject: 'Ziyarat package' })}>Inquire About Ziyarat</Button>
    </div>
  </div></section>
}

export function WhyChooseUs() {
  return <section className="section light-section" id="why"><div className="shell">
    <Heading label="Why Choose Us" title={<>Planning you can <em>rely on.</em></>} />
    <div className="why-grid">{assurances.map(([icon, title, copy]) => {
      const Icon = icons[icon]
      return <article key={title}><Icon size={25} /><div><h3>{title}</h3><p>{copy}</p></div></article>
    })}</div>
  </div></section>
}

export function Team() {
  return <section className="section shell" id="team">
    <Heading label="Our Team" title={<>Meet your <em>travel team.</em></>} intro="Speak with the people who coordinate reservations, documentation, and itineraries in Islamabad." />
    <div className="team-grid">{team.map(([name, role, img]) =>
      <article key={name} className="team-card">
        <div className="team-photo">{img ? <Photo name={img} /> : <UserRound size={58} strokeWidth={1} aria-hidden="true" />}</div>
        <div><h3>{name}</h3><p>{role}</p></div>
      </article>)}</div>
  </section>
}

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const reduceMotion = useReducedMotion()
  const [text, person, service] = reviews[index]
  const move = (amount) => setIndex((current) => (current + amount + reviews.length) % reviews.length)
  return <section className="section testimonial-section" id="testimonials"><div className="shell testimonial-layout">
    <Heading label="Testimonials" title={<>What our <em>travelers say.</em></>} intro="Excerpts from reviews published on the company website." />
    <div className="review-panel" aria-roledescription="carousel" aria-label="Customer testimonials">
      <Quote className="quote-icon" size={33} aria-hidden="true" />
      <div className="review-copy" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure key={index} initial={{ opacity: 0, y: reduceMotion ? 0 : 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .18 }}>
            <blockquote>“{text}”</blockquote><figcaption><strong>{person}</strong><span>{service}</span></figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>
      <div className="review-controls">
        <button type="button" className="icon-btn" aria-label="Previous review" onClick={() => move(-1)}><ChevronLeft size={20} /></button>
        {reviews.map((review, i) => <button key={review[1]} type="button" className="review-dot" aria-label={'Review by ' + review[1]} aria-current={index === i} onClick={() => setIndex(i)} />)}
        <button type="button" className="icon-btn" aria-label="Next review" onClick={() => move(1)}><ChevronRight size={20} /></button>
      </div>
    </div>
  </div></section>
}

export function Gallery({ onOpen }) {
  return <section className="section shell" id="gallery">
    <Heading label="Travel Gallery" title={<>A closer look <em>at the journey.</em></>} />
    <div className="gallery-grid">{gallery.map(([label, img], index) =>
      <button type="button" key={label} onClick={() => onOpen(index)} aria-label={'View photo: ' + label}>
        <Photo name={img} /><span>{label}<Plus size={19} /></span>
      </button>)}</div>
  </section>
}

export function Faq() {
  const [open, setOpen] = useState(null)
  return <section className="section light-section" id="faq"><div className="shell faq-layout">
    <Heading label="Frequently Asked Questions" title={<>Before you <em>travel.</em></>} />
    <div>{faqs.map(([question, answer], i) => <div className="faq" key={question}>
      <h3><button type="button" aria-expanded={i === open} aria-controls={'faq-answer-' + i} onClick={() => setOpen(i === open ? null : i)}>{question}<Plus size={19} /></button></h3>
      <div id={'faq-answer-' + i} hidden={i !== open}><p>{answer}</p></div>
    </div>)}</div>
  </div></section>
}

export function Footer({ onPlan }) {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-grid">
      <div><Brand footer /><p>{company.tagline} Flights, pilgrimages, and tailored tours from Islamabad.</p>
        <div className="socials">{social.map(([label, Icon, url]) => <a key={label} aria-label={label} href={url} target="_blank" rel="noopener noreferrer"><Icon size={18} /></a>)}</div>
      </div>
      <div><h2>Explore</h2><ul>{[['About Us', 'about'], ['Our Team', 'team'], ['Travel Gallery', 'gallery'], ['FAQ', 'faq'], ['Contact Us', 'contact']].map(([label, id]) => <li key={id}><a href={'#' + id}>{label}</a></li>)}</ul></div>
      <div><h2>Travel Services</h2><ul>{services.map(service =>
        <li key={service.title}>{service.section ? <a href={'#' + service.section}>{service.title}</a> : <button type="button" onClick={() => onPlan({ type: service.title })}>{service.title}</button>}</li>)}</ul></div>
      <div><h2>Visit Us</h2><address>{company.address}</address><ul><li><a href={'tel:' + company.tel}>{company.phone}</a></li><li><a href={'mailto:' + company.email}>{company.email}</a></li><li>{company.hours}</li></ul></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p><a href="./image-credits.html">Image credits</a></div>
  </div></footer>
}

const emptyForm = { name: '', email: '', phone: '', destination: '', type: '', message: '' }

export function Contact({ inquiry }) {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [draft, setDraft] = useState('')
  const result = useRef(null)
  useEffect(() => {
    if (!inquiry) return
    const { destination, type, subject, date, travelers } = inquiry
    const details = [subject && 'Interested in ' + subject, date && 'Preferred departure: ' + date, travelers && 'Travelers: ' + travelers].filter(Boolean).join('\n')
    setForm(previous => ({ ...previous, destination: destination ?? previous.destination, type: type ?? previous.type, message: details || previous.message }))
    setErrors({})
    setDraft('')
  }, [inquiry])
  function change(event) {
    const { name, value } = event.target
    setForm(previous => ({ ...previous, [name]: value }))
    setErrors(previous => ({ ...previous, [name]: '' }))
    setDraft('')
  }
  function submit(event) {
    event.preventDefault()
    const next = {}
    if (form.name.trim().length < 2) next.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.'
    if (!/^\+?[\d\s().-]+$/.test(form.phone.trim()) || !/^\d{7,15}$/.test(form.phone.replace(/\D/g, ''))) next.phone = 'Enter a valid phone number with area or country code.'
    if (!form.destination.trim()) next.destination = 'Enter your destination.'
    if (!travelTypes.includes(form.type)) next.type = 'Select a travel type.'
    if (form.message.trim().length < 8) next.message = 'Enter at least 8 characters about your trip.'
    setErrors(next)
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.getElementById('contact-' + Object.keys(next)[0])?.focus())
      return
    }
    const message = ['Hello Al Hashmi Travel & Tours, I’d like a travel quote.', '', 'Name: ' + form.name.trim(),
      'Email: ' + form.email.trim(), 'Phone: ' + form.phone.trim(), 'Destination: ' + form.destination.trim(),
      'Travel type: ' + form.type, '', form.message.trim()].join('\n')
    setDraft(whatsapp(message))
    requestAnimationFrame(() => result.current?.focus())
  }
  const fields = [
    ['name', 'Full Name', 'text', 'name', 'Your full name', 100],
    ['email', 'Email Address', 'email', 'email', 'you@example.com', 120],
    ['phone', 'Phone Number', 'tel', 'tel', '+92 300 0000000', 30],
    ['destination', 'Travel Destination', 'text', 'off', 'Where would you like to go?', 120],
  ]
  const errorProps = name => ({ 'aria-invalid': !!errors[name], 'aria-describedby': errors[name] ? 'error-' + name : undefined })
  const errorText = name => errors[name] && <span id={'error-' + name} className="field-error">{errors[name]}</span>
  return <section className="section shell" id="contact">
    <Heading label="Contact Us" title={<>Let’s plan <em>your next journey.</em></>} intro="Share your plans with our Islamabad team to get options and a personalized quote." />
    <div className="contact-grid">
      <div className="contact-info">
        <h3>Al Hashmi Travel &amp; Tours</h3>
        <ul className="contact-list">
          <li><MapPin size={21} /><a href={mapUrl} target="_blank" rel="noopener noreferrer">{company.address}</a></li>
          <li><Clock size={21} /><span>{company.hours}</span></li>
          <li><Phone size={20} /><a href={'tel:' + company.tel}>{company.phone}</a></li>
          <li><Mail size={20} /><a href={'mailto:' + company.email}>{company.email}</a></li>
        </ul>
        <div className="contact-actions">
          <Button className="gold" href={whatsapp()} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> WhatsApp</Button>
          <Button className="outline-white" href={'tel:' + company.tel}>Call</Button>
          <Button className="outline-white" href={'mailto:' + company.email}>Email</Button>
        </div>
        <iframe title="Google Maps – Al Hashmi Travel & Tours, Islamabad" src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        <a className="map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">Open directions in Google Maps</a>
      </div>
      <form className="contact-form" noValidate onSubmit={submit} aria-label="Travel inquiry">
        <h3>Request a travel quote</h3>
        <p className="form-note">This demo prepares a WhatsApp draft for you to review before sending.</p>
        <div className="form-grid">
          {fields.map(([name, label, type, autoComplete, placeholder, maxLength]) => <label key={name} htmlFor={'contact-' + name}>{label}
            <input id={'contact-' + name} name={name} type={type} autoComplete={autoComplete} placeholder={placeholder} maxLength={maxLength} required value={form[name]} onChange={change} {...errorProps(name)} />
            {errorText(name)}
          </label>)}
          <label className="full-field" htmlFor="contact-type">Travel Type
            <span className="select-wrap"><select id="contact-type" name="type" required value={form.type} onChange={change} {...errorProps('type')}>
              <option value="">Select type</option>{travelTypes.map(type => <option key={type}>{type}</option>)}
            </select><ChevronDown size={17} aria-hidden="true" /></span>{errorText('type')}
          </label>
          <label className="full-field" htmlFor="contact-message">Message<textarea id="contact-message" name="message" maxLength={1500} rows={4} placeholder="Tell us your preferred dates, group size, or any special requests." required value={form.message} onChange={change} {...errorProps('message')} />{errorText('message')}</label>
        </div>
        <Button className="navy" type="submit">Prepare My Inquiry</Button>
        {draft && <div className="form-result" tabIndex="-1" role="status" ref={result}>
          <p><Check size={18} /> Your inquiry is ready. Open WhatsApp to review and send it.</p>
          <Button className="gold" href={draft} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Continue to WhatsApp</Button>
        </div>}
      </form>
    </div>
  </section>
}

export function Modal({ content, close, updateGallery, onPlan }) {
  const ref = useRef(null)
  const trigger = useRef(null)
  const isOpen = Boolean(content)
  useEffect(() => {
    const dialog = ref.current
    if (!isOpen) return
    trigger.current = document.activeElement
    dialog.showModal()
    document.body.classList.add('dialog-open')
    return () => {
      dialog.close()
      document.body.classList.remove('dialog-open')
      const active = document.activeElement
      if (active === document.body || dialog.contains(active)) trigger.current?.focus({ preventScroll: true })
    }
  }, [isOpen])
  const galleryMode = content?.mode === 'gallery'
  const [caption, img] = galleryMode ? gallery[content.index] : [null, null]
  function keyDown(event) {
    if (!galleryMode || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    updateGallery(event.key === 'ArrowLeft' ? -1 : 1)
  }
  return <dialog ref={ref} className={'modal' + (galleryMode ? ' gallery-modal' : '')} aria-labelledby="modal-title"
    onCancel={event => { event.preventDefault(); close() }} onClick={event => { if (event.target === ref.current) close() }} onKeyDown={keyDown}>
    {content && <div className="modal-inner">
      <button className="icon-btn modal-close" type="button" aria-label="Close dialog" autoFocus onClick={close}><X size={23} /></button>
      {galleryMode ? <>
        <Photo name={img} alt={caption} eager />
        <div className="lightbox-toolbar"><button className="icon-btn" type="button" aria-label="Previous photo" onClick={() => updateGallery(-1)}><ChevronLeft /></button>
          <h2 id="modal-title" aria-live="polite">{caption}</h2>
          <button className="icon-btn" type="button" aria-label="Next photo" onClick={() => updateGallery(1)}><ChevronRight /></button></div>
      </> : <>
        {content.img && <Photo name={content.img} eager />}
        <div className="modal-copy">
          {content.region && <p className="eyebrow">{content.region}</p>}
          <h2 id="modal-title">{content.title}</h2>
          <p>{content.details ?? content.description}</p>
          <Button className="gold" onClick={() => onPlan({ type: content.type ?? travelTypes[0], destination: content.type ? content.title : undefined, subject: content.title })}>Request a Quote</Button>
        </div>
      </>}
    </div>}
  </dialog>
}

export function FloatingWhatsApp() {
  return <a className="floating-whatsapp" href={whatsapp()} target="_blank" rel="noopener noreferrer" aria-label="Chat with Al Hashmi Travel & Tours on WhatsApp"><MessageCircle size={24} /><span>WhatsApp</span></a>
}
