// Data source for the cert cards. To move the backend later (Cloudflare Worker, M365, etc.),
// change only this address. It must answer ?api=card&t=TOKEN with { ok, card } JSON.
window.CERT_CARDS_API = 'https://script.google.com/macros/s/AKfycbwA-oDHt3RaZu_0zUiuglkByl0m_gNpJwYCqP8B-Gdd0tZB-vMOgkvgWm2uReJ2e6TajA/exec';
