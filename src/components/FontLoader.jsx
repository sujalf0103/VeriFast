import { useEffect } from 'react';

// Loads Google Fonts on app start. Runs once.
export default function FontLoader() {
  useEffect(() => {
    const id = 'verifast-fonts';
    if (document.getElementById(id)) return;

    const link = document.createElement('link');
    link.id = id;
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@300;400;500;600;700;800&display=swap';
    document.head.appendChild(link);
  }, []);

  return null;
}