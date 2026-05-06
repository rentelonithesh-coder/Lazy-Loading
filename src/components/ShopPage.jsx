import { useState, useMemo, useEffect } from "react";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";

// ── constants ────────────────────────────────────────────────────────────────
const CATEGORIES = ["All", "Sedans", "SUVs", "Trucks", "Sports", "Accessories"];
const BATCH_SIZE = 10;

const PRODUCTS = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  name: `Vehicle Model ${i + 1}`,
  category: CATEGORIES[1 + (i % (CATEGORIES.length - 1))],
  price: 15000 + i * 3200,
  sold: i % 7 === 0,
  emoji: ["🚗", "🚙", "🛻", "🏎️", "🔧"][i % 5],
}));

// ── ProductCard ───────────────────────────────────────────────────────────────
function ProductCard({ product, inCart, onAdd, onRemove }) {
  return (
    <div style={cs.card}>
      <div style={cs.imgBox}>
        <span style={{ fontSize: 44 }}>{product.emoji}</span>
        {product.sold && <div style={cs.soldBadge}>SOLD</div>}
      </div>
      <div style={cs.body}>
        <div style={cs.cat}>{product.category}</div>
        <div style={cs.name}>{product.name}</div>
        <div style={cs.price}>${product.price.toLocaleString()}</div>
        <button
          disabled={product.sold}
          onClick={() => (inCart ? onRemove(product.id) : onAdd(product))}
          style={{ ...cs.btn, ...(product.sold ? cs.btnSold : inCart ? cs.btnRemove : cs.btnAdd) }}
        >
          {product.sold ? "Unavailable" : inCart ? "Remove" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

const cs = {
  card: {
    background: "#16213e",
    border: "1px solid #1f3460",
    borderRadius: 16,
    overflow: "hidden",
    animation: "fadeUp 0.4s ease both",
  },
  imgBox: {
    position: "relative",
    height: 130,
    background: "#0f3460",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  soldBadge: {
    position: "absolute", top: 10, right: 10,
    background: "#e94560", color: "#fff",
    fontSize: 10, fontWeight: 800,
    padding: "3px 8px", borderRadius: 99, letterSpacing: "0.08em",
  },
  body: { padding: "14px 16px 18px" },
  cat: { fontSize: 10, color: "#4a90d9", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 5, fontWeight: 700 },
  name: { fontSize: 14, fontWeight: 700, color: "#e0e6f0", marginBottom: 5 },
  price: { fontSize: 17, fontWeight: 800, color: "#f0a500", marginBottom: 14 },
  btn: {
    width: "100%", padding: "9px 0", borderRadius: 9,
    border: "none", fontSize: 13, fontWeight: 600,
    cursor: "pointer", transition: "opacity 0.15s",
  },
  btnAdd:    { background: "#e94560", color: "#fff" },
  btnRemove: { background: "rgba(233,69,96,0.15)", color: "#e94560" },
  btnSold:   { background: "#1a2a4a", color: "#4a6080", cursor: "not-allowed" },
};

// ── SkeletonCard — shown while page is loading ────────────────────────────────
function SkeletonCard() {
  return (
    <div style={sk.card}>
      <div style={sk.imgBox} />
      <div style={sk.body}>
        <div style={{ ...sk.line, width: "45%", marginBottom: 8 }} />
        <div style={{ ...sk.line, width: "75%", marginBottom: 8 }} />
        <div style={{ ...sk.line, width: "35%", marginBottom: 18 }} />
        <div style={{ ...sk.btn }} />
      </div>
    </div>
  );
}

const sk = {
  card: {
    background: "#16213e",
    border: "1px solid #1f3460",
    borderRadius: 16,
    overflow: "hidden",
  },
  imgBox: {
    height: 130,
    background: "linear-gradient(90deg, #1a2a4a 25%, #1f3460 50%, #1a2a4a 75%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.4s infinite",
  },
  body: { padding: "14px 16px 18px" },
  line: {
    height: 12,
    borderRadius: 6,
    background: "linear-gradient(90deg, #1a2a4a 25%, #1f3460 50%, #1a2a4a 75%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.4s infinite",
  },
  btn: {
    height: 36,
    borderRadius: 9,
    background: "linear-gradient(90deg, #1a2a4a 25%, #1f3460 50%, #1a2a4a 75%)",
    backgroundSize: "200% 100%",
    animation: "shimmer 1.4s infinite",
  },
};

// ── main ShopPage ─────────────────────────────────────────────────────────────
export default function ShopPage({
  products = PRODUCTS,
  cart     = [],
  onAdd    = () => {},
  onRemove = () => {},
}) {
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy,   setSortBy]   = useState("default");
  const [showSold, setShowSold] = useState(true);
  const [batchSize, setBatchSize] = useState(BATCH_SIZE);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(false);

  const cartIds = new Set(cart.map(c => c.id));

  // ── filtered & sorted master list ──────────────────────────────────────────
  const filtered = useMemo(() => {
    let list = [...products];
    if (!showSold)          list = list.filter(p => !p.sold);
    if (category !== "All") list = list.filter(p => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc")   list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "name")   list.sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, search, category, sortBy, showSold]);

  // reset to page 1 on filter/batchSize change
  useEffect(() => { setCurrentPage(1); }, [filtered, batchSize]);

  const totalItems   = filtered.length;
  const totalPages   = Math.max(1, Math.ceil(totalItems / batchSize));
  const safePage     = Math.min(currentPage, totalPages);
  const startIdx     = (safePage - 1) * batchSize;
  // show ONLY current page's cards — not cumulative
  const visibleCards = filtered.slice(startIdx, startIdx + batchSize);
  const shownCount   = Math.min(safePage * batchSize, totalItems); // X in "X / Y"
  const hasMore      = safePage < totalPages;

  // ── manual page nav with 1s lazy-load delay ────────────────────────────────
  const goToPage = (n) => {
    const target = Math.max(1, Math.min(n, totalPages));
    if (target === safePage || loading) return;
    setLoading(true);
    setTimeout(() => {
      setCurrentPage(target);
      setLoading(false);
    }, 1000);
  };

  // build window of 5 page numbers centred on safePage
  const buildWindow = () => {
    const half = 2;
    let start = Math.max(1, safePage - half);
    let end   = Math.min(totalPages, start + 4);
    if (end - start < 4) start = Math.max(1, end - 4);
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  };
  const pageWindow = buildWindow();

  return (
    <div style={s.page}>
      <style>{`
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes fadeUp  { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: none; } }
      `}</style>

      {/* ── Header ── */}
      <div style={s.header}>
        <h1 style={s.heading}>RENTELO</h1>
        <p style={s.sub}> Bikes & Cars Rentels </p>
      </div>

      {/* ── Toolbar ── */}
      <div style={s.toolbar}>
        <div style={s.searchWrap}>
          <Search size={15} color="#4a90d9" style={{ flexShrink: 0 }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search vehicles or categories…"
            style={s.searchInput}
          />
          {search && (
            <button onClick={() => setSearch("")} style={s.clearBtn}><X size={14} /></button>
          )}
        </div>

        <div style={s.toolbarRight}>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)} style={s.select}>
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name">Name A–Z</option>
          </select>

          <button
            onClick={() => setShowSold(v => !v)}
            style={{ ...s.toggleBtn, ...(showSold ? s.toggleOff : s.toggleOn) }}
          >
            {showSold ? "Hide Sold" : "Show Sold"}
          </button>

          {/* Cards-per-load selector */}
          <div style={s.perPageWrap}>
            <span style={s.perPageLabel}>Load</span>
            <select
              value={batchSize}
              onChange={e => setBatchSize(Number(e.target.value))}
              style={{ ...s.select, minWidth: 64 }}
            >
              {[5, 10, 20].map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            <span style={s.perPageLabel}>at a time</span>
          </div>
        </div>
      </div>

      {/* ── Category tabs ── */}
      <div style={s.tabs}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{ ...s.tab, ...(category === cat ? s.tabActive : {}) }}
          >
            {cat}
            {cat !== "All" && (
              <span style={{ ...s.tabCount, ...(category === cat ? s.tabCountActive : {}) }}>
                {products.filter(p => p.category === cat).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Results counter bar ── */}
      <div style={s.resultBar}>
        <div style={s.resultLeft}>
          {totalItems === 0 ? (
            <span style={s.dimText}>0 results</span>
          ) : (
            <>
              <span style={s.countBig}>{shownCount}</span>
              <span style={s.countSep}>&nbsp;/&nbsp;</span>
              <span style={s.countTotal}>{totalItems}</span>
              <span style={s.dimText}>&nbsp;results</span>
            </>
          )}
        </div>

        {/* Progress bar — fills based on which page we're on */}
        {totalItems > 0 && (
          <div style={s.progressTrack}>
            <div
              style={{
                ...s.progressFill,
                width: `${(safePage / totalPages) * 100}%`,
                transition: "width 0.4s ease",
              }}
            />
          </div>
        )}

        {(search || category !== "All") && (
          <button
            onClick={() => { setSearch(""); setCategory("All"); }}
            style={s.clearFilters}
          >
            <X size={12} />&nbsp;Clear filters
          </button>
        )}
      </div>

      {/* ── Grid ── */}
      {totalItems === 0 ? (
        <div style={s.noResults}>
          <span style={{ fontSize: 52 }}>🔍</span>
          <div style={s.noResultsTitle}>No results found</div>
          <div style={s.noResultsSub}>Try a different search or category</div>
        </div>
      ) : (
        <>
          <div style={s.grid}>
            {loading
              ? Array.from({ length: batchSize }).map((_, i) => <SkeletonCard key={i} />)
              : visibleCards.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    inCart={cartIds.has(p.id)}
                    onAdd={onAdd}
                    onRemove={onRemove}
                  />
                ))
            }
          </div>

          {/* ── Pagination controls ── */}
          {totalPages > 1 && (
            <div style={s.paginationWrapper}>
              <div style={s.pagination}>

                {/* Prev — hidden on page 1 */}
                {safePage > 1 && (
                  <button
                    onClick={() => goToPage(safePage - 1)}
                    disabled={loading}
                    style={{ ...s.pageBtn, ...s.pageBtnNav, ...(loading ? s.pageBtnDisabled : {}) }}
                  >
                    <ChevronLeft size={15} />
                    <span>Prev</span>
                  </button>
                )}

                {/* Page number window */}
                {pageWindow.map(n => (
                  <button
                    key={n}
                    onClick={() => goToPage(n)}
                    disabled={loading}
                    style={{
                      ...s.pageBtn,
                      ...(n === safePage ? s.pageBtnActive : s.pageBtnInactive),
                      ...(loading && n !== safePage ? s.pageBtnDisabled : {}),
                    }}
                  >
                    {n}
                  </button>
                ))}

                {/* Next — hidden on last page */}
                {safePage < totalPages && (
                  <button
                    onClick={() => goToPage(safePage + 1)}
                    disabled={loading}
                    style={{ ...s.pageBtn, ...s.pageBtnNav, ...(loading ? s.pageBtnDisabled : {}) }}
                  >
                    <span>Next</span>
                    <ChevronRight size={15} />
                  </button>
                )}
              </div>

              {/* Page indicator */}
              <div style={s.pageIndicator}>
                {loading
                  ? <span style={{ color: "#4a90d9" }}>Loading page…</span>
                  : <>Page <strong style={s.pageIndicatorNum}>{safePage}</strong> / {totalPages}</>
                }
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// ── styles ────────────────────────────────────────────────────────────────────
const s = {
  page: {
    maxWidth: 1280,
    margin: "0 auto",
    padding: "0 20px 80px",
    background: "#0a0f1e",
    minHeight: "100vh",
  },

  header: { paddingTop: 40, paddingBottom: 28, textAlign: "center" },
  heading: { fontSize: 32, fontWeight: 900, color: "#e0e6f0", margin: 0, letterSpacing: "-0.02em" },
  sub: { fontSize: 14, color: "#4a6080", marginTop: 6 },

  toolbar: { display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" },
  searchWrap: {
    flex: 1, minWidth: 200,
    display: "flex", alignItems: "center", gap: 10,
    padding: "10px 14px",
    background: "#16213e", border: "1px solid #1f3460", borderRadius: 10,
  },
  searchInput: { flex: 1, background: "none", border: "none", color: "#e0e6f0", fontSize: 14, outline: "none" },
  clearBtn: { background: "none", border: "none", color: "#4a6080", cursor: "pointer", padding: 2, display: "flex", alignItems: "center" },
  toolbarRight: { display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" },
  select: {
    padding: "10px 14px", background: "#16213e",
    border: "1px solid #1f3460", borderRadius: 10,
    color: "#e0e6f0", fontSize: 13, outline: "none", cursor: "pointer",
  },
  toggleBtn: { padding: "10px 16px", borderRadius: 10, border: "1px solid #1f3460", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.2s" },
  toggleOff: { background: "#16213e", color: "#7a90a0" },
  toggleOn:  { background: "rgba(233,69,96,0.12)", color: "#e94560", border: "1px solid rgba(233,69,96,0.3)" },
  perPageWrap: { display: "flex", alignItems: "center", gap: 7 },
  perPageLabel: { fontSize: 13, color: "#4a6080", whiteSpace: "nowrap" },

  tabs: { display: "flex", gap: 8, marginBottom: 22, overflowX: "auto", paddingBottom: 4 },
  tab: {
    display: "flex", alignItems: "center", gap: 6,
    padding: "8px 16px", background: "#16213e",
    border: "1px solid #1f3460", borderRadius: 99,
    color: "#7a90a0", fontSize: 13, fontWeight: 500,
    cursor: "pointer", whiteSpace: "nowrap", transition: "all 0.2s", flexShrink: 0,
  },
  tabActive: { background: "#e94560", color: "#fff", border: "1px solid #e94560" },
  tabCount: { background: "#0f1e38", color: "#4a6080", padding: "1px 7px", borderRadius: 99, fontSize: 10, fontWeight: 700 },
  tabCountActive: { background: "rgba(255,255,255,0.2)", color: "#fff" },

  resultBar: { display: "flex", alignItems: "center", gap: 14, marginBottom: 20, flexWrap: "wrap" },
  resultLeft: { display: "flex", alignItems: "baseline", gap: 0 },
  countBig:   { fontSize: 18, fontWeight: 900, color: "#f0a500" },
  countSep:   { fontSize: 14, color: "#2a4060" },
  countTotal: { fontSize: 14, fontWeight: 700, color: "#4a90d9" },
  dimText:    { fontSize: 13, color: "#4a6080" },
  progressTrack: { flex: 1, minWidth: 80, height: 4, background: "#1f3460", borderRadius: 99, overflow: "hidden" },
  progressFill:  { height: "100%", background: "linear-gradient(90deg,#4a90d9,#e94560)", borderRadius: 99 },
  clearFilters: { display: "flex", alignItems: "center", gap: 4, background: "none", border: "none", color: "#e94560", fontSize: 12, cursor: "pointer", padding: 0, marginLeft: "auto" },

  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 18 },

  noResults: { display: "flex", flexDirection: "column", alignItems: "center", gap: 14, padding: "100px 0" },
  noResultsTitle: { fontWeight: 700, fontSize: 22, color: "#7a90a0" },
  noResultsSub:   { fontSize: 14, color: "#4a6080" },

  allLoadedWrap: { display: "flex", alignItems: "center", gap: 16, width: "100%", maxWidth: 400, marginTop: 40 },
  allLoadedLine: { flex: 1, height: 1, background: "#1f3460" },
  allLoadedText: { fontSize: 12, color: "#2a4060", whiteSpace: "nowrap", fontWeight: 600, letterSpacing: "0.06em" },

  // ── pagination ──
  paginationWrapper: {
    marginTop: 32,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
  },
  pagination: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
    justifyContent: "center",
  },
  pageBtn: {
    display: "flex",
    alignItems: "center",
    gap: 4,
    minWidth: 36,
    height: 36,
    padding: "0 12px",
    borderRadius: 8,
    border: "1px solid #1f3460",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.18s",
    justifyContent: "center",
  },
  pageBtnActive: {
    background: "#e94560",
    color: "#fff",
    border: "1px solid #e94560",
    boxShadow: "0 2px 14px rgba(233,69,96,0.35)",
  },
  pageBtnInactive: {
    background: "#16213e",
    color: "#7a90a0",
  },
  pageBtnNav: {
    background: "#16213e",
    color: "#e0e6f0",
    paddingLeft: 10,
    paddingRight: 10,
  },
  pageBtnDisabled: {
    opacity: 0.4,
    cursor: "not-allowed",
  },
  pageIndicator: {
    fontSize: 12,
    color: "#4a6080",
    letterSpacing: "0.05em",
  },
  pageIndicatorNum: {
    color: "#f0a500",
    fontWeight: 900,
    fontSize: 14,
  },
};