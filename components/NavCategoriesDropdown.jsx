'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function NavCategoriesDropdown({ categories }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      // In the mobile menu the list sits in the page flow, so collapsing it on an
      // outside click would shift the links under the visitor's finger.
      if (window.matchMedia('(max-width: 900px)').matches) return;
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    // The mobile menu announces when it closes, so lists do not stay expanded.
    function handleMenuClose() {
      setOpen(false);
    }
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('cs-menu-close', handleMenuClose);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('cs-menu-close', handleMenuClose);
    };
  }, []);

  return (
    <div className="cs-nav-dropdown" ref={wrapRef}>
      <button
        type="button"
        className="cs-nav-dropdown-trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        Categories
        <span className="cs-nav-dropdown-arrow" aria-hidden="true">▾</span>
      </button>

      {open && (
        <div className="cs-nav-dropdown-menu" role="menu">
          <Link
            href="/categories/"
            className="cs-nav-dropdown-item cs-nav-dropdown-all"
            role="menuitem"
            onClick={() => setOpen(false)}
            prefetch={false}
          >
            All Categories
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/categories/${cat.slug}/`}
              className="cs-nav-dropdown-item"
              role="menuitem"
              onClick={() => setOpen(false)}
              prefetch={false}
            >
              {cat.Name || cat.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}