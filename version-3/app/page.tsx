import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2, Code2, Cloud, Layers3, Monitor, Smartphone, Check } from "lucide-react";

const APP_URL = "https://app.buildandrun.net";
const CLIENT_URL = "https://admin.buildandrun.net/login";

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Build and Run homepage">
      <Image src="/img/favicon/fav128.png" width={40} height={40} alt="" priority />
      <span>build<span className="brand-accent">&amp;</span>run<span className="brand-accent">.</span></span>
    </Link>
  );
}

/** A decorative example of a digital experience, not a live product dashboard. */
function DigitalIllustration() {
  return (
    <div className="visual" role="img" aria-label="Illustration of a responsive website and cloud connections">
      <div className="visual-grid" />
      <div className="halo halo-outer" />
      <div className="halo halo-middle" />
      <div className="halo halo-inner" />
      <div className="beam" />
      <div className="canvas">
        <div className="canvas-header">
          <div className="window-dots"><i/><i/><i/></div>
          <div className="address"><Globe2 size={12} /> yourbrand.com</div>
          <div className="window-menu"><i/><i/><i/></div>
        </div>
        <div className="site-preview">
          <div className="preview-nav">
            <span><Layers3 size={17} /> studio.</span>
            <div><b/><b/><b/></div>
          </div>
          <div className="preview-hero">
            <div className="preview-copy">
              <div className="mini-line"/>
              <strong>Ideas.<br/>Made real.</strong>
              <div className="preview-lines"><i/><i/></div>
              <span className="mini-button">Discover <ArrowRight size={10}/></span>
            </div>
            <div className="sculpture">
              <div className="sculpture-ring ring-1"/>
              <div className="sculpture-ring ring-2"/>
              <div className="sculpture-ring ring-3"/>
              <div className="sculpture-core"/>
            </div>
          </div>
          <div className="preview-bottom"><div/><div/><div/></div>
        </div>
      </div>
      <div className="float float-domain">
        <div className="float-icon"><Globe2 size={19}/></div>
        <div><strong>Your digital home</strong><span>Website &amp; domain</span></div>
      </div>
      <div className="float float-device">
        <div className="float-icon device-icon"><Smartphone size={18}/></div>
        <div><strong>Made to adapt</strong><span>Responsive design</span></div>
        <Check size={17} className="float-check"/>
      </div>
      <div className="float float-cloud"><Cloud size={22}/></div>
      <div className="star star-one"/><div className="star star-two"/><div className="star star-three"/>
    </div>
  );
}

export default function Homepage() {
  return (
    <div className="landing">
      <a href="#content" className="skip">Skip to content</a>
      <header className="header">
        <div className="wrap header-inner">
          <Brand/>
          <a href={CLIENT_URL} className="login">Client login <ArrowUpRight size={16}/></a>
        </div>
      </header>

      <main id="content" className="wrap hero">
        <div className="hero-copy">
          <div className="intro"><span/> Your digital partner</div>
          <h1>Your next<br className="desktop-break"/> website <em>starts here.</em></h1>
          <p>Bring your business online with a website built around your vision. From the first idea to launch, Build &amp; Run helps you make it happen.</p>
          <a className="primary-button" href={APP_URL}>
            Make a website <ArrowRight size={20} strokeWidth={2.5}/>
          </a>
          <div className="capabilities" aria-label="Services available on our platform">
            <span><Monitor size={17}/> Web design</span>
            <span><Code2 size={17}/> Development</span>
            <span><Cloud size={17}/> Hosting</span>
          </div>
        </div>
        <DigitalIllustration/>
      </main>
      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Build &amp; Run.</span>
          <span className="footer-experience">10+ years of building digital experiences.</span>
          <a href={APP_URL}>Explore Build &amp; Run <ArrowUpRight size={14}/></a>
        </div>
      </footer>
    </div>
  );
}
