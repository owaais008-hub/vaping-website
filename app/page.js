'use client';
import { useState } from 'react';
import Link from 'next/link';

/* ─── DATA ─── */
const sidePosts = [
  { badge: 'review', label: 'Review', title: 'Mary Disposable Vape South Korea: Flavours & Performance', date: 'May 9, 2026' },
  { badge: 'news',   label: 'News',   title: 'Lost Mary Disposable Vape in South Korea: Why It\'s So Popular', date: 'May 8, 2026' },
  { badge: 'guide',  label: 'Guide',  title: 'Where to Buy JUUL in South Korea (2026): Authentic Pods', date: 'May 8, 2026' },
];

const catTabs = ['All', 'News', 'Guides', 'Reviews', 'Comparisons', 'Vape Laws', 'Flavours'];

const articles = [
  { badge: 'news',   label: 'News',   title: 'China classifies nicotine pouches under strict tobacco regulations', date: 'May 9, 2026', read: '5 min read' },
  { badge: 'guide',  label: 'Guide',  title: 'JUUL2 vs JUUL Original in South Korea (2026): Which Pods Are Better?', date: 'May 8, 2026', read: '7 min read' },
  { badge: 'review', label: 'Review', title: 'Heated Tobacco vs Vaping in South Korea: Key Differences & Health Impact', date: 'May 7, 2026', read: '9 min read' },
];

const brands = [
  { emoji: '🔵', name: 'JUUL' },
  { emoji: '🟡', name: 'Elf Bar' },
  { emoji: '⚪', name: 'ZYN' },
  { emoji: '🔴', name: 'Reds' },
  { emoji: '🟠', name: 'IQOS' },
  { emoji: '🟢', name: 'Vuse' },
  { emoji: '🔵', name: 'Smok' },
  { emoji: '⚫', name: 'Uwell' },
  { emoji: '🟣', name: 'Voopoo' },
  { emoji: '🔷', name: 'Geekvape' },
];

const countries = [
  { flag: '🇰🇷', code: 'KR', name: 'South Korea' },
  { flag: '🇯🇵', code: 'JP', name: 'Japan' },
  { flag: '🇨🇳', code: 'CN', name: 'China' },
  { flag: '🇦🇪', code: 'AE', name: 'UAE' },
  { flag: '🇬🇧', code: 'GB', name: 'UK' },
  { flag: '🇺🇸', code: 'US', name: 'USA' },
  { flag: '🇦🇺', code: 'AU', name: 'Australia' },
  { flag: '🇵🇰', code: 'PK', name: 'Pakistan' },
];

/* ─── BADGE HELPER ─── */
function Badge({ type, label }) {
  return <span className={`badge badge-${type}`}>{label}</span>;
}

/* ─── HERO ─── */
function Hero() {
  return (
    <div className="hero-section">
      <div className="hero-inner">
        <div className="hero-grid">
          <div className="hero-main">
            <div className="hero-main-bg" />
            <div className="hero-main-content">
              <Badge type="guide" label="Guide" />
              <div className="hero-main-title">
                Getting Scammed (2026) — How to Spot Counterfeit Vapes in South Korea
              </div>
              <div className="hero-main-meta">May 9, 2026 &nbsp;·&nbsp; 8 min read &nbsp;·&nbsp; by VapingLaw</div>
            </div>
          </div>
          <div className="hero-sidebar-posts">
            {sidePosts.map((post, i) => (
              <div key={i} className="hero-side-card">
                <div className="hero-side-img" />
                <div className="hero-side-body">
                  <Badge type={post.badge} label={post.label} />
                  <div className="hero-side-title">{post.title}</div>
                  <div className="hero-side-meta">{post.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── LATEST ARTICLES ─── */
function LatestArticles() {
  const [activeTab, setActiveTab] = useState('All');
  return (
    <div className="section">
      <div className="sec-head">
        <span className="sec-title"><span className="sec-title-line">Latest Articles</span></span>
        <Link className="sec-link" href="/category">Browse all →</Link>
      </div>
      <div className="cat-tabs">
        {catTabs.map(tab => (
          <div
            key={tab}
            className={`cat-tab${activeTab === tab ? ' active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>
      <div className="posts-grid-3">
        {articles.map((art, i) => (
          <Link key={i} href="/blog-single" style={{ textDecoration: 'none' }}>
            <div className="post-card">
              <div className="post-card-img">
                <div className="post-card-img-inner">
                  <div className="img-placeholder-icon" />
                </div>
              </div>
              <div className="post-card-body">
                <Badge type={art.badge} label={art.label} />
                <div className="post-card-title">{art.title}</div>
                <div className="post-card-meta">
                  <span>{art.date}</span>
                  <span>{art.read}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── FEATURED BRANDS ─── */
function FeaturedBrands() {
  return (
    <div className="brands-strip">
      <div className="brands-strip-inner">
        <div className="sec-head" style={{ marginBottom: 0 }}>
          <span className="sec-title"><span className="sec-title-line">Featured Vaping Brands</span></span>
          <Link className="sec-link" href="/brand">All brands →</Link>
        </div>
        <div className="brand-chips">
          {brands.map((b, i) => (
            <Link key={i} href="/brand" className="brand-chip" style={{ textDecoration: 'none' }}>
              {b.emoji} {b.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── VAPING LAWS BY COUNTRY ─── */
function CountryLaws() {
  return (
    <div className="section">
      <div className="sec-head">
        <span className="sec-title"><span className="sec-title-line">Vaping Laws by Country</span></span>
        <Link className="sec-link" href="/country">All countries →</Link>
      </div>
      <div className="country-grid-hp">
        {countries.map((c, i) => (
          <Link key={i} href="/country" className="country-item" style={{ textDecoration: 'none' }}>
            <span className="country-code">{c.code}</span>
            <div className="country-name">{c.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── NEWSLETTER ─── */
function Newsletter() {
  return (
    <div className="newsletter-bar">
      <div className="nl-inner">
        <div className="nl-text">
          <div className="nl-heading">Get the Latest Vaping News</div>
          <div className="nl-sub">News, laws, reviews &amp; guides — straight to your inbox</div>
        </div>
        <div className="nl-form">
          <input className="nl-input" placeholder="Enter your email address" />
          <button className="nl-btn">Subscribe Now</button>
        </div>
        <div className="nl-stats">
          <div className="nl-stat">
            <div className="nl-stat-num">38K+</div>
            <div className="nl-stat-label">Readers</div>
          </div>
          <div className="nl-stat">
            <div className="nl-stat-num">5K+</div>
            <div className="nl-stat-label">Articles</div>
          </div>
          <div className="nl-stat">
            <div className="nl-stat-num">1.2K+</div>
            <div className="nl-stat-label">Reviews</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── PAGE ─── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <LatestArticles />
      <FeaturedBrands />
      <CountryLaws />
      <div style={{ background: 'var(--navy)' }}>
        <Newsletter />
      </div>
    </>
  );
}
