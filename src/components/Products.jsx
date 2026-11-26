import React, { useState } from "react";
import "./Products.css";
import labBg from "../assets/labbg.jpg";
// ✅ Only 1 glob needed - covers all images
const files = import.meta.glob('../assets/products/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default'
});

function getLocalImage(key) {
  if (!key) return '';

  const clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const target = clean(key);

  // ✅ Alias map for mis-spelled keys - keeps output same
  const ALIAS = {
    icthammol: 'ichthammol',
    pottasium: 'potassium',
    salicyclic: 'salicylic',
    procalsys2: 'procalys2',
    mandlis: 'mandls',
  };

  const targets = [target, clean(ALIAS[key] || '')].filter(Boolean);
  const entries = Object.entries(files);

  for (const t of targets) {
    const exact = entries.find(([p]) => {
      const base = (p.split('/').pop() || '').split('.')[0];
      return clean(base) === t;
    });
    if (exact) return exact[1];
  }

  // Fallback: partial match
  const partial = entries.find(([p]) => targets.some(t => clean(p).includes(t)));
  return partial ? partial[1] : '';
}

// ✅ PRIORITY ORDER - As per PRODUCT_PRIORITY_30102026_1.docx
const PRODUCTS = [
  // 1. RINGZOLIN - Packing : 30 X 15 ML
  { name: "Salicylic Acid & Coal Tar Solution - RingzOlin", key: "ringzolin", desc: "For ringworm, itch & eczema - antifungal solution." },
  // 2. JAI BACT - Packing : 12 X 20 GM
  { name: "Jai Bact", key: "whitefield", desc: "Antibacterial ointment for skin infections and wound care." },
  // 3. MAG SULFA PASTE - Packing : 10 X 15 GM
  { name: "Mag Sulfa Paste", key: "mag", desc: "Magnesium sulphate paste for boils, abscess and skin care." },
  // 4. LAXEMA (SODIUM PHOSPHATE ENEMA BP) - Packing : 10 X 100ML
  { name: "Laxema - Sodium Phosphates Enema BP", key: "laxema", desc: "Sodium phosphates enema for bowel preparation and constipation relief." },
  // 5. LAXEMA PLUS (SODIUM PHOSPHATE ENEMA BP) - Packing : 10 X 100ML
  { name: "Laxema Plus - Sodium Phosphates Enema BP", key: "laxemaplus", desc: "Enhanced sodium phosphates enema for quick relief." },
  // 6. PROCALYS - Packing : 10 X 100ML - SAME AS LAXEMA
  { name: "Procalys - Sodium Phosphates Enema BP", key: "procalys", desc: "Sodium phosphates enema for bowel preparation and constipation relief." },
  // 7. PROCALYS - G - Packing : 10 X 100ML - SAME AS LAXEMA
  { name: "Procalys-G - Sodium Phosphates Enema BP", key: "procalys-g", desc: "Sodium phosphates enema for bowel preparation and constipation relief." },
  // 8. ICTHAMMOL GLYCERIN B.P.C - Packing : 10 X 15GM & 12 X 20GM
  { name: "Ichthammol Glycerin B.P.C.", key: "icthammol", desc: "Traditional drawing ointment for boils and skin care." },
  // 9. IODINE TINCTURE I.P 66 - Packing : 12 X 20ML & 12 X 100ML
  { name: "Compound Benzoin Tincture I.P.", key: "tincture", desc: "Essential antiseptic for first aid and wound care." },
  // 10. CLOVE OIL I.P - Packing : 12 X 3ML
  { name: "Clove Oil I.P.", key: "cloveoil", desc: "Pure clove oil for dental care and topical application." },
  // 11. EUCALYPTUS OIL - Packing : 12 X 20ML & 12 X 100ML
  { name: "Eucalyptus Oil", key: "eucalyptus", desc: "Natural eucalyptus oil for cold relief and external use." },
  // 12. CUTISAL (SALICYLIC ACID OINTMENT IP 6% TUBE)
  { name: "Cutisal - Salicylic Acid Ointment I.P. 6% w/w", key: "cutisalointment", desc: "Keratolytic ointment for warts, corns and skin care." },
  // 13. MANDIL'S PAINT - Packing : 12 X 20GM
  { name: "Mandl's Paint - Compound Iodine Paint B.P.C.", key: "mandlis", desc: "Compound iodine paint for throat and oral cavity care." },
  // 14. MEBROMIN SOLUTION USP-NF-XII - Packing : 12 X 20ML
  { name: "Merbromin Solution I.P.", key: "merbromin", desc: "Topical antiseptic solution for minor cuts and wounds." },
  // 15. LIQUID PARAFFIN I.P - Packing : 12 X 100ML, 30 X 450ML
  { name: "Liquid Paraffin I.P.", key: "liquidparaffin", desc: "Light liquid paraffin for skin protection and laxative use." },
  // 16. GLYCERIN I.P - Packing : 12 X 20GM, 12 X 100GM
  { name: "Glycerin I.P. (Glycerol)", key: "glycerin", desc: "Pure glycerol for skin moisturization and pharmaceutical use." },
  // 17. HYDROGEN PEROXIDE SOLUTION - Packing : 12 X 100ML, 30 X 450ML
  { name: "Hydrogen Peroxide Solution", key: "hydrogen", desc: "Antiseptic solution for wound cleaning and disinfection." },
  // 18. POTASSIUM PERMANGANATE - Packing : 24 X 5GM & 450GM
  { name: "Potassium Permanganate", key: "pottasium", desc: "Antiseptic crystals for wound wash and skin disinfection." },
  // 19. BORIC ACID I.P - Packing : 100 X 10GM, 100GM & 450GM
  { name: "Boric Acid I.P.", key: "boricacid", desc: "Antiseptic powder for skin care and pharmaceutical use." },

  // --- Extra products from old code - kept after priority list ---
  { name: "Compound Benzoic Acid Ointment I.P.", key: "whitefield", desc: "Compound benzoic acid ointment for fungal skin infections and routine care." },
  { name: "Calamine Lotion I.P.", key: "calamine", desc: "Soothing lotion for itching, rashes and everyday skin protection." },
  { name: "Merbromin NF", key: "merbrominnf", desc: "New formulation antiseptic solution for cuts and wounds." },
  { name: "Procalys 2", key: "procalsys2", desc: "Sodium phosphates enema for bowel preparation and constipation relief." },
  { name: "Cutisal Ointment", key: "cutisal", desc: "Antifungal ointment for skin infections and itching." },
  { name: "Salicylic Acid Ointment I.P. 6% w/w", key: "salicyclic", desc: "Keratolytic ointment for warts, corns and skin care." },
];

function Products() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <section 
        className="jai-products-section" 
        id="products"
        style={{
          backgroundImage: `url(${labBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="jai-products-container">
          <div className="jai-products-heading">
            <span className="jai-products-label">QUALITY YOU CAN TRUST</span>
            <h2>Our <span>Products</span></h2>
            <p>Explore our pharmaceutical product range, developed with a commitment to quality, care and reliability.</p>
            <div className="jai-heading-decoration"><span></span><span></span><span></span></div>
          </div>

          <div className="jai-products-grid">
            {PRODUCTS.map((p, i) => {
              const img = getLocalImage(p.key);
              return (
                <article className="jai-product-card" key={i}>
                  <div className="jai-product-image">
                    <div className="jai-product-image-inner">
                      {img ? <img src={img} alt={p.name} loading="lazy" /> : <span className="jai-image-missing">{p.key} not found</span>}
                    </div>
                  </div>
                  <div className="jai-product-content">
                    <div className="jai-product-category">PHARMACEUTICAL PRODUCT</div>
                    <h3>{p.name}</h3>
                    <p>{p.desc}</p>
                    {/* UPDATED BUTTON - SAME FOR ALL CARDS */}
                    <button className="jai-product-button" onClick={() => setSelected({ ...p, img })}>
                      <span>View Product</span>
                      <span className="jai-product-arrow">↗</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="jai-products-footer">
            <span></span>
            <p>Committed to Quality. Dedicated to Care.</p>
            <span></span>
          </div>
        </div>
      </section>

      {selected && (
        <div className="jai-modal-overlay" onClick={() => setSelected(null)}>
          <div className="jai-product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="jai-modal-close" onClick={() => setSelected(null)} aria-label="Close product details">×</button>
            <div className="jai-modal-image">{selected.img && <img src={selected.img} alt={selected.name} />}</div>
            <div className="jai-modal-content">
              <span className="jai-modal-label">JAI PHARMA PRODUCT</span>
              <h3>{selected.name}</h3>
              <p>{selected.desc}</p>
              <div className="jai-modal-buttons">
                <button className="jai-modal-cancel" onClick={() => setSelected(null)}>Close</button>
                <button className="jai-modal-enquiry" onClick={() => { setSelected(null); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>Enquiry →</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Products;