'use client';

import React, { useState } from 'react';

export function SiteFooter() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("YOU'RE ON THE RESTOCK LIST (DEMO).");
    setEmail('');
  };

  return (
    <footer className="is-dark" id="contact">
      <div className="cols wrap">
        <div>
          <a href="#top" className="logo" style={{ marginBottom: '1.2rem' }}>
            <span
              className="logo-mark"
              style={{ background: 'var(--bone)', color: 'var(--carbon)' }}
            >
              K
            </span>
            <span className="logo-word">
              KURT USA<small style={{ color: '#A3A097' }}>K9 PROTECTION · MFG.</small>
            </span>
          </a>
          <p className="muted" style={{ maxWidth: '22rem' }}>
            Demanet bite suits and K9 training equipment, handmade in San Antonio, TX.
          </p>
        </div>

        <div>
          <h4 className="label">Shop</h4>
          <ul>
            <li>
              <a href="#lineup">Demanet suits</a>
            </li>
            <li>
              <a href="#catalog">Arm &amp; leg sleeves</a>
            </li>
            <li>
              <a href="#catalog">Harnesses &amp; vests</a>
            </li>
            <li>
              <a href="#catalog">Tugs &amp; bite developers</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="label">Help</h4>
          <ul>
            <li>
              <a href="#custom">Custom shop</a>
            </li>
            <li>
              <a href="#contact">Return &amp; refund policy</a>
            </li>
            <li>
              <a href="#contact">Testimonials</a>
            </li>
            <li>
              <a href="#contact">About</a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="label">Contact</h4>
          <ul className="mono">
            <li>252 509-4211</li>
            <li>kurtusamfg@gmail.com</li>
            <li>San Antonio, TX 78233</li>
          </ul>
          <form className="news" id="news" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email for restocks"
              aria-label="Email"
            />
            <button type="submit">JOIN</button>
          </form>
          <p className="mono signal" id="news-msg" style={{ marginTop: '.6rem', minHeight: '1.2em' }}>
            {message}
          </p>
        </div>
      </div>

      <div className="giant" aria-hidden="true">
        KURT USA
      </div>
    </footer>
  );
}
