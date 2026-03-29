import { Scroll } from '@react-three/drei'
import { motion } from 'framer-motion'

export default function Overlay() {
  return (
    <Scroll html style={{ width: '100%' }}>
      {/* Page 1: Hero */}
      <section className="section">
        <div className="bg-kanji" style={{ opacity: 0.08 }}>美食</div>
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          A Taste of Tomorrow
        </motion.h3>
        <motion.h1 
          className="text-neon"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          NEO <span className="text-gold">CHINESE</span><br />
          CUISINE
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Experience traditional flavors reimagined in a futuristic atmosphere.
        </motion.p>
        <motion.button 
          className="btn"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Explore Menu
        </motion.button>
      </section>

      {/* Page 2: About */}
      <section className="section section-right" style={{ justifyContent: 'center' }}>
        <div className="bg-kanji" style={{ opacity: 0.05, right: '0', left: 'auto', transform: 'translate(10%, -50%)' }}>傳統</div>
        <h2 style={{ textAlign: 'right', width: '100%' }}>MODERN <span className="text-gold">TRADITION</span></h2>
        <div className="glass" style={{ padding: '2rem', maxWidth: '600px', marginLeft: 'auto', textAlign: 'right' }}>
          <p style={{ marginBottom: 0 }}>
            Our chefs blend centuries-old techniques with modernist culinary science.
            Every dish is a work of art, hovering at the intersection of history and the future.
            Savor the delicate steam of dumplings and the sizzle of wok-hei in an environment defying gravity.
          </p>
        </div>
      </section>

      {/* Page 3: Menu */}
      <section className="section" style={{ alignItems: 'flex-start' }}>
        <h2>OUR <span className="text-neon">SIGNATURES</span></h2>
        <div className="menu-grid">
          <div className="menu-card glass">
            <h4>Cyber Noodles <span className="price">$24</span></h4>
            <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Hand-pulled biang biang noodles with a spicy Sichuan mala broth and truffle oil.</p>
          </div>
          <div className="menu-card glass">
            <h4>Neon Dumplings <span className="price">$18</span></h4>
            <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Transluscent crystal shrimp har gow glowing with subtle ginger essence.</p>
          </div>
          <div className="menu-card glass">
            <h4>Quantum Peking Duck <span className="price">$45</span></h4>
            <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Crispy roasted duck with molecular plum sauce caviar and steamed lotus buns.</p>
          </div>
          <div className="menu-card glass">
            <h4>Aero Tofu <span className="price">$16</span></h4>
            <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Silken mapo tofu seemingly floating in a rich, numbing chili cloud.</p>
          </div>
        </div>
      </section>

      {/* Page 4: Gallery */}
      <section className="section" style={{ alignItems: 'center' }}>
        <h2 style={{ width: '100%', textAlign: 'center' }}>VISUAL <span className="text-gold">TASTE</span></h2>
        <div className="gallery-container glass" style={{ padding: '2rem', marginTop: '2rem' }}>
          <div className="gallery-item" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1541696490-8744a5dc0228?q=80&w=600&auto=format&fit=crop")', backgroundSize: 'cover' }}>
            <div className="gallery-caption text-neon" style={{ zIndex: 10 }}>Noodles</div>
          </div>
          <div className="gallery-item" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=600&auto=format&fit=crop")', backgroundSize: 'cover' }}>
            <div className="gallery-caption text-neon" style={{ zIndex: 10 }}>Dumplings</div>
          </div>
          <div className="gallery-item" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1582450871972-ab5ce2111545?q=80&w=600&auto=format&fit=crop")', backgroundSize: 'cover' }}>
            <div className="gallery-caption text-neon" style={{ zIndex: 10 }}>Atmosphere</div>
          </div>
        </div>
      </section>

      {/* Page 5: Reservations & Contact */}
      <section className="section" style={{ alignItems: 'center', textAlign: 'center' }}>
        <h1 className="text-neon" style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}>RESERVE A TABLE</h1>
        <p>Join us in the future of dining. Secure your spot in our zero-gravity ambient dome.</p>
        <div className="glass" style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%', maxWidth: '400px' }}>
          <input type="text" placeholder="Name" style={{ padding: '1rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }} />
          <input type="email" placeholder="Email" style={{ padding: '1rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px' }} />
          <input type="datetime-local" style={{ padding: '1rem', background: 'rgba(0,0,0,0.5)', border: '1px solid var(--glass-border)', color: 'white', borderRadius: '8px', colorScheme: 'dark' }} />
          <button className="btn" style={{ marginTop: '1rem' }}>Confirm Booking</button>
        </div>
      </section>
    </Scroll>
  )
}
