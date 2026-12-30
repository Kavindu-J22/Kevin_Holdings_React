import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, ArrowRight, ChevronDown, Check, Phone, MapPin, Menu, X, PackageCheck, Wrench, Truck, ShieldCheck, Building2, ClipboardList, HardHat, Settings, MessageCircle, Search, Download, SlidersHorizontal, CircleCheck, Fuel, Clock3, Boxes, ChevronRight } from 'lucide-react';
import './styles.css';

const WA = 'https://wa.me/94784439326';
const whatsapp = (message='Hello Kevin Holdings! I would like to enquire about your fuel station solutions.') => WA+'?text='+encodeURIComponent(message);
const featured = [
  {title:'3/4″ Fuel Hose', type:'Fuel hoses', price:'16,000', description:'Fuel dispenser delivery hose with fittings.', crop:[36,1057,260,1211], size:'3/4″'},
  {title:'3/4″ Fuel Nozzle', type:'Fuel nozzles', price:'8,500', description:'Automatic fuel delivery nozzle.', crop:[280,1057,502,1211], size:'3/4″'},
  {title:'3/4″ Swivel Joint', type:'Joints & fittings', price:'3,500', description:'Full-circle swivel joint for dispensing equipment.', crop:[524,1057,744,1211], size:'3/4″'}
];
const products = [
  {name:'Automatic Fuel Delivery Nozzles',sizes:'3/4″ & 1″',category:'Fuel nozzles',crop:[27,509,329,780], image:'range'},
  {name:'Fuel Dispenser Delivery Hoses',sizes:'3/4″ & 1″',category:'Fuel hoses',crop:[359,503,667,780],image:'range'},
  {name:'Couplings',sizes:'3/4″ & 1″',category:'Joints & fittings',crop:[693,526,1000,778],image:'range'},
  {name:'Full Circle Swivel Joints',sizes:'3/4″ & 1″',category:'Joints & fittings',crop:[524,1057,744,1211],image:'products'},
  {name:'Spouts',sizes:'3/4″ & 1″',category:'Joints & fittings'},
  {name:'V-Joints & M-Joints',sizes:'On enquiry',category:'Joints & fittings'},
  {name:'Angle Check Valves',sizes:'On enquiry',category:'Valves & parts'},
  {name:'Vapour Recovery Valves',sizes:'On enquiry',category:'Valves & parts'},
  {name:'Other Dispenser Spare Parts',sizes:'On enquiry',category:'Valves & parts'},
];
const services=[
  {icon:ClipboardList,title:'Consultancy & feasibility',text:'Expert guidance for setting up and developing a fuel station, with support tailored to your requirements.'},
  {icon:SlidersHorizontal,title:'Planning & layout',text:'Equipment selection, operational planning and coordination of station layouts.'},
  {icon:HardHat,title:'Construction',text:'Construction and project coordination for new fuel station developments.'},
  {icon:Boxes,title:'Equipment & item supply',text:'Source fuel dispensers, hoses, nozzles, fittings, valves and other essential equipment.'},
  {icon:Settings,title:'Installation & setup',text:'Coordinate equipment setup and preparation for your fuel station operations.'},
  {icon:Wrench,title:'Repair & ongoing support',text:'Repair services, replacement parts and continued assistance for existing stations.'}
];
function Logo({dark=false,large=false}) {
  return <a className={'brand '+(dark?'brand-dark ':'')+(large?'brand-large':'')} href="#home" aria-label="Kevin Holdings home"><span className="brand-mark" aria-hidden="true"><img src="/assets/logo.png" alt=""/></span><span className="brand-type">KEVIN<span>HOLDINGS</span></span></a>;
}
function Crop({crop, image='products', label, className=''}) {
  const [x,y,r,b]=crop,w=r-x,h=b-y;
  return <div className={'photo-crop '+className} style={{aspectRatio:w+'/'+h,'--crop-ratio':w/h}}><img src={'/assets/'+image+'.webp'} alt={label} loading="eager" decoding="async" style={{width:1024/w*100+'%',left:0,top:0,transform:'translate('+(-x/1024*100)+'%,'+(-y/1536*100)+'%)'}}/></div>;
}
function WhatsApp({message,children,className='',...rest}) {return <a className={className} href={whatsapp(message)} target="_blank" rel="noopener noreferrer" {...rest}>{children}</a>;}
function App(){
  const [loading,setLoading]=useState(true);
  const [menu,setMenu]=useState(false);
  const [category,setCategory]=useState('All products');
  const [search,setSearch]=useState('');
  const [enquiry,setEnquiry]=useState('Product enquiry');
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [details,setDetails]=useState('');
  const [showAll,setShowAll]=useState(false);
  useEffect(()=>{const t=setTimeout(()=>setLoading(false),2000);return()=>clearTimeout(t)},[]);
  useEffect(()=>{if(!menu)return;const onKey=e=>{if(e.key==='Escape')setMenu(false)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[menu]);
  const filters=['All products','Fuel hoses','Fuel nozzles','Joints & fittings','Valves & parts'];
  const filtered=products.filter(p=>(category==='All products'||p.category===category)&& (p.name+' '+p.sizes+' '+p.category).toLowerCase().includes(search.toLowerCase()));
  const visible=showAll||category!=='All products'||search?filtered:filtered.slice(0,6);
  function submit(e){e.preventDefault();const text='Hello Kevin Holdings!\n\nName: '+name+'\n'+(phone?'Phone: '+phone+'\n':'')+'Enquiry: '+enquiry+'\n'+details;window.open(whatsapp(text),'_blank','noopener,noreferrer');}
  return <>
  <div className={'loader '+(!loading?'loader-gone':'')} aria-hidden={!loading}><div className="loader-content"><Logo dark large/><div className="load-line"><span/></div><span className="load-caption">FUEL STATION SOLUTIONS</span></div></div>
  <a className="skip-link" href="#main">Skip to content</a>
  <div className="topbar"><div className="wrap topbar-inner"><span><MapPin size={14}/> Serving fuel stations across Sri Lanka</span><div><a href="tel:+94710643706"><Phone size={13}/> 071 064 3706</a><span className="top-divider"/><WhatsApp><MessageCircle size={14}/> WhatsApp us</WhatsApp></div></div></div>
  <header className="nav"><div className="wrap nav-inner"><Logo/><nav className={menu?'navigation open':'navigation'} aria-label="Main navigation"><a href="#home" onClick={()=>setMenu(false)}>Home</a><a href="#products" onClick={()=>setMenu(false)}>Products</a><a href="#projects" onClick={()=>setMenu(false)}>Project Solutions</a><a href="#services" onClick={()=>setMenu(false)}>Services</a><a href="#contact" onClick={()=>setMenu(false)}>Contact</a></nav><WhatsApp className="btn nav-cta"><MessageCircle size={18}/> Chat on WhatsApp <ArrowUpRight size={16}/></WhatsApp><button type="button" className="menu-toggle" aria-expanded={menu} aria-label={menu?'Close navigation':'Open navigation'} onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></header>
  <main id="main">
    <section id="home" className="hero">
      <div className="hero-image" aria-hidden="true"></div><div className="hero-overlay"/>
      <div className="wrap hero-inner"><div className="hero-message">
        <div className="eyebrow hero-kicker"><span/> FUEL EQUIPMENT & STATION SOLUTIONS</div>
        <h1>POWERING<br/>SRI LANKA'S<br/><em>FUEL STATIONS.</em></h1>
        <p>Premium spare parts. Competitive prices. Complete solutions to build, operate and maintain your fuel station.</p>
        <div className="hero-actions"><a className="btn" href="#products">Explore products <ArrowRight size={19}/></a><a className="btn btn-outline" href="#projects">Plan your fuel station <ArrowUpRight size={17}/></a></div>
        <div className="hero-notes"><span><CircleCheck size={17}/> Brand-new & reconditioned</span><span><CircleCheck size={17}/> Islandwide delivery</span></div>
      </div><div className="hero-image-note">FUEL STATION DEVELOPMENT <span> / </span> CONCEPT IMAGE</div></div>
    </section>
    <div className="trust-strip"><div className="wrap trust-grid">
      {[[ShieldCheck,'Quality parts','Brand-new & reconditioned'],[PackageCheck,'Competitive prices','Value for your business'],[Wrench,'Repair services','Keep your station running'],[Truck,'Islandwide delivery','Fast delivery across Sri Lanka']].map(([Icon,t,d])=><div className="trust-item" key={t}><Icon strokeWidth={1.7}/><div><strong>{t}</strong><span>{d}</span></div></div>)}
    </div></div>
    <section className="section product-section" id="products"><div className="wrap">
      <div className="section-head"><div><div className="eyebrow"><span/> PRODUCT CATALOGUE</div><h2>ESSENTIAL PARTS.<br/><em>EXCEPTIONAL VALUE.</em></h2></div><div className="section-lede"><p>Shop our featured brand-new fuel dispenser parts at competitive prices. Built around the everyday needs of fuel stations across Sri Lanka.</p><a className="text-link" href="/assets/Kevin_Holdings_Product_Catalogue.pdf" download><Download size={17}/> Download full catalogue <ArrowUpRight size={15}/></a></div></div>
      <div className="featured-grid">{featured.map(p=><article className="featured-card" key={p.title}>
        <div className="featured-media"><Crop crop={p.crop} label={p.title}/><span className="condition"><span/> BRAND-NEW</span><span className="size-tag">{p.size}</span></div>
        <div className="featured-body"><div className="featured-type">{p.type}</div><h3>{p.title}</h3><p>{p.description}</p><div className="featured-bottom"><span className="price"><small>LKR</small> {p.price}</span><WhatsApp className="order-link" message={'Hello Kevin Holdings! I would like to enquire about the brand-new '+p.title+' (LKR '+p.price+').'} aria-label={'Enquire about '+p.title}><ArrowUpRight size={22}/></WhatsApp></div></div>
      </article>)}</div><p className="product-note">Product images are illustrative. Contact us to confirm stock, specifications and final order details.</p>
      <div className="range-head"><div><h3>Explore our full range</h3><p>Brand-new and reconditioned options in excellent condition, subject to availability.</p></div><div className="searchbox"><Search size={19}/><input aria-label="Search products" placeholder="Search products…" value={search} onChange={e=>setSearch(e.target.value)} />{search&&<button aria-label="Clear search" onClick={()=>setSearch('')}><X size={16}/></button>}</div></div>
      <div className="filters" role="group" aria-label="Filter products">{filters.map(f=><button key={f} className={category===f?'filter active':'filter'} aria-pressed={category===f} onClick={()=>{setCategory(f);setShowAll(false)}}>{f}</button>)}</div>
      <div className="range-grid">{visible.map(p=><article className="range-card" key={p.name}><div className="range-icon">{p.crop?<Crop crop={p.crop} image={p.image} label={p.name}/>:<Settings size={34} strokeWidth={1.35}/>}</div><div className="range-info"><h4>{p.name}</h4><span>{p.sizes}</span></div><WhatsApp message={'Hello Kevin Holdings! Please send me details and availability for '+p.name+'.'} className="range-enquire" aria-label={'Enquire about '+p.name}><ArrowUpRight size={19}/></WhatsApp></article>)}</div>
      {!visible.length&&<div className="empty"><Search size={26}/><strong>No matching products</strong><p>Try a different search, or contact us for the part you need.</p><button className="btn btn-dark" onClick={()=>{setSearch('');setCategory('All products')}}>Reset filters</button></div>}
      {filtered.length>6&&category==='All products'&&!search&&<div className="center"><button className="btn btn-light" onClick={()=>setShowAll(!showAll)}>{showAll?'Show fewer products':'View all products'} <ChevronDown className={showAll?'rotated':''} size={18}/></button></div>}
      <div className="special-order"><div><strong>Looking for a specific part?</strong><p>Tell us what you need — we can help you source other fuel station equipment and spare parts.</p></div><WhatsApp className="btn btn-dark" message="Hello Kevin Holdings! I'm looking for a specific fuel station spare part. Can you help?">Request a part <ArrowUpRight size={17}/></WhatsApp></div>
    </div></section>
    <section id="projects" className="projects section"><div className="project-photo"><div className="project-photo-image"/><span>FUEL STATION CONCEPT IMAGE</span></div><div className="project-content"><div className="eyebrow"><span/> COMPLETE PROJECT SOLUTIONS</div><h2>BUILD YOUR<br/>NEXT FUEL STATION.<br/><em>WITH US.</em></h2><p>Planning a new fuel station in Sri Lanka? Kevin Holdings brings consultancy, planning, construction, equipment sourcing and ongoing support together — from your initial idea to the day-to-day needs of your station.</p><div className="project-points">{['Consulting & project planning','Construction & development','Equipment sourcing & installation','Repair & aftermarket support'].map(t=><div key={t}><Check size={16}/>{t}</div>)}</div><WhatsApp className="btn" message="Hello Kevin Holdings! I'm planning a new fuel station and would like to discuss your consultancy, planning, construction and equipment supply services.">Discuss your project <ArrowUpRight size={18}/></WhatsApp></div></section>
    <section id="services" className="section services-section"><div className="wrap"><div className="section-head"><div><div className="eyebrow"><span/> END-TO-END SUPPORT</div><h2>FROM CONCEPT<br/><em>TO OPERATION.</em></h2></div><p className="section-lede">Whether you're launching a brand-new station or maintaining an existing one, we're here to help with the practical needs of your business.</p></div><div className="services-grid">{services.map(({icon:Icon,title,text})=><article className="service-card" key={title}><span className="service-icon"><Icon size={27} strokeWidth={1.7}/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="delivery-band"><div className="delivery-illustration"><Truck size={37} strokeWidth={1.6}/></div><div><h3>Fast islandwide delivery</h3><p>Order your fuel station parts from wherever you are in Sri Lanka. Ask us about delivery arrangements.</p></div><WhatsApp className="btn btn-dark" message="Hello Kevin Holdings! I would like to enquire about islandwide delivery.">Enquire about delivery <ArrowUpRight size={18}/></WhatsApp></div></div></section>
    <section id="contact" className="section contact-section"><div className="wrap contact-grid"><div className="contact-info"><div className="eyebrow"><span/> CONTACT US</div><h2>LET'S GET YOUR<br/>STATION <em>RUNNING.</em></h2><p>Need a spare part, a repair or a complete fuel station project? Send us a message and let's talk about what you need.</p>
    <WhatsApp className="contact-method"><div className="contact-icon green"><MessageCircle size={23}/></div><div><span>Chat on WhatsApp</span><strong>+94 78 443 9326</strong></div><ArrowUpRight size={19}/></WhatsApp>
    <a href="tel:+94710643706" className="contact-method"><div className="contact-icon"><Phone size={21}/></div><div><span>Call us</span><strong>071 064 3706</strong></div><ArrowUpRight size={19}/></a>
    <div className="contact-method no-link"><div className="contact-icon"><MapPin size={22}/></div><div><span>Visit us</span><strong>160/C/1, Pamunuwa,<br/>Minuwangoda, Sri Lanka</strong></div></div>
    </div><div className="contact-form"><h3>Send an enquiry</h3><p>Fill in your details and we'll open a WhatsApp message for you to send.</p><form onSubmit={submit}><div className="form-row"><label>Full name <span>*</span><input required autoComplete="name" placeholder="Your name" value={name} onChange={e=>setName(e.target.value)}/></label><label>Phone number<input type="tel" autoComplete="tel" placeholder="07X XXX XXXX" value={phone} onChange={e=>setPhone(e.target.value)}/></label></div><label>I'm interested in<select value={enquiry} onChange={e=>setEnquiry(e.target.value)}>{['Product enquiry','New fuel station project','Consultancy & planning','Construction','Repair services','Delivery','Other enquiry'].map(t=><option key={t}>{t}</option>)}</select></label><label>Tell us what you need <span>*</span><textarea required rows={4} placeholder="Product, quantity, location or project requirements…" value={details} onChange={e=>setDetails(e.target.value)}/></label><button className="btn form-submit" type="submit"><MessageCircle size={20}/> Send via WhatsApp <ArrowUpRight size={19}/></button><p className="form-note">Your message opens in WhatsApp for you to review and send.</p></form></div></div></section>
  </main>
  <footer><div className="wrap footer-top"><div><Logo dark/><p>Fuel station equipment, spare parts and complete project solutions across Sri Lanka.</p></div><div><h3>Explore</h3><a href="#products">Products</a><a href="#projects">Project solutions</a><a href="#services">Services</a></div><div><h3>Get in touch</h3><a href="tel:+94710643706">071 064 3706</a><WhatsApp>+94 78 443 9326</WhatsApp><span>160/C/1, Pamunuwa, Minuwangoda</span></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Kevin Holdings. All rights reserved.</span><a href="#home">Back to top ↑</a></div></footer>
  <WhatsApp className="floating-wa" aria-label="Chat with Kevin Holdings on WhatsApp"><MessageCircle size={25}/><span>Chat with us</span></WhatsApp>
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
