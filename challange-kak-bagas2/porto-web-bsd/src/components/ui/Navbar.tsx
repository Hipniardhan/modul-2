import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Page 3", href: "#page-3" },
  { label: "Page 4", href: "#page-4" },
  { label: "Page 1", href: "#page-1" },
  { label: "Page 2", href: "#page-2" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <a href="#home" className="brand-logo">
            logo
          </a>
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            type="button"
            className="menu-toggle"
            aria-expanded={isMenuOpen}
            aria-label={isMenuOpen ? "Tutup sidebar" : "Buka sidebar"}
          >
            ☰
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <>
          <div
            className="sidebar-backdrop"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="sidebar" aria-label="Menu navigasi">
            <div className="sidebar-header">
              <button
                type="button"
                className="sidebar-close"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Tutup sidebar"
              >
                ✕
              </button>
            </div>

            <nav className="sidebar-nav">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </aside>
        </>
      )}
    </>
  );
}
