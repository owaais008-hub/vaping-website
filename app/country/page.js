'use client';
import Link from 'next/link';

export default function CountryPage() {
  return (
    <div className="cat-page-wrap">
      {/* Breadcrumbs */}
      <div className="breadcrumbs-area">
        <div className="container-main">
          <div className="breadcrumbs">Home &nbsp;›&nbsp; Countries &nbsp;›&nbsp; <span>South Korea</span></div>
        </div>
      </div>

      {/* Country Header */}
      <div className="country-header-navy" style={{ background: 'linear-gradient(135deg, var(--navy) 0%, #1e3a5f 100%)' }}>
        <div className="container-main">
          <div className="country-header-flex">
            <div className="country-header-left">
              <h1 className="country-title-large">Vaping Laws in South Korea</h1>
              <p className="country-meta-text">Updated May 2026 · Tobacco Business Act (담배사업법) · Ministry of Health</p>
              <div className="status-pill restricted">● Restricted — Legal with Regulations</div>
            </div>
            <div className="last-updated-box">
              <div className="lub-label">Last Updated</div>
              <div className="lub-date">May 9, 2026</div>
              <div className="lub-review">Next review: Q3 2026</div>
            </div>
          </div>
        </div>
      </div>

      {/* Regulation Grid Section */}
      <div className="container-main" style={{ marginTop: '40px', position: 'relative', zIndex: 10 }}>
        <div className="law-grid">
          {[
            { icon: '🚬', title: 'E-cigarettes', val: 'Legal', desc: 'Permitted for adults 19+. Sold in licensed tobacco retailers.', color: 'var(--gold)' },
            { icon: '🍓', title: 'Flavoured Vapes', val: 'Restricted', desc: 'Flavoured disposables banned from June 2026 under new regulations.', color: '#FF8800' },
            { icon: '🏪', title: 'Where to Buy', val: 'Retail Stores', desc: 'Tobacco shops, convenience stores (GS25, CU). Online sales restricted.', color: 'var(--gold)' },
            { icon: '🔞', title: 'Minimum Age', val: '19 Years', desc: 'ID verification required. Strict enforcement at point of sale.', color: 'var(--gold)' },
            { icon: '📦', title: 'Nicotine Limit', val: 'No Hard Limit', desc: 'High-strength nicotine products available. Labelling required.', color: 'var(--gold)' },
            { icon: '✈️', title: 'Travel/Import', val: 'Personal Use', desc: 'Personal import allowed. Commercial import requires licence.', color: 'var(--gold)' }
          ].map((law, i) => (
            <div key={i} className="law-card">
              <div className="law-card-icon" style={{ fontSize: '24px', marginBottom: '12px' }}>{law.icon}</div>
              <div className="law-card-title" style={{ fontSize: '13px', fontWeight: '700', color: 'var(--navy)', marginBottom: '4px' }}>{law.title}</div>
              <div className="law-card-value" style={{ fontSize: '15px', fontWeight: '700', color: law.color, marginBottom: '6px' }}>{law.val}</div>
              <div className="law-card-desc" style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: '1.5' }}>{law.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-main section">
        <div className="cat-grid-2">
          <div className="content-col">
            <h2 className="sec-title">Current Regulation Overview</h2>
            <p style={{ margin: '20px 0', fontSize: '14px', lineHeight: '1.7', color: 'var(--text)' }}>
              South Korea maintains a sophisticated regulatory framework for electronic nicotine delivery systems (ENDS). Unlike many of its neighbours, Korea treats e-cigarettes as tobacco products under the Tobacco Business Act, ensuring they are subject to standard tobacco taxes and health warnings.
            </p>
            
            <h3 className="sec-title" style={{ fontSize: '18px', marginTop: '40px' }}>Regulation History</h3>
            <div className="timeline" style={{ marginTop: '30px' }}>
              <div className="timeline-item">
                <div className="tl-year">2026</div>
                <div className="tl-content">Introduction of strict flavour bans for all disposable nicotine products.</div>
              </div>
              <div className="timeline-item">
                <div className="tl-year">2024</div>
                <div className="tl-content">Mandatory child-proof packaging and unified health warning labels implemented.</div>
              </div>
              <div className="timeline-item">
                <div className="tl-year">2021</div>
                <div className="tl-content">Tax adjustment bringing synthetic nicotine under the same tax bracket as tobacco-derived nicotine.</div>
              </div>
            </div>
          </div>

          <div className="sidebar-col">
            <div className="side-box">
              <div className="side-box-title">Related Countries</div>
              <div className="country-chips">
                {['Japan', 'China', 'Taiwan', 'Vietnam', 'Thailand', 'Singapore'].map(c => (
                  <span key={c} className="c-chip">{c}</span>
                ))}
              </div>
            </div>

            <div className="side-box">
              <div className="side-box-title">Latest Legal News</div>
              {[
                { t: 'New Tax Laws for E-liquids in Seoul', d: 'May 8, 2026' },
                { t: 'Public Vaping Bans: New Zones Added', d: 'May 5, 2026' },
                { t: 'Customs Alert: Importing Vapes to Korea', d: 'May 2, 2026' }
              ].map((n, i) => (
                <div key={i} className="side-article-link">
                  <div className="sal-title">{n.t}</div>
                  <div className="sal-date">{n.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
