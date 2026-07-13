import React, { useState, useEffect } from 'react';
import { 
  Search, 
  ShoppingCart, 
  User, 
  MapPin, 
  ChevronRight, 
  Star, 
  Check, 
  ShieldAlert, 
  Truck, 
  Calendar, 
  FileText, 
  LogOut, 
  LayoutDashboard, 
  Plus, 
  Minus, 
  X, 
  Heart, 
  RotateCw, 
  Upload, 
  MessageSquare 
} from 'lucide-react';

// ── PRODUCT DATA ──
const PRODUCTS = [
  {
    id: 'pcp-artemis-p15',
    name: 'Artemis P15 PCP Air Rifle (.177 Cal)',
    brand: 'Artemis',
    category: 'PCP Airguns',
    price: 42500,
    originalPrice: 49999,
    img: '/assets/product_pcp.png',
    rating: 4.8,
    reviews: 124,
    badge: 'Bestseller',
    badgeClass: '',
    specs: {
      'Muzzle Velocity': '900 fps',
      'Caliber': '.177 (4.5mm)',
      'Mechanism': 'PCP Regulated',
      'Magazine': '12-Shot Rotary',
      'Fill Pressure': '200 BAR',
      'Weight': '3.2 kg'
    }
  },
  {
    id: 'spring-hatsan-95',
    name: 'Hatsan Mod 95 Spring Piston Break Barrel',
    brand: 'Hatsan',
    category: 'Spring Piston',
    price: 18999,
    originalPrice: 22500,
    img: '/assets/product_spring.png',
    rating: 4.6,
    reviews: 89,
    badge: 'Popular',
    badgeClass: '',
    specs: {
      'Muzzle Velocity': '800 fps',
      'Caliber': '.177 (4.5mm)',
      'Mechanism': 'Spring Piston',
      'Action': 'Break Barrel',
      'Weight': '3.8 kg'
    }
  },
  {
    id: 'co2-crosman-vigilante',
    name: 'Crosman Vigilante CO2 Revolver (.177 Cal)',
    brand: 'Crosman',
    category: 'CO2 Airguns',
    price: 12500,
    originalPrice: 14999,
    img: '/assets/product_co2.png',
    rating: 4.5,
    reviews: 203,
    badge: 'Sale',
    badgeClass: 'sale',
    specs: {
      'Muzzle Velocity': '435 fps',
      'Caliber': '.177 (4.5mm)',
      'Mechanism': 'CO2 Powered',
      'Magazine': '10-Shot Rotary',
      'Weight': '0.91 kg'
    }
  },
  {
    id: 'pellets-jsb-exact',
    name: 'JSB Exact Heavy .177 Pellets (500ct)',
    brand: 'JSB',
    category: 'Pellets & Ammo',
    price: 1850,
    originalPrice: 2200,
    img: '/assets/product_pellets.png',
    rating: 4.9,
    reviews: 312,
    badge: '',
    badgeClass: '',
    specs: {
      'Caliber': '.177 (4.5mm)',
      'Weight': '10.34 grains',
      'Shape': 'Dome Head',
      'Quantity': '500 count'
    }
  },
  {
    id: 'scope-hawke-3-9x40',
    name: 'Hawke Vantage 3-9x40 AO Rifle Scope',
    brand: 'Hawke',
    category: 'Scopes & Optics',
    price: 8999,
    originalPrice: 11500,
    img: '/assets/product_scope.png',
    rating: 4.7,
    reviews: 67,
    badge: 'Sale',
    badgeClass: 'sale',
    specs: {
      'Magnification': '3x - 9x',
      'Objective Lens': '40mm',
      'Reticle': 'Mil-Dot',
      'Tube Size': '1 inch',
      'Weight': '482 g'
    }
  },
  {
    id: 'pcp-precihole-nx100',
    name: 'Precihole NX100 PCP Air Rifle (.22 Cal)',
    brand: 'Precihole',
    category: 'PCP Airguns',
    price: 35000,
    originalPrice: 39999,
    img: '/assets/product_pcp.png',
    rating: 4.4,
    reviews: 56,
    badge: 'New',
    badgeClass: 'new',
    specs: {
      'Muzzle Velocity': '750 fps',
      'Caliber': '.22 (5.5mm)',
      'Mechanism': 'PCP Regulated',
      'Weight': '3.3 kg'
    }
  }
];

export default function App() {
  // ── STATE MANAGEMENT ──
  const [currentPage, setCurrentPage] = useState('home'); // home | product | account
  const [currentProductId, setCurrentProductId] = useState('pcp-artemis-p15');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [ageGateVerified, setAgeGateVerified] = useState(false);
  const [toast, setToast] = useState({ show: false, msg: '', type: 'success' });
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState([]);
  const [activeTab, setActiveTab] = useState('desc');
  const [quantity, setQuantity] = useState(1);
  const [complianceAge, setComplianceAge] = useState(false);
  const [complianceDocs, setComplianceDocs] = useState(false);
  const [activeAccountSection, setActiveAccountSection] = useState('dashboard');
  const [ordersFilter, setOrdersFilter] = useState('All');
  
  // 360 Viewer drag simulation
  const [currentViewerImg, setCurrentViewerImg] = useState('/assets/product_pcp.png');
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [thumbIndex, setThumbIndex] = useState(0);

  const images360 = [
    '/assets/product_pcp.png',
    '/assets/product_spring.png',
    '/assets/product_scope.png',
    '/assets/hero_airgun.png'
  ];

  // ── AGE GATE CHECK ──
  useEffect(() => {
    const verified = sessionStorage.getItem('gc_age_verified');
    if (verified) {
      setAgeGateVerified(true);
    }
  }, []);

  const handleAgeYes = () => {
    sessionStorage.setItem('gc_age_verified', '1');
    setAgeGateVerified(true);
  };

  const handleAgeNo = () => {
    window.location.href = 'https://www.google.com';
  };

  // ── TOAST NOTIFICATION ──
  const showToast = (msg, type = 'success') => {
    setToast({ show: true, msg, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  // ── CART ACTIONS ──
  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, qty: Math.min(item.qty + qty, 10) } 
            : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    showToast(`Added to cart`, 'success');
  };

  const updateCartQty = (id, newQty) => {
    setCart(prev => prev.map(item => 
      item.id === id 
        ? { ...item, qty: Math.max(1, Math.min(newQty, 10)) } 
        : item
    ));
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
    showToast('Removed from cart', 'info');
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  };

  const getCartCount = () => {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  };

  // ── WISHLIST ACTIONS ──
  const toggleWishlist = (id) => {
    setWishlist(prev => {
      const exists = prev.includes(id);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter(item => item !== id);
      } else {
        showToast('Added to wishlist ❤️', 'success');
        return [...prev, id];
      }
    });
  };

  // ── SEARCH FORM ──
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      showToast(`Searching for "${searchQuery}"...`, 'info');
    }
  };

  // ── WHATSAPP REDIRECT ──
  const openWhatsApp = (msg) => {
    const phone = '918883254695';
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
  };

  // ── 360 VIEWER DRAG SIMULATION ──
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 80) {
      setStartX(e.clientX);
      const direction = diff > 0 ? 1 : -1;
      const nextIndex = (thumbIndex + direction + images360.length) % images360.length;
      setThumbIndex(nextIndex);
      setCurrentViewerImg(images360[nextIndex]);
    }
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    const diff = e.touches[0].clientX - startX;
    if (Math.abs(diff) > 60) {
      setStartX(e.touches[0].clientX);
      const direction = diff > 0 ? 1 : -1;
      const nextIndex = (thumbIndex + direction + images360.length) % images360.length;
      setThumbIndex(nextIndex);
      setCurrentViewerImg(images360[nextIndex]);
    }
  };

  const handleProductSelect = (id) => {
    setCurrentProductId(id);
    const prod = PRODUCTS.find(p => p.id === id);
    if (prod) {
      setCurrentViewerImg(prod.img);
    }
    setCurrentPage('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeProduct = PRODUCTS.find(p => p.id === currentProductId) || PRODUCTS[0];

  return (
    <>
      {/* ── AGE GATE ── */}
      {!ageGateVerified && (
        <div className="age-gate-overlay">
          <div className="age-gate-card">
            <div className="logo-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="#C8853A" strokeWidth="2" width="36" height="36">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 2v20M2 12h20M12 8a4 4 0 100 8"/>
              </svg>
            </div>
            <div className="age-gate-badge">
              <Check width={12} height={12} /> AGE VERIFICATION REQUIRED
            </div>
            <h2>Welcome to GC Shooting Academy</h2>
            <p>Under the Indian Arms Act, you must confirm you are <strong>21 years of age or older</strong> and comply with all applicable regulations to browse and purchase airguns.</p>
            <div className="age-gate-actions">
              <button className="btn-age-yes" onClick={handleAgeYes}>I am 21+ years old</button>
              <button className="btn-age-no" onClick={handleAgeNo}>I am under 21</button>
            </div>
            <p className="age-gate-legal">By entering, you agree to our Terms of Service and acknowledge that all purchases are subject to identity verification under Indian Arms Rules, 2016.</p>
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <header className="site-header">
        <div className="header-inner">
          <a href="#" className="header-logo" onClick={() => setCurrentPage('home')}>
            <img src="/assets/logo.png" alt="GC Shooting Academy" onError={(e) => { e.target.src = '/assets/product_pcp.png'; }} />
            <div className="header-logo-text">
              <span className="brand-name">GC Shooting Academy</span>
              <span className="brand-sub">Dream for Success, Shoot for Glory</span>
            </div>
          </a>

          <div className="header-search">
            <form onSubmit={handleSearchSubmit}>
              <div className="search-category">All Categories ▾</div>
              <input 
                type="text" 
                placeholder="Search airguns, pellets, scopes..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-btn">
                <Search width={18} height={18} />
              </button>
            </form>
          </div>

          <div className="header-actions">
            <button className="header-action-btn" onClick={() => setCurrentPage('account')}>
              <User width={20} height={20} />
              <span>Account</span>
            </button>
            <button className="header-action-btn" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart width={20} height={20} />
              {getCartCount() > 0 && <span className="cart-badge">{getCartCount()}</span>}
              <span>Cart</span>
            </button>
            <a href="#" className="track-order-btn" onClick={(e) => { e.preventDefault(); showToast('Track Order coming soon!', 'info'); }}>
              <MapPin width={14} height={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
              <span>Track Order</span>
            </a>
          </div>
        </div>
      </header>

      {/* ── SECONDARY NAV ── */}
      <nav className="category-nav">
        <div className="category-nav-inner">
          <a href="#" className="cat-link active" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>All Products</a>
          <div className="cat-divider"></div>
          <a href="#" className="cat-link" onClick={(e) => { e.preventDefault(); handleProductSelect('pcp-artemis-p15'); }}>PCP Airguns</a>
          <a href="#" className="cat-link" onClick={(e) => { e.preventDefault(); handleProductSelect('spring-hatsan-95'); }}>Spring Piston</a>
          <a href="#" className="cat-link" onClick={(e) => { e.preventDefault(); handleProductSelect('co2-crosman-vigilante'); }}>CO2 Airguns</a>
          <a href="#" className="cat-link" onClick={(e) => { e.preventDefault(); handleProductSelect('pellets-jsb-exact'); }}>Pellets &amp; Ammo</a>
          <a href="#" className="cat-link" onClick={(e) => { e.preventDefault(); handleProductSelect('scope-hawke-3-9x40'); }}>Scopes &amp; Optics</a>
          <a href="#" className="cat-link" onClick={(e) => { e.preventDefault(); showToast('Filters applied!', 'success'); }}>Accessories</a>
        </div>
      </nav>

      {/* ── MAIN CONTENT ── */}
      {currentPage === 'home' && (
        <>
          {/* Hero Section */}
          <section className="hero">
            <div className="hero-inner">
              <div className="hero-left">
                <div className="hero-eyebrow">
                  <Star width={12} height={12} style={{ fill: 'currentColor' }} /> TRUSTED BY 10,000+ SHOOTERS
                </div>
                <h1 className="hero-title">Precision Engineering<br/>for the <span>Indian Marksman</span></h1>
                <p className="hero-desc">Explore India's finest collection of premium airguns, competition pellets, and precision optics. From Olympic training to recreational shooting — excellence is our standard.</p>
                <div className="hero-actions">
                  <button className="btn btn-brass btn-lg" onClick={() => handleProductSelect('pcp-artemis-p15')}>
                    <ShoppingCart width={16} height={16} /> Shop Now
                  </button>
                  <a href="#categories" className="btn btn-outline" style={{ borderColor: 'rgba(255,255,255,0.3)', color: '#FFF' }}>
                    Browse Categories <ChevronRight width={16} height={16} />
                  </a>
                </div>
                <div className="hero-stats">
                  <div className="hero-stat">
                    <div className="stat-val">10,000+</div>
                    <div className="stat-label">Happy Customers</div>
                  </div>
                  <div className="hero-stat">
                    <div className="stat-val">500+</div>
                    <div className="stat-label">Products</div>
                  </div>
                  <div className="hero-stat">
                    <div className="stat-val">4.8★</div>
                    <div className="stat-label">Avg. Rating</div>
                  </div>
                </div>
              </div>
              <div className="hero-right">
                <div className="hero-img-wrap">
                  <img src="/assets/hero_airgun.png" alt="Premium PCP Air Rifle" onError={(e) => { e.target.src = '/assets/product_pcp.png'; }} />
                  <div className="hero-img-overlay"></div>
                </div>
                <div className="hero-promo-card">
                  <div className="promo-tag">🎯 New Arrival</div>
                  <h3>Artemis P15 PCP Air Rifle</h3>
                  <p>Bullpup design, 900fps muzzle velocity, precision regulated action.</p>
                  <div className="hero-promo-features">
                    <span className="promo-feat"><Check width={12} height={12} /> .177 Cal</span>
                    <span className="promo-feat"><Check width={12} height={12} /> 12-Shot Mag</span>
                    <span className="promo-feat"><Check width={12} height={12} /> Free Scope</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Trust Strip */}
          <div className="trust-strip">
            <div className="trust-strip-inner">
              <div className="trust-item">
                <Check viewBox="0 0 24 24" />
                <div className="trust-item-text">
                  <strong>100% Genuine</strong>
                  <span>Authorized dealer</span>
                </div>
              </div>
              <div className="trust-item">
                <Truck viewBox="0 0 24 24" />
                <div className="trust-item-text">
                  <strong>Pan-India Delivery</strong>
                  <span>Fast &amp; insured shipping</span>
                </div>
              </div>
              <div className="trust-item">
                <Calendar viewBox="0 0 24 24" />
                <div className="trust-item-text">
                  <strong>Easy EMI Available</strong>
                  <span>No-cost EMI options</span>
                </div>
              </div>
              <div className="trust-item">
                <RotateCw viewBox="0 0 24 24" />
                <div className="trust-item-text">
                  <strong>7 Day Returns</strong>
                  <span>Easy return policy</span>
                </div>
              </div>
            </div>
          </div>

          {/* Categories Grid */}
          <section className="category-section" id="categories">
            <div className="section-header">
              <div className="section-label">Browse by</div>
              <h2 className="section-title">Shop by Category</h2>
              <p class="section-sub">Find the perfect airgun for your needs — from competition to recreation.</p>
            </div>
            <div className="category-grid">
              <div className="category-tile" onClick={() => handleProductSelect('spring-hatsan-95')}>
                <div className="category-tile-img">
                  <img src="/assets/cat_breakbarrel.png" alt="Break Barrel" />
                  <div className="category-icon-wrap"><Plus width={18} height={18} /></div>
                </div>
                <div className="category-tile-body">
                  <h3>Break Barrel</h3>
                  <p>Classic spring-powered airguns for beginners</p>
                  <div className="category-tile-count">45+ Products <ChevronRight width={12} height={12} /></div>
                </div>
              </div>
              <div className="category-tile" onClick={() => handleProductSelect('pcp-artemis-p15')}>
                <div className="category-tile-img">
                  <img src="/assets/product_pcp.png" alt="PCP Airguns" style={{ objectFit: 'contain', padding: '12px' }} />
                  <div className="category-icon-wrap"><Plus width={18} height={18} /></div>
                </div>
                <div className="category-tile-body">
                  <h3>PCP Airguns</h3>
                  <p>Pre-charged pneumatic — ultimate accuracy</p>
                  <div className="category-tile-count">32+ Products <ChevronRight width={12} height={12} /></div>
                </div>
              </div>
              <div className="category-tile" onClick={() => handleProductSelect('co2-crosman-vigilante')}>
                <div className="category-tile-img">
                  <img src="/assets/product_co2.png" alt="CO2 Airguns" style={{ objectFit: 'contain', padding: '12px' }} />
                  <div className="category-icon-wrap"><Plus width={18} height={18} /></div>
                </div>
                <div className="category-tile-body">
                  <h3>CO2 Airguns</h3>
                  <p>CO2-powered target pistols &amp; rifles</p>
                  <div className="category-tile-count">28+ Products <ChevronRight width={12} height={12} /></div>
                </div>
              </div>
              <div className="category-tile" onClick={() => handleProductSelect('pellets-jsb-exact')}>
                <div className="category-tile-img">
                  <img src="/assets/cat_accessories.png" alt="Accessories" />
                  <div className="category-icon-wrap"><Plus width={18} height={18} /></div>
                </div>
                <div className="category-tile-body">
                  <h3>Accessories</h3>
                  <p>Scopes, pellets, cleaning kits &amp; more</p>
                  <div className="category-tile-count">120+ Products <ChevronRight width={12} height={12} /></div>
                </div>
              </div>
            </div>
          </section>

          {/* Trending Products */}
          <section className="trending-section">
            <div className="trending-header">
              <div>
                <div className="section-label">Hot Right Now</div>
                <h2 className="section-title">Trending Products</h2>
              </div>
              <a href="#" className="view-all-link" onClick={(e) => { e.preventDefault(); showToast('Filters cleared'); }}>
                View All <ChevronRight width={14} height={14} />
              </a>
            </div>
            <div className="product-grid">
              {PRODUCTS.slice(0, 4).map(product => {
                const discount = Math.round((1 - product.price / product.originalPrice) * 100);
                return (
                  <div className="product-card" key={product.id}>
                    {product.badge && <div className="product-card-badge">{product.badge}</div>}
                    <button 
                      className="product-card-wish" 
                      onClick={() => toggleWishlist(product.id)}
                      aria-label="Add to wishlist"
                    >
                      <Heart 
                        width={16} 
                        height={16} 
                        style={{ 
                          fill: wishlist.includes(product.id) ? '#E53E3E' : 'none',
                          stroke: wishlist.includes(product.id) ? '#E53E3E' : 'currentColor' 
                        }} 
                      />
                    </button>
                    <div className="product-card-img" onClick={() => handleProductSelect(product.id)}>
                      <img src={product.img} alt={product.name} />
                    </div>
                    <div className="product-card-body">
                      <div className="product-card-category">{product.category}</div>
                      <h3 className="product-card-title" onClick={() => handleProductSelect(product.id)}>{product.name}</h3>
                      <div className="product-card-rating">
                        <div className="stars">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`star ${i >= Math.floor(product.rating) ? 'empty' : ''}`} 
                              width={12} 
                              height={12} 
                              style={{ fill: i < Math.floor(product.rating) ? '#F59E0B' : 'none' }}
                            />
                          ))}
                        </div>
                        <span className="rating-count">{product.rating} ({product.reviews})</span>
                      </div>
                      <div className="product-card-price">
                        <span className="price-current">₹{product.price.toLocaleString('en-IN')}</span>
                        <span className="price-original">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                        <span className="price-discount">{discount}% off</span>
                      </div>
                      <div className="product-card-actions">
                        <button className="btn-cart" onClick={() => addToCart(product)}>
                          <ShoppingCart width={14} height={14} /> Add to Cart
                        </button>
                        <button 
                          className="btn-wa-small" 
                          onClick={() => openWhatsApp(`Hi, I'm interested in ${product.name} (₹${product.price.toLocaleString('en-IN')}). Is it available?`)}
                        >
                          <MessageSquare width={14} height={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {currentPage === 'product' && (
        <main className="pdp-wrap">
          <div className="breadcrumb">
            <a href="#" onClick={() => setCurrentPage('home')}>Home</a>
            <span className="breadcrumb-sep">›</span>
            <a href="#">{activeProduct.category}</a>
            <span className="breadcrumb-sep">›</span>
            <span className="breadcrumb-current">{activeProduct.name}</span>
          </div>

          <div className="pdp-grid">
            {/* Left: Media / 360 Viewer */}
            <div className="pdp-media">
              <div className="pdp-viewer">
                <div 
                  className="pdp-viewer-main"
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUpOrLeave}
                  onMouseLeave={handleMouseUpOrLeave}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleMouseUpOrLeave}
                >
                  <img src={currentViewerImg} alt={activeProduct.name} draggable="false" />
                  <div className="pdp-viewer-badge">
                    <RotateCw width={14} height={14} /> Drag to rotate 360°
                  </div>
                  <button className="pdp-zoom-btn" onClick={() => showToast('Zoomed view activated')}>
                    <Search width={14} height={14} />
                  </button>
                </div>
              </div>
              <div className="pdp-thumbnails">
                {images360.map((img, i) => (
                  <button 
                    key={i} 
                    className={`pdp-thumb ${currentViewerImg === img ? 'active' : ''}`}
                    onClick={() => setCurrentViewerImg(img)}
                  >
                    <img src={img} alt={`Thumb ${i+1}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Details */}
            <div className="pdp-details">
              <div className="pdp-brand">{activeProduct.brand}</div>
              <h1 className="pdp-title">{activeProduct.name}</h1>
              
              <div className="pdp-meta">
                <div className="product-card-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`star ${i >= Math.floor(activeProduct.rating) ? 'empty' : ''}`} 
                        width={12} 
                        height={12} 
                        style={{ fill: i < Math.floor(activeProduct.rating) ? '#F59E0B' : 'none' }}
                      />
                    ))}
                  </div>
                  <span className="rating-count">{activeProduct.rating} ({activeProduct.reviews} reviews)</span>
                </div>
                <span className="pdp-sku">SKU: GCA-PCP-{activeProduct.id}</span>
                <span className="pdp-stock in">In Stock</span>
              </div>

              <div className="pdp-price-block">
                <div className="pdp-price-main">
                  <span className="pdp-price-current">₹{activeProduct.price.toLocaleString('en-IN')}</span>
                  <span className="pdp-price-original">₹{activeProduct.originalPrice.toLocaleString('en-IN')}</span>
                  <span className="pdp-price-savings">Save ₹{(activeProduct.originalPrice - activeProduct.price).toLocaleString('en-IN')} ({Math.round((1 - activeProduct.price / activeProduct.originalPrice)*100)}%)</span>
                </div>
                <div className="pdp-price-gst">Inclusive of all taxes. GST invoice provided.</div>
                <div className="pdp-price-emi">EMI from <span>₹{(Math.round(activeProduct.price/12)).toLocaleString('en-IN')}/month</span> · No Cost EMI Available</div>
              </div>

              {/* Key Specs */}
              <div className="pdp-specs-title">
                <FileText width={18} height={18} color="var(--brass)" /> Key Specifications
              </div>
              <div className="specs-grid">
                {Object.entries(activeProduct.specs).map(([key, val]) => (
                  <div className="spec-item" key={key}>
                    <span className="spec-label">{key}</span>
                    <span className="spec-value">{val}</span>
                  </div>
                ))}
              </div>

              {/* Compliance Box */}
              <div className="compliance-block">
                <div className="compliance-header">
                  <ShieldAlert width={18} height={18} color="var(--brass)" /> Mandatory Compliance Declaration
                </div>
                <div className="compliance-check">
                  <input 
                    type="checkbox" 
                    id="compliance-age" 
                    checked={complianceAge}
                    onChange={(e) => setComplianceAge(e.target.checked)}
                  />
                  <label htmlFor="compliance-age">
                    I confirm I am <strong>21 years of age or older</strong> and comply with all Indian airgun regulations under the Arms Act, 1959.
                  </label>
                </div>
                <div className="compliance-check">
                  <input 
                    type="checkbox" 
                    id="compliance-docs" 
                    checked={complianceDocs}
                    onChange={(e) => setComplianceDocs(e.target.checked)}
                  />
                  <label htmlFor="compliance-docs">
                    I agree to provide a valid <strong>government-issued photo ID</strong> (Aadhaar/PAN/Passport) for age verification.
                  </label>
                </div>
                <div className="compliance-legal-note">
                  ⚖️ Air weapons of caliber .177 (4.5mm) having muzzle energy less than 20 Joules do not require a license under the Arms Rules, 2016. However, buyer identification and age proof are mandatory.
                </div>
              </div>

              {/* Qty & Add to Cart */}
              <div className="pdp-qty-row">
                <span className="pdp-qty-label">Quantity:</span>
                <div className="pdp-qty-ctrl">
                  <button className="pdp-qty-btn" onClick={() => setQuantity(q => Math.max(1, q - 1))}><Minus width={14} height={14} /></button>
                  <input type="number" className="pdp-qty-input" value={quantity} readOnly />
                  <button className="pdp-qty-btn" onClick={() => setQuantity(q => Math.min(10, q + 1))}><Plus width={14} height={14} /></button>
                </div>
              </div>

              <div className="pdp-cta-btns">
                <button 
                  className="btn btn-navy"
                  onClick={() => {
                    if (!complianceAge || !complianceDocs) {
                      showToast('Please check the compliance checkboxes first', 'error');
                      return;
                    }
                    addToCart(activeProduct, quantity);
                  }}
                >
                  <ShoppingCart width={16} height={16} /> Add to Cart
                </button>
                <button 
                  className="btn btn-whatsapp"
                  onClick={() => openWhatsApp(`Hi, I'm interested in purchasing the ${activeProduct.name} for ₹${activeProduct.price.toLocaleString('en-IN')}. Please guide me on documents required.`)}
                >
                  <MessageSquare width={16} height={16} /> Inquire on WhatsApp
                </button>
              </div>

              {/* Service list */}
              <div className="pdp-services" style={{ marginTop: '24px' }}>
                <div className="pdp-service-item">
                  <Truck width={18} height={18} />
                  <span>Free Insured Shipping</span>
                </div>
                <div className="pdp-service-item">
                  <Check width={18} height={18} />
                  <span>GST Invoice Provided</span>
                </div>
                <div className="pdp-service-item">
                  <Star width={18} height={18} />
                  <span>1 Year Warranty</span>
                </div>
              </div>
            </div>
          </div>

          {/* Description Tabs */}
          <div className="pdp-tabs">
            <div className="tab-list">
              <button className={`tab-btn ${activeTab === 'desc' ? 'active' : ''}`} onClick={() => setActiveTab('desc')}>Description</button>
              <button className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`} onClick={() => setActiveTab('specs')}>Full Specifications</button>
              <button className={`tab-btn ${activeTab === 'shipping' ? 'active' : ''}`} onClick={() => setActiveTab('shipping')}>Shipping &amp; Legal</button>
            </div>
            <div className={`tab-panel ${activeTab === 'desc' ? 'active' : ''}`}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1rem', color: 'var(--navy)', marginBottom: '8px' }}>Product Overview</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--steel)' }}>This premium air gun model represents the pinnacle of precision target training. Designed with a regulated action to ensure uniform velocities across a large number of shots, and fitted with high-precision rifled barrels to group shots with maximum consistency.</p>
            </div>
            <div className={`tab-panel ${activeTab === 'specs' ? 'active' : ''}`}>
              <table className="full-specs-table">
                <tbody>
                  {Object.entries(activeProduct.specs).map(([k, v]) => (
                    <tr key={k}>
                      <td>{k}</td>
                      <td>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className={`tab-panel ${activeTab === 'shipping' ? 'active' : ''}`}>
              <p style={{ fontSize: '0.85rem', color: 'var(--steel)' }}>We offer fully insured shipping to all pincodes in India. Airguns are dispatched within 2-3 working days following verification of government id (Aadhaar or PAN). Delivery takes 5-7 business days depending on location.</p>
            </div>
          </div>
        </main>
      )}

      {currentPage === 'account' && (
        <main className="account-wrap">
          {/* Sidebar */}
          <aside className="account-sidebar">
            <div className="account-profile-card">
              <div className="profile-avatar">RK</div>
              <div className="profile-name">Rajesh Kumar</div>
              <div className="profile-email">rajesh.kumar@email.com</div>
              <div className="profile-since">
                <Calendar width={12} height={12} /> Member since 2023
              </div>
            </div>
            <nav className="account-nav-card">
              <button className={`account-nav-item ${activeAccountSection === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveAccountSection('dashboard')}>
                <LayoutDashboard width={16} height={16} /> Dashboard
              </button>
              <button className={`account-nav-item ${activeAccountSection === 'orders' ? 'active' : ''}`} onClick={() => setActiveAccountSection('orders')}>
                <ShoppingCart width={16} height={16} /> My Orders
              </button>
              <button className={`account-nav-item ${activeAccountSection === 'addresses' ? 'active' : ''}`} onClick={() => setActiveAccountSection('addresses')}>
                <MapPin width={16} height={16} /> Address Book
              </button>
              <button className={`account-nav-item ${activeAccountSection === 'legal' ? 'active' : ''}`} onClick={() => setActiveAccountSection('legal')}>
                <FileText width={16} height={16} /> Legal Documents
              </button>
              <button className="account-nav-item danger" onClick={() => { setCurrentPage('home'); showToast('Logged out'); }}>
                <LogOut width={16} height={16} /> Logout
              </button>
            </nav>
          </aside>

          {/* Main Account content */}
          <div className="account-main">
            {activeAccountSection === 'dashboard' && (
              <>
                <div className="account-page-header">
                  <div>
                    <h1 className="account-page-title">Welcome back, Rajesh! 👋</h1>
                    <p className="account-page-sub">Here's a snapshot of your shooting club account.</p>
                  </div>
                </div>

                <div className="stats-row">
                  <div className="stat-card">
                    <div className="stat-card-val">5</div>
                    <div className="stat-card-label">Total Orders</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card-val">3</div>
                    <div className="stat-card-label">Delivered</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card-val">1</div>
                    <div className="stat-card-label">In Transit</div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-card-val">8</div>
                    <div className="stat-card-label">Wishlist Items</div>
                  </div>
                </div>

                <div className="orders-card">
                  <div className="orders-card-header">
                    <h3>Recent Orders</h3>
                  </div>
                  <table className="orders-table">
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Product</th>
                        <th>Status</th>
                        <th>Total Price</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><span style={{ fontWeight: 'bold' }}>#GCA-8472</span></td>
                        <td>
                          <div className="order-product-cell">
                            <img className="order-product-img" src="/assets/product_pcp.png" alt="Artemis P15" />
                            <div>
                              <div className="order-product-name">Artemis P15 PCP Rifle</div>
                              <span style={{ fontSize: '0.7rem', color: 'var(--steel-light)' }}>Qty: 1</span>
                            </div>
                          </div>
                        </td>
                        <td><span className="order-status status-shipped"><span className="status-dot"></span>In Transit</span></td>
                        <td>₹42,500</td>
                      </tr>
                      <tr>
                        <td><span style={{ fontWeight: 'bold' }}>#GCA-8411</span></td>
                        <td>
                          <div className="order-product-cell">
                            <img className="order-product-img" src="/assets/product_pellets.png" alt="JSB Pellets" />
                            <div>
                              <div className="order-product-name">JSB Exact Heavy .177 × 3</div>
                              <span style={{ fontSize: '0.7rem', color: 'var(--steel-light)' }}>Qty: 3</span>
                            </div>
                          </div>
                        </td>
                        <td><span className="order-status status-delivered"><span className="status-dot"></span>Delivered</span></td>
                        <td>₹5,550</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {activeAccountSection === 'orders' && (
              <div className="orders-card">
                <div className="orders-card-header">
                  <h3>My Orders</h3>
                  <div className="orders-filter">
                    {['All', 'Transit', 'Delivered'].map(filt => (
                      <button 
                        key={filt} 
                        className={`filter-chip ${ordersFilter === filt ? 'active' : ''}`}
                        onClick={() => setOrdersFilter(filt)}
                      >
                        {filt}
                      </button>
                    ))}
                  </div>
                </div>
                <table className="orders-table">
                  <thead>
                    <tr>
                      <th>Order</th>
                      <th>Product</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>#GCA-8472</td>
                      <td>
                        <div className="order-product-cell">
                          <img className="order-product-img" src="/assets/product_pcp.png" alt="Artemis P15" />
                          <div className="order-product-name">Artemis P15 PCP Rifle</div>
                        </div>
                      </td>
                      <td>₹42,500</td>
                      <td><span className="order-status status-shipped"><span className="status-dot"></span>In Transit</span></td>
                      <td><button className="order-action-btn" onClick={() => showToast('Tracking details loaded')}>Track</button></td>
                    </tr>
                    <tr>
                      <td>#GCA-8411</td>
                      <td>
                        <div className="order-product-cell">
                          <img className="order-product-img" src="/assets/product_pellets.png" alt="JSB Pellets" />
                          <div className="order-product-name">JSB Exact Heavy Pellets</div>
                        </div>
                      </td>
                      <td>₹5,550</td>
                      <td><span className="order-status status-delivered"><span className="status-dot"></span>Delivered</span></td>
                      <td><button className="order-action-btn" onClick={() => showToast('Invoice PDF downloaded')}>Invoice</button></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeAccountSection === 'addresses' && (
              <div>
                <div className="account-page-header">
                  <div><h1 className="account-page-title">Address Book</h1></div>
                </div>
                <div className="address-grid">
                  <div className="address-card default">
                    <div className="address-default-badge">DEFAULT</div>
                    <div className="address-type"><MapPin width={14} height={14} /> HOME</div>
                    <div className="address-name">Rajesh Kumar</div>
                    <div className="address-line">42, MG Road, Anna Nagar<br/>Chennai, Tamil Nadu 600040</div>
                    <div className="address-actions">
                      <button className="addr-btn addr-btn-edit" onClick={() => showToast('Address editor opened')}>Edit</button>
                    </div>
                  </div>
                  <div className="add-address-card" onClick={() => showToast('Add new address modal opened')}>
                    <Plus width={24} height={24} />
                    <p>Add New Address</p>
                  </div>
                </div>
              </div>
            )}

            {activeAccountSection === 'legal' && (
              <div>
                <div className="account-page-header">
                  <div>
                    <h1 className="account-page-title">Legal Documents</h1>
                    <p className="account-page-sub">Required documentation for air weapon ownership in India.</p>
                  </div>
                </div>
                <div className="legal-grid">
                  <div className="legal-doc-card">
                    <div className="legal-doc-header">
                      <div className="legal-doc-icon"><FileText width={20} height={20} /></div>
                      <div>
                        <div className="legal-doc-name">Aadhaar Card</div>
                        <div className="legal-doc-desc">Biometric id for age &amp; residency verification.</div>
                      </div>
                    </div>
                    <div className="legal-doc-status doc-uploaded"><Check width={12} height={12} /> Verified</div>
                    <div className="doc-file-info">
                      <span className="doc-file-name">aadhaar_rajesh_kumar.pdf</span>
                    </div>
                  </div>
                  <div className="legal-doc-card">
                    <div className="legal-doc-header">
                      <div className="legal-doc-icon"><Upload width={20} height={20} /></div>
                      <div>
                        <div className="legal-doc-name">Address Proof</div>
                        <div className="legal-doc-desc">Voter ID, Utility Bill, or License.</div>
                      </div>
                    </div>
                    <div className="legal-doc-status doc-missing"><ShieldAlert width={12} height={12} /> Action Required</div>
                    <div className="doc-upload-area" onClick={() => showToast('Please select file to upload')}>
                      <Upload width={20} height={20} />
                      <p>Click to upload document</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      )}

      {/* ── FOOTER ── */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/assets/logo.png" alt="GC Shooting Academy" onError={(e) => { e.target.src = '/assets/product_pcp.png'; }} />
            </div>
            <p>India's trusted destination for premium airguns, precision pellets, and shooting accessories since 2018.</p>
            <div className="tagline">"Dream for Success, Shoot for Glory"</div>
          </div>
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>Home</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleProductSelect('pcp-artemis-p15'); }}>PCP Airguns</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleProductSelect('spring-hatsan-95'); }}>Spring Piston</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); handleProductSelect('co2-crosman-vigilante'); }}>CO2 Airguns</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Shipping Policy</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Returns &amp; Refunds</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>Airgun Regulations</a></li>
              <li><a href="#" onClick={(e) => e.preventDefault()}>FAQs</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Contact Support</h4>
            <div className="footer-contact-item">
              <MessageSquare width={14} height={14} style={{ color: 'var(--brass)' }} />
              <div>📱 +91 8883254695</div>
            </div>
            <div className="footer-contact-item">
              <FileText width={14} height={14} style={{ color: 'var(--brass)' }} />
              <div>✉️ info@gcshootingacademy.com</div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 GC Shooting Academy. All rights reserved.</p>
          <span className="footer-legal-badge">🛡️ COMPLIANT WITH INDIAN ARMS RULES</span>
          <div className="footer-bottom-links">
            <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* ── CART DRAWER ── */}
      <div className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}></div>
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h3>🛒 Shopping Cart</h3>
          <button className="cart-close-btn" onClick={() => setIsCartOpen(false)} aria-label="Close cart">
            <X width={16} height={16} />
          </button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty" style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--steel-light)' }}>
              <ShoppingCart width={48} height={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item.id}>
                <img className="cart-item-img" src={item.img} alt={item.name} />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">₹{(item.price * item.qty).toLocaleString('en-IN')}</div>
                  <div className="cart-item-qty">
                    <button className="qty-btn" onClick={() => updateCartQty(item.id, item.qty - 1)}><Minus width={10} height={10} /></button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => updateCartQty(item.id, item.qty + 1)}><Plus width={10} height={10} /></button>
                    <button className="qty-btn" style={{ marginLeft: 'auto', color: 'var(--error)' }} onClick={() => removeFromCart(item.id)}>
                      <X width={12} height={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Subtotal</span>
              <strong>₹{getCartTotal().toLocaleString('en-IN')}</strong>
            </div>
            <button className="btn btn-brass btn-full btn-lg" onClick={() => { setIsCartOpen(false); showToast('Order placement simulation initiated!'); }}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      {/* ── FLOATING WHATSAPP BUTTON ── */}
      <div className="whatsapp-float">
        <div className="whatsapp-tooltip">Need Help? Chat with us!</div>
        <button 
          className="whatsapp-btn" 
          onClick={() => openWhatsApp('Hello, I have an inquiry about GC Shooting Academy airguns.')}
          aria-label="Contact WhatsApp Support"
        >
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" fill="currentColor"/>
          </svg>
        </button>
      </div>

      {/* ── TOAST MESSAGE ── */}
      <div className={`toast ${toast.type === 'error' ? 'error' : ''} ${toast.show ? 'show' : ''}`}>
        <span>{toast.msg}</span>
      </div>
    </>
  );
}
