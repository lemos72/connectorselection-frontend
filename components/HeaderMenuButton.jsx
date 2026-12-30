'use client';

import { useState, useEffect, useRef } from 'react';

// "Menu" button shown only on narrow screens (see globals.css). It opens and
// closes the header by toggling the `cs-header-open` class on the <header>,
// so the server-rendered links and dropdowns inside it need no changes.
export default function HeaderMenuButton() {
  const [open, setOpen] = useState(false);
  const btnRef = useRef(null);

  useEffect(() => {
    const header = btnRef.current ? btnRef.current.closest('.cs-header') : null;
    if (!header) return undefined;
    header.classList.toggle('cs-header-open', open);
    if (!open) window.dispatchEvent(new Event('cs-menu-close'));

    // Close after a link is chosen (the header stays mounted between pages).
    function onClick(e) {
      if (e.target.closest && e.target.closest('a')) setOpen(false);
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false);
    }
    header.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      header.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <button
      type="button"
      ref={btnRef}
      className="cs-menu-btn"
      aria-expanded={open}
      aria-controls="cs-primary-nav"
      onClick={() => setOpen((o) => !o)}
    >
      <span className="cs-menu-btn-icon" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      {open ? 'Close' : 'Menu'}
    </button>
  );
}
