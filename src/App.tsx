import React, { useMemo, useRef, useState } from "react";

/* --------- DATA: swap these later with your assets --------- */
type ArtworkItem = { src: string; alt: string; caption?: string };
type Track = { title: string; url: string; meta?: string };
type LoreItem = { title: string; body: string };

const ARTWORK: ArtworkItem[] = [
  { src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop", alt: "Neon canyon", caption: "DIVE // Neon canyon" },
  { src: "https://images.unsplash.com/photo-1526312426976-593c1a0d3b45?q=80&w=1200&auto=format&fit=crop", alt: "Cyber skull", caption: "EGO DEATH // holo-skull" },
  { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop", alt: "Desert knight", caption: "BAKXAI // desert vigil" },
  { src: "https://images.unsplash.com/photo-1496979732310-212e9bdf3d9b?q=80&w=1200&auto=format&fit=crop", alt: "Vapor grid", caption: "INID SLEEP // vapor grid" },
  { src: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1200&auto=format&fit=crop", alt: "Circuit bloom", caption: "ZYNC BLOOM // circuit flora" },
  { src: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?q=80&w=1200&auto=format&fit=crop", alt: "City altar", caption: "VIZIONZ // city altar" },
];

const TRACKS: Track[] = [
  { title: "Death’s Song (demo)", url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_3f63e0a77b.mp3?filename=ambient-cinematic-110379.mp3", meta: "cybersoul • 3:12" },
  { title: "DIVE (prototype)", url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_3e6b316339.mp3?filename=matrix-glitch-110376.mp3", meta: "net-prelude • 2:42" },
  { title: "INID SLEEP (loop)", url: "https://cdn.pixabay.com/download/audio/2022/03/15/audio_e7e19b9c9b.mp3?filename=glitch-dream-110377.mp3", meta: "dream loop • 1:48" },
];

const LORE: LoreItem[] = [
  { title: "The VIZIONZ Mandate", body: "JAM41 walks through a lattice of ZYNC demons—apparitions from corrupted neural links. The VIZIONZ headset lets him jack into a host’s signal and perform a digital exorcism." },
  { title: "BAKXAI Doctrine", body: "BAKXAI is a cycle: awaken → create → withdraw → renew. Sexual energy is sacred fuel, spent only in alignment. 81 marks the close of one ring and the silent birth of the next." },
  { title: "Even Dead Men Pray", body: "A band, a rite, a mirror. Ego Death ends illusion so truth can breathe. Masks reveal the singer behind the skin." },
];

/* --------- Components --------- */
function Lightbox(props: { open: boolean; src: string; alt: string; caption?: string; onClose: () => void }) {
  const { open, src, alt, caption, onClose } = props;
  if (!open) return null;
  return (
    <div className="lb" onClick={onClose} role="dialog" aria-modal>
      <figure className="lb__fig" onClick={(e) => e.stopPropagation()}>
        <img src={src} alt={alt} />
        {caption && <figcaption>{caption}</figcaption>}
        <button className="lb__close" onClick={onClose} aria-label="Close">✕</button>
      </figure>
    </div>
  );
}

function AudioBar({ tracks }: { tracks: Track[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const current = tracks[index];

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) { a.play(); setPlaying(true); } else { a.pause(); setPlaying(false); }
  };
  const next = () => setIndex((i) => (i + 1) % tracks.length);
  const prev = () => setIndex((i) => (i - 1 + tracks.length) % tracks.length);

  return (
    <div className="audio">
      <button onClick={toggle} className="btn">{playing ? "Pause" : "Play"}</button>
      <div className="audio__meta">
        <div className="audio__title">{current.title}</div>
        <div className="audio__sub">{current.meta || ""}</div>
      </div>
      <div className="audio__nav">
        <button onClick={prev} className="btn">Prev</button>
        <button onClick={next} className="btn">Next</button>
      </div>
      <audio ref={audioRef} src={current.url} onEnded={next} />
    </div>
  );
}

/* --------- Page --------- */
export default function App() {
  const [lb, setLb] = useState<{ open: boolean; src: string; alt: string; caption?: string }>({
    open: false, src: "", alt: "", caption: "",
  });

  const heroBg = useMemo(() => ({
    background:
      "radial-gradient(40% 60% at 70% 10%, rgba(99,102,241,.45), transparent 50%), " +
      "radial-gradient(60% 60% at 20% 80%, rgba(16,185,129,.35), transparent 50%), " +
      "linear-gradient(180deg, #020617, #030711)"
  }), []);

  return (
    <div className="page">
      <header className="nav">
        <div className="nav__brand">JAM41 • World</div>
        <nav className="nav__links">
          <a href="#art">Artwork</a>
          <a href="#music">Music</a>
          <a href="#lore">Lore</a>
          <a href="#community">Community</a>
        </nav>
      </header>

      <section id="top" className="hero" style={heroBg}>
        <div className="wrap">
          <span className="badge">Single-page freeform universe</span>
          <h1>even DEADMEN pray, BAKXAI & the JAM41 mythos—<em>all in one page</em>.</h1>
          <p>Art. Music. Lore. Join the Circle. Swap assets, release drops, invite allies.</p>
          <div className="hero__links">
            <a href="#art" className="chip">Explore Artwork</a>
            <a href="#music" className="chip">Listen</a>
            <a href="#lore" className="chip">Read Lore</a>
            <a href="#community" className="chip">Join</a>
          </div>
        </div>
      </section>

      <section id="art" className="wrap section">
        <div className="section__head">
          <span className="badge">Artwork</span>
        </div>
        <div className="grid">
          {ARTWORK.map((a, i) => (
            <button key={i} className="card" onClick={() => setLb({ open: true, ...a })}>
              <img src={a.src} alt={a.alt} />
              <div className="card__grad" />
              <div className="card__cap">{a.caption}</div>
            </button>
          ))}
        </div>
      </section>

      <section id="music" className="wrap section">
        <div className="section__head">
          <span className="badge">Music</span>
        </div>
        <div className="tracks">
          {TRACKS.map((t, i) => (
            <div key={i} className="track">
              <div className="track__icon">♪</div>
              <div className="track__meta">
                <div className="track__title">{t.title}</div>
                <div className="track__sub">{t.meta}</div>
              </div>
              <audio controls className="track__player">
                <source src={t.url} />
              </audio>
            </div>
          ))}
        </div>
        <AudioBar tracks={TRACKS} />
      </section>

      <section id="lore" className="wrap section">
        <div className="section__head">
          <span className="badge">Lore</span>
        </div>
        <div className="lore">
          {LORE.map((l, i) => (
            <details key={i} className="lore__item">
              <summary>{l.title}</summary>
              <p>{l.body}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="community" className="wrap section">
        <div className="center">
          <span className="badge">Join the Circle</span>
          <h3>Be first for drops, rites & shows</h3>
          <p>Enter your email to join. Or meet us on Discord to build the world together.</p>
          <form
            className="join"
            onSubmit={(e) => { e.preventDefault(); alert("Connect to Mailchimp/ConvertKit later."); }}
          >
            <input type="email" placeholder="you@domain.com" required />
            <button type="submit">Join</button>
          </form>
          <div className="social">
            <a href="https://discord.com/invite/" target="_blank" rel="noreferrer">Discord</a>
            <a href="https://example.com/shop" target="_blank" rel="noreferrer">Shop</a>
            <a href="https://example.com" target="_blank" rel="noreferrer">World</a>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot__row">
          <div>© {new Date().getFullYear()} JAM41 WORLD • All rights reserved.</div>
          <div className="foot__links">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>

      <Lightbox {...lb} onClose={() => setLb((s) => ({ ...s, open: false }))} />
    </div>
  );
}
