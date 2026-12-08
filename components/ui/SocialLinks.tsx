function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M14 4v10.2a3.3 3.3 0 1 1-3.3-3.3c.3 0 .6 0 .9.1" />
      <path d="M14 4c.3 2 1.8 3.6 3.8 3.9" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M15.5 8.5h-2a1.5 1.5 0 0 0-1.5 1.5v2h3.3l-.5 3H12v7h-3v-7H7v-3h2v-2.3A4.2 4.2 0 0 1 13.5 5h2v3.5z" />
    </svg>
  );
}

export function SocialLinks() {
  return (
    <div className="social-row">
      <span className="social-row__label">Follow us</span>
      <a className="social-row__link" href="https://www.instagram.com/barranddaycoffee" target="_blank" rel="noopener noreferrer">
        <InstagramIcon />
        Instagram
      </a>
      <a className="social-row__link" href="https://www.tiktok.com/@barranddaycoffee" target="_blank" rel="noopener noreferrer">
        <TikTokIcon />
        TikTok
      </a>
      <a className="social-row__link" href="https://www.facebook.com/barranddaycoffee" target="_blank" rel="noopener noreferrer">
        <FacebookIcon />
        Facebook
      </a>
    </div>
  );
}
