'use client';
import Link from 'next/link';

export default function BrandPage() {
  return (
    <div className="cat-page-wrap">
      {/* Breadcrumbs */}
      <div className="breadcrumbs-area">
        <div className="container-main">
          <div className="breadcrumbs">Home &nbsp;›&nbsp; Brands &nbsp;›&nbsp; <span>JUUL</span></div>
        </div>
      </div>

      {/* Brand Header */}
      <div className="brand-header">
        <div className="container-main">
          <div className="brand-header-grid">
            <div className="brand-logo-box">JUUL</div>
            <div className="brand-info">
              <h1 className="brand-title">JUUL Labs</h1>
              <p className="brand-tagline">American e-cigarette company - Pod-based nicotine delivery system</p>
              <div className="brand-tags">
                <span>Pod Systems</span>
                <span>Salt Nicotine</span>
                <span>USA Origin</span>
                <span>Available in South Korea</span>
                <span>Since 2015</span>
              </div>
              <div className="brand-stats-row">
                <div className="b-stat"><span>4.2★</span> Avg Rating</div>
                <div className="b-stat"><span>24</span> Articles</div>
                <div className="b-stat"><span>8</span> Products</div>
                <div className="b-stat"><span>30+</span> Countries</div>
              </div>
            </div>
            <div className="brand-actions">
              <button className="btn-dark">View All Products</button>
              <button className="btn-outline">Read Reviews</button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-main section">
        <div className="cat-grid-2">
          {/* Main Column */}
          <div className="brand-main-col">
            {/* Products Section */}
            <div className="sec-head">
              <span className="sec-title"><span className="sec-title-line">JUUL Products</span></span>
              <button className="sec-link-btn">All products →</button>
            </div>
            <div className="brand-products-grid">
              {[
                { name: 'JUUL2 Starter Kit', type: 'Pod System', rating: '4.2' },
                { name: 'JUUL Original', type: 'Pod System', rating: '4.0' },
                { name: 'JUUL2 Menthol Pod', type: 'Replacement Pod', rating: '4.5' }
              ].map((p, i) => (
                <div key={i} className="product-card">
                  <div className="product-img-box" />
                  <div className="product-body">
                    <div className="p-name">{p.name}</div>
                    <div className="p-type">{p.type}</div>
                    <div className="p-rating">★★★★☆ {p.rating}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Articles Section */}
            <div className="sec-head" style={{ marginTop: '40px' }}>
              <span className="sec-title"><span className="sec-title-line">JUUL Articles</span></span>
              <button className="sec-link-btn">All articles →</button>
            </div>
            <div className="brand-articles-list">
              {[
                { t: 'JUUL2 vs JUUL Original: Which Pods Are Better Worth Buying in 2026?', d: 'A detailed comparison of both JUUL generations covering battery, flavours, and pod availability in South Korea.' },
                { t: 'Where to Buy JUUL in South Korea (2026): Authentic Pods, Prices & Availability', d: 'Finding authentic JUUL pods in Korea is not always straightforward. This guide covers verified stores and online options.' }
              ].map((a, i) => (
                <div key={i} className="cat-article-card">
                  <div className="cat-art-img" style={{ width: '120px' }} />
                  <div className="cat-art-body" style={{ padding: '15px' }}>
                    <span className="badge badge-guide">GUIDE</span>
                    <h3 style={{ fontSize: '14px', marginTop: '5px' }}>{a.t}</h3>
                    <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '8px 0' }}>{a.d}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: 'var(--gray-400)' }}>
                      <span>May 8, 2026</span>
                      <Link href="/blog-single" style={{ color: 'var(--navy)', fontWeight: '600' }}>Read →</Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Availability Section */}
            <div className="sec-head" style={{ marginTop: '40px' }}>
              <span className="sec-title"><span className="sec-title-line">Country Availability</span></span>
            </div>
            <div className="availability-grid">
              {[
                { c: 'South Korea', s: 'Available', sc: 'avail' },
                { c: 'USA', s: 'Available', sc: 'avail' },
                { c: 'UK', s: 'Available', sc: 'avail' },
                { c: 'Australia', s: 'Banned', sc: 'banned' },
                { c: 'Japan', s: 'Restricted', sc: 'rest' },
                { c: 'UAE', s: 'Available', sc: 'avail' },
                { c: 'China', s: 'Banned', sc: 'banned' },
                { c: 'Pakistan', s: 'Restricted', sc: 'rest' }
              ].map((item, i) => (
                <div key={i} className="avail-item">
                  <div className="avail-left">
                    <span className="avail-code">{item.c.substring(0,2).toUpperCase()}</span>
                    <span className="avail-name">{item.c}</span>
                  </div>
                  <span className={`avail-status ${item.sc}`}>{item.s}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="sidebar-col">
            <div className="side-box">
              <div className="side-box-title">Overall Rating</div>
              <div className="side-rating-big">4.2</div>
              <div className="side-rating-stars">★★★★☆</div>
              <div style={{ fontSize: '10px', color: 'var(--gray-400)', textAlign: 'center', marginBottom: '15px' }}>Based on 1,240 reviews</div>
              {[645, 272, 136, 62, 25].map((val, i) => (
                <div key={i} className="rating-bar-row">
                  <span>{5-i}</span>
                  <div className="rating-bar-bg"><div className="rating-bar-fill" style={{ width: `${(val/645)*100}%` }} /></div>
                  <span className="rating-count">{val}</span>
                </div>
              ))}
            </div>

            <div className="side-box">
              <div className="side-box-title">Similar Brands</div>
              {[
                { b: 'Elf Bar', t: 'Disposables', r: '4.4' },
                { b: 'Vuse', t: 'Pod Systems', r: '4.1' },
                { b: 'IQOS', t: 'Heated Tobacco', r: '4.3' }
              ].map((brand, i) => (
                <div key={i} className="similar-brand-row">
                  <div className="sb-logo" />
                  <div className="sb-info">
                    <div className="sb-name">{brand.b}</div>
                    <div className="sb-type">{brand.t}</div>
                  </div>
                  <div className="sb-rating">★ {brand.r}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
