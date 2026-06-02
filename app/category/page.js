'use client';
import { useState } from 'react';

/* ─── DATA ─── */
const catArticles = [
  {
    title: 'Where to Buy JUUL in South Korea (2026): Authentic Pods, Prices & Availability Guide',
    desc: 'JUUL remains one of the most searched vape brands in South Korea in 2026. Its compact design and strong salt nicotine delivery make it consistently in demand...',
    date: 'May 9, 2026', read: '8 min read', country: 'South Korea', label: 'GUIDE'
  },
  {
    title: 'Best Vapes for Beginners in South Korea (2026): Easy Devices with Smooth Nicotine Hit',
    desc: 'Starting your vaping journey in South Korea can be overwhelming. This guide covers the best beginner-friendly devices available locally in 2026...',
    date: 'May 5, 2026', read: '6 min read', country: 'South Korea', label: 'GUIDE'
  },
  {
    title: 'How to Quit Smoking with Vaping in South Korea: Step-by-Step Guide for Heavy Smokers',
    desc: 'Many former smokers in South Korea are turning to vaping as a cessation tool. This guide walks through the best approach, devices, and nicotine strengths...',
    date: 'Apr 28, 2026', read: '11 min read', country: 'South Korea', label: 'GUIDE'
  },
  {
    title: 'Top Vape Brands in South Korea (2026): Most Popular Devices, Pods & E-Liquids Ranked',
    desc: 'A comprehensive ranking of the top vaping brands available in South Korea this year, based on sales data, user reviews, and availability...',
    date: 'Apr 20, 2026', read: '9 min read', country: 'South Korea', label: 'GUIDE'
  }
];

export default function CategoryPage() {
  return (
    <div className="cat-page-wrap">
      {/* Breadcrumbs */}
      <div className="breadcrumbs-area">
        <div className="container-main">
          <div className="breadcrumbs">Home &nbsp;›&nbsp; <span>Guides</span></div>
        </div>
      </div>

      {/* Header */}
      <div className="cat-header" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #2d3a6e 100%)' }}>
        <div className="container-main">
          <div className="cat-header-inner">
            <div className="cat-label">BROWSE CATEGORY</div>
            <h1 className="cat-title">Vaping Guides</h1>
            <p className="cat-desc">Step-by-step guides, beginner tips, and expert advice on vaping devices, usage, and best practices across Asia and beyond.</p>
            <div className="cat-stats">
              <div className="cat-stat"><span>340+</span> Guides Published</div>
              <div className="cat-stat"><span>12</span> Countries Covered</div>
              <div className="cat-stat"><span>Weekly</span> New Content</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container-main section">
        {/* Filters */}
        <div className="filters-bar">
          <div className="filter-tabs">
            {['All Guides', 'Beginner', 'Buying Guide', 'South Korea', 'Japan', 'Devices', 'Pods'].map((f, i) => (
              <div key={i} className={`filter-tab ${i === 0 ? 'active' : ''}`}>{f}</div>
            ))}
          </div>
          <div className="sort-box">
            Sort: <span>Latest</span>
          </div>
        </div>

        <div className="cat-grid-2">
          {/* Articles List */}
          <div className="articles-col">
            {catArticles.map((art, i) => (
              <div key={i} className="cat-article-card">
                <div className="cat-art-img" />
                <div className="cat-art-body">
                  <div className="cat-art-badge">{art.label}</div>
                  <h3 className="cat-art-title">{art.title}</h3>
                  <p className="cat-art-desc">{art.desc}</p>
                  <div className="cat-art-meta">
                    {art.date} &nbsp;·&nbsp; {art.read} &nbsp;·&nbsp; {art.country}
                    <a href="#" className="read-more-link">Read article →</a>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Pagination */}
            <div className="pagination">
              <div className="pag-btn disabled">‹</div>
              <div className="pag-btn active">1</div>
              <div className="pag-btn">2</div>
              <div className="pag-btn">3</div>
              <div className="pag-dots">...</div>
              <div className="pag-btn">12</div>
              <div className="pag-btn">›</div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar-col">
            <div className="side-box">
              <div className="side-box-title">Top Guides This Week</div>
              {[
                { n: 1, t: 'Where to Buy JUUL in South Korea' },
                { n: 2, t: 'Best Vapes for Beginners (2026)' },
                { n: 3, t: 'How to Quit Smoking with Vaping' }
              ].map(item => (
                <div key={item.n} className="side-list-item">
                  <span className="side-num">{item.n}</span>
                  <span className="side-text">{item.t}</span>
                </div>
              ))}
            </div>

            <div className="side-box">
              <div className="side-box-title">Browse by Country</div>
              {[
                { c: 'South Korea', q: '42 guides' },
                { c: 'Japan', q: '28 guides' },
                { c: 'USA', q: '19 guides' },
                { c: 'UAE', q: '15 guides' },
                { c: 'UK', q: '24 guides' }
              ].map((item, i) => (
                <div key={i} className="side-country-item">
                  <span>{item.c}</span>
                  <span className="side-q">{item.q}</span>
                </div>
              ))}
            </div>

            <div className="side-box side-newsletter">
              <div className="side-nl-title">Newsletter</div>
              <div className="side-nl-sub">Get latest guides in your inbox</div>
              <input placeholder="your@email.com" className="side-nl-input" />
              <button className="side-nl-btn">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
