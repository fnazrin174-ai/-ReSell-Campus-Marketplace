export function createFallbackImage(title = 'Campus Item', category = 'ReSell') {
  const safeTitle = String(title).replace(/[<>&"']/g, '').slice(0, 32);
  const safeCat = String(category).replace(/[<>&"']/g, '').toUpperCase().slice(0, 18);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F0FDF4"/>
          <stop offset="100%" stop-color="#E7E4DD"/>
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#bg)"/>
      <circle cx="400" cy="255" r="56" fill="#DCFCE7"/>
      <path d="M376 266l14-14 14 14 16-20 12 20h-56z" fill="#166534" opacity="0.8"/>
      <circle cx="388" cy="240" r="6" fill="#166534" opacity="0.8"/>
      <text x="400" y="346" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="14" font-weight="700" letter-spacing="2" fill="#166534">${safeCat}</text>
      <text x="400" y="380" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="700" fill="#1C1917">${safeTitle}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

export function handleImageError(event, title, category) {
  const img = event.currentTarget;
  if (img.dataset.fallbackApplied === 'true') return;
  img.dataset.fallbackApplied = 'true';
  img.src = createFallbackImage(title, category);
}
