'use client';

import { useEffect } from 'react';

// Registers the service worker (production only) so the site is installable
// and previously visited pages and tools still open offline.
export default function PwaRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return;
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
  }, []);
  return null;
}
