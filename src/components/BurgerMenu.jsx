import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

const EASE = [0.16, 1, 0.3, 1];

const NAV_LINKS = [
  { href: "#hero",     label: "Accueil",      num: "01" },
  { href: "#about",    label: "À propos",     num: "02" },
  { href: "#services", label: "Services",     num: "03" },
  { href: "#reviews",  label: "Avis clients", num: "04" },
  { href: "#articles", label: "Articles",     num: "05" },
  { href: "#faq",      label: "FAQ",          num: "06" },
  { href: "#contact",  label: "Contact",      num: "07" },
];

export default function BurgerMenu() {
  const [open, setOpen] = useState(false);

  /* Bloquer le scroll quand ouvert */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  /* Fermer avec Echap */
  useEffect(() => {
    const fn = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  const close = () => setOpen(false);

  /* ── Portal target ── */
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const overlay = (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop — rendu dans document.body via portal */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            onClick={close}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,15,0.70)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              zIndex: 999998,
            }}
          />

          {/* Panel */}
          <motion.div
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(420px, 92vw)",
              background: "#ffffff",
              zIndex: 999999,
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
              boxShadow: "-20px 0 60px rgba(0,0,15,0.18)",
            }}
          >

              {/* ── Header ── */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "28px 28px 24px" }}>
                <a href="#hero" onClick={close} style={{ fontSize: 18, fontWeight: 700, color: "#00000F", fontFamily: "'Mona Sans',sans-serif", textDecoration: "none" }}>
                  Cabinet <span style={{ color: "#2B6CF5" }}>D2L</span>
                </a>
                <motion.button
                  onClick={close}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Fermer le menu"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    border: "1.5px solid rgba(16,24,64,.1)",
                    background: "none",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#00000F",
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </motion.button>
              </div>

              {/* ── Séparateur ── */}
              <div style={{ height: 1, background: "rgba(16,24,64,.06)", margin: "0 28px" }} />

              {/* ── Liens ── */}
              <nav style={{ flex: 1, padding: "20px 0" }} aria-label="Menu principal">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={close}
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.45, ease: EASE, delay: 0.08 + i * 0.06 }}
                    whileHover="hover"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "14px 28px",
                      textDecoration: "none",
                      borderLeft: "2px solid transparent",
                      transition: "background .2s, border-color .2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "rgba(43,108,245,.05)";
                      e.currentTarget.style.borderLeftColor = "#2B6CF5";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.borderLeftColor = "transparent";
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#B1BEFB", fontFamily: "'Mona Sans',sans-serif", letterSpacing: "0.05em", width: 20 }}>
                      {link.num}
                    </span>
                    <span style={{ fontSize: 22, fontWeight: 700, color: "#00000F", fontFamily: "'Mona Sans',sans-serif", letterSpacing: "-0.01em", flex: 1 }}>
                      {link.label}
                    </span>
                    <motion.span
                      variants={{ hover: { x: 4, transition: { duration: .2 } } }}
                      style={{ color: "#B1BEFB" }}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </motion.span>
                  </motion.a>
                ))}
              </nav>

              {/* ── Séparateur ── */}
              <div style={{ height: 1, background: "rgba(16,24,64,.06)", margin: "0 28px" }} />

              {/* ── Footer menu ── */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: EASE, delay: 0.55 }}
                style={{ padding: "24px 28px 36px", display: "flex", flexDirection: "column", gap: 16 }}
              >
                {/* CTA principal */}
                <a
                  href="#contact"
                  onClick={close}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    background: "#2B6CF5",
                    color: "#fff",
                    fontSize: 15,
                    fontWeight: 600,
                    padding: "15px 24px",
                    borderRadius: 50,
                    textDecoration: "none",
                    boxShadow: "0 14px 30px rgba(43,108,245,.28)",
                    fontFamily: "'Mona Sans',sans-serif",
                    transition: "background .2s, transform .2s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#1d52c9"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "#2B6CF5"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  Prendre rendez-vous
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </a>

                {/* Infos contact */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <a href="tel:0477010203" style={{ display: "flex", alignItems: "center", gap: 10, color: "#4A4A50", fontSize: 14, fontFamily: "'Mona Sans',sans-serif", textDecoration: "none" }}>
                    <span style={{ width: 32, height: 32, borderRadius: 10, background: "#D2E2FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2B6CF5" strokeWidth="2" strokeLinecap="round">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                      </svg>
                    </span>
                    04 77 01 02 03
                  </a>
                  <a href="mailto:contact@dentiste.fr" style={{ display: "flex", alignItems: "center", gap: 10, color: "#4A4A50", fontSize: 14, fontFamily: "'Mona Sans',sans-serif", textDecoration: "none" }}>
                    <span style={{ width: 32, height: 32, borderRadius: 10, background: "#D2E2FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2B6CF5" strokeWidth="2" strokeLinecap="round">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                      </svg>
                    </span>
                    contact@dentiste.fr
                  </a>
                </div>

                {/* Réseaux sociaux */}
                <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
                  {[
                    { label: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" },
                    { label: "Instagram", path: "M2 2h20v20H2z", isRect: true },
                    { label: "Google Maps", path: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z M12 10a3 3 0 100-6 3 3 0 000 6z" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      aria-label={s.label}
                      style={{ width: 36, height: 36, borderRadius: 10, border: "1.5px solid rgba(16,24,64,.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#4A4A50", transition: "background .2s, color .2s, border-color .2s" }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = "#2B6CF5"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#2B6CF5"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#4A4A50"; e.currentTarget.style.borderColor = "rgba(16,24,64,.1)"; }}
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d={s.path} />
                      </svg>
                    </a>
                  ))}
                </div>

              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
  );

  return (
    <>
      {/* ── Bouton burger ── */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Ouvrir le menu"
        aria-expanded={open}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "5px",
          width: 40,
          height: 40,
          background: "rgba(43,108,245,0.08)",
          border: "none",
          borderRadius: 12,
          cursor: "pointer",
          padding: "0 10px",
          flexShrink: 0,
        }}
      >
        <span style={{ display: "block", width: 20, height: 2, background: "#2B6CF5", borderRadius: 2 }} />
        <span style={{ display: "block", width: 20, height: 2, background: "#2B6CF5", borderRadius: 2 }} />
        <span style={{ display: "block", width: 20, height: 2, background: "#2B6CF5", borderRadius: 2 }} />
      </button>

      {/* ── Overlay rendu dans document.body (portal) ── */}
      {mounted && createPortal(overlay, document.body)}
    </>
  );
}
