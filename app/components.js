'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const pageNavLinks = [
  { name: 'Homepage', icon: '🏠', path: '/' },
  { name: 'Category Page', icon: '📂', path: '/category' },
  { name: 'Brand Page', icon: '🏷️', path: '/brand' },
  { name: 'Country Page', icon: '🌍', path: '/country' },
  { name: 'Blog Single', icon: '📄', path: '/blog-single' },
];

export function PageSwitcher() {
  const pathname = usePathname();
  return (
    <div className="page-switcher">
      <div className="ps-inner">
        {pageNavLinks.map((link, i) => (
          <Link key={i} href={link.path} className={`ps-link ${pathname === link.path ? 'active' : ''}`}>
            <span>{link.icon}</span> {link.name}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <Link className="logo-wrap" href="/">
          <div className="logo-icon">VL</div>
          <div className="logo-text">Vaping <span>Laws</span></div>
        </Link>
        <div className="nav-links">
          {['Guides', 'Reviews', 'Comparisons', 'Flavours', 'Vape Laws', 'News'].map(link => (
            <Link
              key={link}
              className={`nav-link ${link === 'Guides' && pathname === '/category' ? 'active' : ''}`}
              href={link === 'Guides' ? '/category' : '#'}
            >
              {link}
            </Link>
          ))}
        </div>
        <div className="nav-right">
          <select className="lang-sel" defaultValue="en">
            <option value="en">🌐 EN</option>
            <option value="ko">🇰🇷 KO</option>
            <option value="ja">🇯🇵 JA</option>
          </select>
          <div className="search-box">
            <svg width="12" height="12" fill="none" stroke="#9B9A94" strokeWidth="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input placeholder="Search articles..." />
          </div>
        </div>
      </div>
    </nav>
  );
}

export function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-inner">
        <span className="ticker-item"><span style={{color:'#ff4444'}}>🔴 BREAKING:</span> China classifies nicotine pouches under tobacco regulations</span>
        <span className="ticker-dot">•</span>
        <span className="ticker-item">New FDA vaping regulations effective immediately in USA</span>
        <span className="ticker-dot">•</span>
        <span className="ticker-item">South Korea bans flavoured disposable vapes 2026</span>
        <span className="ticker-dot">•</span>
        <span className="ticker-item"><span style={{color:'#ff4444'}}>🔴 BREAKING:</span> China classifies nicotine pouches under tobacco regulations</span>
        <span className="ticker-dot">•</span>
        <span className="ticker-item">New FDA vaping regulations effective immediately in USA</span>
        <span className="ticker-dot">•</span>
        <span className="ticker-item">South Korea bans flavoured disposable vapes 2026</span>
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <div className="site-footer">
      <div className="footer-top">
        <div className="footer-logo-area">
          <div className="footer-logo">
            <div className="footer-logo-icon">VL</div>
            <div className="footer-logo-text">Vaping Laws</div>
          </div>
          <div className="footer-desc">
            Helping you navigate the vaping industry since 2021. Expert verified
            content covering laws, reviews &amp; guides across 50+ countries.
          </div>
        </div>
        <div>
          <div className="footer-col-title">Categories</div>
          {['Guides', 'Reviews', 'Comparisons', 'Vape Laws', 'News'].map(l => (
            <a key={l} className="footer-link" href="#">{l}</a>
          ))}
        </div>
        <div>
          <div className="footer-col-title">Top Brands</div>
          {['JUUL', 'Elf Bar', 'ZYN', 'IQOS', 'Vuse'].map(l => (
            <a key={l} className="footer-link" href="#">{l}</a>
          ))}
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          {['About Us', 'Privacy Policy', 'Terms & Conditions', 'Contact', 'Advertise'].map(l => (
            <a key={l} className="footer-link" href="#">{l}</a>
          ))}
        </div>
      </div>
      <div className="footer-bottom-wrap">
        <div className="footer-bottom">
          <div className="footer-copy">© 2026 VapingLaws.com · All Rights Reserved · vapinglaws.com</div>
          <div className="footer-socials">
            {['f', 't', 'in', 'yt'].map(s => (
              <div key={s} className="social-btn">{s}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
