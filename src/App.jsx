import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  ShoppingBag,
  Heart,
  Search,
  Menu,
  X,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCw,
  Play,
  Pause,
  Eye,
  Sparkles,
  SlidersHorizontal,
  Check,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowRight,
  Ruler,
  Truck,
  RefreshCw,
  ShieldCheck,
  Layers,
  User,
  Users,
  Plus,
  Minus,
  Trash2,
  Mail,
  MapPin,
  Clock,
  Star,
} from 'lucide-react';

// ============================================================================
// 1. EDITORIAL TYPOGRAPHY & MAISON DESIGN TOKENS
// ============================================================================
function useMaisonStyles() {
  useEffect(() => {
    const fontId = 'atelier-vera-fonts';
    if (!document.getElementById(fontId)) {
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap';
      document.head.appendChild(link);
    }

    const styleId = 'atelier-vera-styles';
    if (!document.getElementById(styleId)) {
      const style = document.createElement('style');
      style.id = styleId;
      style.textContent = `
        :root {
          --av-ivory: #FAF7F2;
          --av-linen: #F1EBE1;
          --av-taupe: #C8BBAE;
          --av-muted: #8C7D70;
          --av-burgundy: #5E1926;
          --av-obsidian: #1E1815;
          --av-gold: #B89758;
        }
        body {
          background-color: #FAF7F2;
          color: #1E1815;
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }
        .font-editorial {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up {
          animation: fadeUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes hotspotPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(94, 25, 38, 0.55); }
          50% { box-shadow: 0 0 0 10px rgba(94, 25, 38, 0); }
        }
        .animate-hotspot {
          animation: hotspotPulse 2.4s infinite;
        }
        input[type='range'].av-zoom-slider {
          -webkit-appearance: none;
          appearance: none;
          background: transparent;
          cursor: pointer;
        }
        input[type='range'].av-zoom-slider::-webkit-slider-runnable-track {
          height: 2px;
          background: #C8BBAE;
        }
        input[type='range'].av-zoom-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 14px;
          height: 14px;
          border-radius: 9999px;
          background: #5E1926;
          border: 2px solid #FAF7F2;
          margin-top: -6px;
        }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #FAF7F2; }
        ::-webkit-scrollbar-thumb { background: #C8BBAE; border-radius: 9999px; }
      `;
      document.head.appendChild(style);
    }
  }, []);
}

// ============================================================================
// 2. VERIFIED HIGH-FASHION EDITORIAL PHOTOGRAPHY & FALLBACK ENGINE
// ============================================================================
const WOMENS_VERIFIED_PHOTOS = [
  'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1400&q=85',
];

const MENS_VERIFIED_PHOTOS = [
  'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
];

const MACRO_FABRIC_PHOTOS = {
  silk: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1600&q=88',
  wool: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=88',
  denim: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1600&q=88',
  leather: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1600&q=88',
  linen: 'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=88',
};

function toHighResUrl(url, width = 2200) {
  if (!url) return WOMENS_VERIFIED_PHOTOS[0];
  if (url.includes('w=')) {
    return url.replace(/w=\d+/, `w=${width}`).replace(/q=\d+/, 'q=92');
  }
  return url;
}

// Resilient Editorial Image component with automatic multi-tier fallback
function EditorialImage({
  src,
  alt,
  gender = 'Womenswear',
  className = 'w-full h-full object-cover object-top',
  style,
  onResolvedSrc,
}) {
  const fallbackPool =
    gender === 'Menswear' ? MENS_VERIFIED_PHOTOS : WOMENS_VERIFIED_PHOTOS;
  const [attempt, setAttempt] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src || fallbackPool[0]);

  useEffect(() => {
    setAttempt(0);
    setCurrentSrc(src || fallbackPool[0]);
  }, [src, fallbackPool]);

  const handleError = () => {
    const nextFallback = fallbackPool[attempt % fallbackPool.length];
    if (attempt < fallbackPool.length && currentSrc !== nextFallback) {
      setAttempt((a) => a + 1);
      setCurrentSrc(nextFallback);
      if (onResolvedSrc) onResolvedSrc(nextFallback);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading="lazy"
      onError={handleError}
      onLoad={() => {
        if (onResolvedSrc) onResolvedSrc(currentSrc);
      }}
      className={className}
      style={style}
    />
  );
}

// ============================================================================
// 3. 4 REAL STUDIO LIGHTING GRADING FILTERS (CSS PHOTO COLOR GRADING)
// ============================================================================
const STUDIO_LIGHTING_MODES = [
  {
    id: 'atelier-ivory',
    label: 'Atelier Ivory',
    cssFilter: 'contrast(1.02) saturate(1.02) brightness(1.01)',
    tintOverlay: 'rgba(250, 247, 242, 0.04)',
    badgeText: 'WARM SALON LIGHT',
  },
  {
    id: 'runway-daylight',
    label: 'Runway Daylight',
    cssFilter: 'contrast(1.07) saturate(0.95) brightness(1.05) hue-rotate(-3deg)',
    tintOverlay: 'rgba(235, 243, 255, 0.08)',
    badgeText: 'CRISP 5600K DAYLIGHT',
  },
  {
    id: 'golden-hour',
    label: 'Golden Hour',
    cssFilter: 'sepia(0.16) saturate(1.18) contrast(1.04) brightness(1.02)',
    tintOverlay: 'rgba(255, 206, 130, 0.12)',
    badgeText: 'MILAN SUNSET TINT',
  },
  {
    id: 'evening-gala',
    label: 'Evening Gala',
    cssFilter: 'contrast(1.16) brightness(0.88) saturate(1.08)',
    tintOverlay: 'rgba(24, 16, 14, 0.18)',
    badgeText: 'CANDLELIT GALA CONTRAST',
  },
];

// ============================================================================
// 4. 6 GLAMOROUS EDITORIAL RUNWAY MODELS (3 WOMENSWEAR + 3 MENSWEAR)
// ============================================================================
const EDITORIAL_MODELS = [
  {
    id: 'elena-vance',
    name: 'Elena Vance',
    gender: 'Womenswear',
    height: '5\'10" (178 cm)',
    measurements: 'Bust 32" • Waist 24" • Hip 35"',
    wearingSize: 'S',
    city: 'Paris Salon',
    portrait:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'aanya-kapoor',
    name: 'Aanya Kapoor',
    gender: 'Womenswear',
    height: '5\'8" (173 cm)',
    measurements: 'Bust 35" • Waist 28" • Hip 38"',
    wearingSize: 'M',
    city: 'Milan Atelier',
    portrait:
      'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'camille-laurent',
    name: 'Camille Laurent',
    gender: 'Womenswear',
    height: '5\'11" (180 cm)',
    measurements: 'Bust 31" • Waist 23" • Hip 34"',
    wearingSize: 'XS',
    city: 'New York Flagship',
    portrait:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'julian-mercer',
    name: 'Julian Mercer',
    gender: 'Menswear',
    height: '6\'2" (188 cm)',
    measurements: 'Chest 40" • Waist 32"',
    wearingSize: 'L',
    city: 'Milan Atelier',
    portrait:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'aarav-mehta',
    name: 'Aarav Mehta',
    gender: 'Menswear',
    height: '6\'0" (183 cm)',
    measurements: 'Chest 38" • Waist 30"',
    wearingSize: 'M',
    city: 'Paris Salon',
    portrait:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'mateo-silva',
    name: 'Mateo Silva',
    gender: 'Menswear',
    height: '6\'1" (185 cm)',
    measurements: 'Chest 41" • Waist 33"',
    wearingSize: 'L',
    city: 'New York Flagship',
    portrait:
      'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85',
  },
];

// ============================================================================
// 5. LUXURY PALETTE & 40-ITEM DUAL-GENDER CATALOG (20 WOMEN + 20 MEN)
// ============================================================================
const SWATCH_COLORS = {
  'Ivory Silk': '#F4EFE6',
  'Warm Taupe': '#B4A392',
  'Deep Burgundy': '#5E1926',
  'Obsidian Black': '#1E1815',
  Champagne: '#DFCCA8',
  Espresso: '#34241F',
  'Midnight Navy': '#1E2A3A',
};

const WOMENS_CATEGORIES = [
  'Evening & Silk Dresses',
  'Corsets & Silk Blouses',
  'Designer Denim',
  'Luxury Co-Ord Sets',
  'Trench Coats & Blazers',
  'Designer Heels & Boots',
];

const MENS_CATEGORIES = [
  'Tailored Suits & Tuxedos',
  'Silk Shirts & Cashmere Knitwear',
  'Selvedge Denim & Pleated Trousers',
  'Resort Co-Ord Sets',
  'Wool Overcoats & Leather Jackets',
  'Italian Loafers & Boots',
];

const ALL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

// Helper to build a rich 40-item catalog where every swatch updates real editorial
// photography and provides 5 authentic inspection angles for the 360° Studio Viewer.
function createLuxuryItem(cfg) {
  const pool =
    cfg.gender === 'Menswear' ? MENS_VERIFIED_PHOTOS : WOMENS_VERIFIED_PHOTOS;
  const macroPhoto = MACRO_FABRIC_PHOTOS[cfg.weave] || MACRO_FABRIC_PHOTOS.silk;

  const variants = cfg.colors.map((c, idx) => {
    const p0 = c.photo || pool[(cfg.seed + idx * 3) % pool.length];
    const p1 = pool[(cfg.seed + idx * 3 + 1) % pool.length];
    const p2 = pool[(cfg.seed + idx * 3 + 2) % pool.length];
    const p3 = pool[(cfg.seed + idx * 3 + 4) % pool.length];

    return {
      name: c.name,
      hex: SWATCH_COLORS[c.name] || '#F4EFE6',
      skuSuffix: c.code,
      heroImg: p0,
      hoverImg: p1,
      angles: [
        { label: 'Front View', deg: 0, url: p0 },
        { label: 'Editorial 45°', deg: 72, url: p1 },
        { label: 'Side Profile', deg: 144, url: p2 },
        { label: 'Back / Drape View', deg: 216, url: p3 },
        { label: 'Macro Fabric Texture', deg: 288, url: macroPhoto },
      ],
    };
  });

  return {
    id: cfg.id,
    sku: cfg.sku,
    gender: cfg.gender,
    category: cfg.category,
    title: cfg.title,
    price: cfg.price,
    badge: cfg.badge || null,
    modelId: cfg.modelId,
    fabricOrigin: cfg.fabricOrigin,
    weave: cfg.weave,
    sizes: cfg.sizes || ['XS', 'S', 'M', 'L', 'XL'],
    variants,
    description: cfg.description,
    fitNotes: cfg.fitNotes,
    stock: cfg.stock || { XS: 4, S: 11, M: 14, L: 9, XL: 5, XXL: 2 },
  };
}

const PRODUCTS = [
  // ==========================================================================
  // WOMENSWEAR COLLECTION (20 ITEMS)
  // ==========================================================================
  // --- Evening & Silk Dresses (5) ---
  createLuxuryItem({
    id: 'av-w-01',
    sku: 'AV-W-DR01',
    gender: 'Womenswear',
    category: 'Evening & Silk Dresses',
    title: 'Seraphina Tiered Mulberry Silk Gown',
    price: 580,
    badge: 'RUNWAY',
    modelId: 'elena-vance',
    fabricOrigin: 'Como Silk • 30-Momme Mulberry Silk Charmeuse',
    weave: 'silk',
    seed: 4,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Floor-sweeping bias-cut mulberry silk charmeuse gown featuring an internal corset bodice, hand-rolled rouleau straps, and fluid cathedral-hem drape.',
    fitNotes: 'True to size with concealed silk-covered zip and internal boning.',
  }),
  createLuxuryItem({
    id: 'av-w-02',
    sku: 'AV-W-DR02',
    gender: 'Womenswear',
    category: 'Evening & Silk Dresses',
    title: 'Celeste Sunburst Pleated Organza Midi',
    price: 445,
    badge: 'NEW SEASON',
    modelId: 'aanya-kapoor',
    fabricOrigin: 'Lyon Organza • 100% Pure Silk Organza',
    weave: 'silk',
    seed: 5,
    colors: [
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Sculpted sweetheart bodice paired with permanently pressed sunburst organza pleats and a detachable grosgrain waist sash.',
    fitNotes: 'Fitted through the ribcage; mid-calf 47" runway length.',
  }),
  createLuxuryItem({
    id: 'av-w-03',
    sku: 'AV-W-DR03',
    gender: 'Womenswear',
    category: 'Evening & Silk Dresses',
    title: 'Véra Draped Portrait-Collar Evening Dress',
    price: 640,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'camille-laurent',
    fabricOrigin: 'Como Silk • Heavy Duchesse Satin',
    weave: 'silk',
    seed: 3,
    colors: [
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Off-the-shoulder architectural portrait neckline with asymmetric hip gathering and a dramatic back sweep.',
    fitNotes: 'Skims the figure effortlessly with internal silicone grip trim.',
  }),
  createLuxuryItem({
    id: 'av-w-04',
    sku: 'AV-W-DR04',
    gender: 'Womenswear',
    category: 'Evening & Silk Dresses',
    title: 'Palais Belted Silk-Linen Shirt Dress',
    price: 385,
    badge: 'NEW SEASON',
    modelId: 'elena-vance',
    fabricOrigin: 'Belgian Flax & Silk • 65% Linen / 35% Silk',
    weave: 'linen',
    seed: 8,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Crisp Parisian collar, French cuffs, and a full pleated A-line skirt cinched with a brushed gold buckle belt.',
    fitNotes: 'Relaxed upper bodice with an adjustable belted waist.',
  }),
  createLuxuryItem({
    id: 'av-w-05',
    sku: 'AV-W-DR05',
    gender: 'Womenswear',
    category: 'Evening & Silk Dresses',
    title: 'Aurelia Open-Back Silk Slip Maxi Dress',
    price: 410,
    badge: 'RUNWAY',
    modelId: 'aanya-kapoor',
    fabricOrigin: 'Como Silk • 22-Momme Sand-Washed Silk',
    weave: 'silk',
    seed: 17,
    colors: [
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Liquid-drape bias-cut slip dress with a cowl neckline and low crisscross atelier strap back.',
    fitNotes: 'Bias cut molds naturally to body contours.',
  }),

  // --- Corsets & Silk Blouses (4) ---
  createLuxuryItem({
    id: 'av-w-06',
    sku: 'AV-W-BL01',
    gender: 'Womenswear',
    category: 'Corsets & Silk Blouses',
    title: 'Camille Bishop-Sleeve Silk Georgette Blouse',
    price: 265,
    badge: 'RUNWAY',
    modelId: 'camille-laurent',
    fabricOrigin: 'Como Silk • 100% Mulberry Silk Georgette',
    weave: 'silk',
    seed: 15,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Billowing poet sleeves with elongated mother-of-pearl cuffs and a detachable silk lavallière neck tie.',
    fitNotes: 'Fluid editorial drape; tucks cleanly into high-rise tailoring.',
  }),
  createLuxuryItem({
    id: 'av-w-07',
    sku: 'AV-W-BL02',
    gender: 'Womenswear',
    category: 'Corsets & Silk Blouses',
    title: 'Margaux Sculpted Duchesse Corset Bustier',
    price: 225,
    badge: 'NEW SEASON',
    modelId: 'elena-vance',
    fabricOrigin: 'Como Satin • Structured Silk-Cotton Blend',
    weave: 'silk',
    seed: 6,
    colors: [
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Princess-seamed sweetheart corset bustier with flexible spiral steel boning and couture back lacing.',
    fitNotes: 'Cropped waist length engineered to meet high-waisted trousers.',
  }),
  createLuxuryItem({
    id: 'av-w-08',
    sku: 'AV-W-BL03',
    gender: 'Womenswear',
    category: 'Corsets & Silk Blouses',
    title: 'Colette Draped Satin Surplice Wrap Top',
    price: 235,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'aanya-kapoor',
    fabricOrigin: 'Como Silk • 24-Momme Charmeuse',
    weave: 'silk',
    seed: 1,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Kimono-sleeve wrap blouse with elongated silk waist ties that wrap twice around the waist.',
    fitNotes: 'Adjustable wrap closure accommodates custom bust and waist fit.',
  }),
  createLuxuryItem({
    id: 'av-w-09',
    sku: 'AV-W-BL04',
    gender: 'Womenswear',
    category: 'Corsets & Silk Blouses',
    title: 'Lucie Lace-Trimmed Silk Organza Camisole',
    price: 195,
    badge: 'NEW SEASON',
    modelId: 'camille-laurent',
    fabricOrigin: 'Calais Lace & Como Silk • 100% Silk',
    weave: 'silk',
    seed: 9,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Delicate hand-appliquéd French Chantilly lace neckline on bias-cut mulberry silk.',
    fitNotes: 'Adjustable spaghetti straps; relaxed fluid drape.',
  }),

  // --- Designer Denim (3) ---
  createLuxuryItem({
    id: 'av-w-10',
    sku: 'AV-W-DN01',
    gender: 'Womenswear',
    category: 'Designer Denim',
    title: 'Montaigne High-Rise Selvedge Wide-Leg Jean',
    price: 280,
    badge: 'RUNWAY',
    modelId: 'elena-vance',
    fabricOrigin: 'Okayama Denim • 13oz Japanese Red-Line Selvedge',
    weave: 'denim',
    seed: 12,
    colors: [
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Trouser-tailored 12" high-rise wide-leg selvedge denim with pressed front creases and brushed champagne-gold hardware.',
    fitNotes: '32.5" inseam. Fitted through the hip before breaking into a full wide leg.',
  }),
  createLuxuryItem({
    id: 'av-w-11',
    sku: 'AV-W-DN02',
    gender: 'Womenswear',
    category: 'Designer Denim',
    title: 'Riviera Pintuck Straight-Leg Ecru Denim',
    price: 255,
    badge: 'NEW SEASON',
    modelId: 'camille-laurent',
    fabricOrigin: 'Okayama Denim • 100% Organic Cotton Twill',
    weave: 'denim',
    seed: 10,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Architectural front pintuck seams with turned-up atelier cuffs and red-line selvedge outseams.',
    fitNotes: '29" cuffed inseam. Rigid heritage denim that softens with wear.',
  }),
  createLuxuryItem({
    id: 'av-w-12',
    sku: 'AV-W-DN03',
    gender: 'Womenswear',
    category: 'Designer Denim',
    title: 'Biarritz Belted Chambray Tailored Culotte',
    price: 240,
    badge: 'NEW SEASON',
    modelId: 'aanya-kapoor',
    fabricOrigin: 'Biella Cotton-Linen • 70% Cotton / 30% Flax',
    weave: 'denim',
    seed: 2,
    colors: [
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Fluid wide-leg cropped culotte with deep trouser pockets and detachable self-tie belt.',
    fitNotes: 'Cropped 26" inseam engineered to highlight designer heels.',
  }),

  // --- Luxury Co-Ord Sets (3) ---
  createLuxuryItem({
    id: 'av-w-13',
    sku: 'AV-W-ST01',
    gender: 'Womenswear',
    category: 'Luxury Co-Ord Sets',
    title: 'Provence Linen Tie-Front & Tiered Skirt Set',
    price: 420,
    badge: 'RUNWAY',
    modelId: 'aanya-kapoor',
    fabricOrigin: 'Belgian Flax • 100% Enzyme-Washed Linen',
    weave: 'linen',
    seed: 3,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Two-piece runway ensemble pairing a knotted cropped linen bodice with a sweeping tiered midi skirt.',
    fitNotes: 'Smocked back panels ensure effortless comfort.',
  }),
  createLuxuryItem({
    id: 'av-w-14',
    sku: 'AV-W-ST02',
    gender: 'Womenswear',
    category: 'Luxury Co-Ord Sets',
    title: 'Vendôme Tailored Waistcoat & Palazzo Set',
    price: 495,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'elena-vance',
    fabricOrigin: 'Biella Wool • Super 130s Virgin Wool',
    weave: 'wool',
    seed: 7,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Sculpted six-button waistcoat with back cinch strap paired with double-pleated palazzo trousers.',
    fitNotes: 'Tailored vest with generous 32" inseam fluid trousers.',
  }),
  createLuxuryItem({
    id: 'av-w-15',
    sku: 'AV-W-ST03',
    gender: 'Womenswear',
    category: 'Luxury Co-Ord Sets',
    title: 'Portofino Silk Pajama Shirt & Wide Trouser Set',
    price: 460,
    badge: 'NEW SEASON',
    modelId: 'camille-laurent',
    fabricOrigin: 'Como Silk • 22-Momme Mulberry Silk Twill',
    weave: 'silk',
    seed: 10,
    colors: [
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Piped notched-collar silk lounge shirt paired with flowing drawstring palazzo trousers.',
    fitNotes: 'Relaxed luxury drape.',
  }),

  // --- Trench Coats & Blazers (3) ---
  createLuxuryItem({
    id: 'av-w-16',
    sku: 'AV-W-OW01',
    gender: 'Womenswear',
    category: 'Trench Coats & Blazers',
    title: 'Belgrave Double-Breasted Wool-Silk Trench',
    price: 620,
    badge: 'RUNWAY',
    modelId: 'elena-vance',
    fabricOrigin: 'Biella Wool • 85% Virgin Wool / 15% Silk',
    weave: 'wool',
    seed: 0,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Iconic full-length runway trench with storm flaps, horn buttons, deep back vent, and belted waist.',
    fitNotes: 'Designed with tailored shoulder room for layering over knitwear.',
  }),
  createLuxuryItem({
    id: 'av-w-17',
    sku: 'AV-W-OW02',
    gender: 'Womenswear',
    category: 'Trench Coats & Blazers',
    title: 'Saint-Germain Sculpted Hourglass Wool Blazer',
    price: 485,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'camille-laurent',
    fabricOrigin: 'Biella Wool • Super 140s Barathea Wool',
    weave: 'wool',
    seed: 7,
    colors: [
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Sharp nipped-waist single-breasted blazer with peak lapels and hand-sewn Milanese buttonholes.',
    fitNotes: 'Tailored waist suppression; true to size.',
  }),
  createLuxuryItem({
    id: 'av-w-18',
    sku: 'AV-W-OW03',
    gender: 'Womenswear',
    category: 'Trench Coats & Blazers',
    title: 'Marais Cropped Bouclé Couture Jacket',
    price: 450,
    badge: 'NEW SEASON',
    modelId: 'aanya-kapoor',
    fabricOrigin: 'Como Tweed • Cotton-Silk Ribbon Bouclé',
    weave: 'wool',
    seed: 11,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Textured Italian bouclé jacket finished with hand-braided trim and brushed champagne-gold crest buttons.',
    fitNotes: 'Cropped waist silhouette; fits true to size.',
  }),

  // --- Designer Heels & Boots (2) ---
  createLuxuryItem({
    id: 'av-w-19',
    sku: 'AV-W-SH01',
    gender: 'Womenswear',
    category: 'Designer Heels & Boots',
    title: 'Sienna Sculpted Heel Nappa Strappy Sandals',
    price: 325,
    badge: 'RUNWAY',
    modelId: 'elena-vance',
    fabricOrigin: 'Tuscan Nappa • 100% Italian Calfskin',
    weave: 'leather',
    seed: 13,
    colors: [
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Hand-lasted in Marche, Italy with asymmetrical tubular nappa straps and an architectural 75mm flare heel.',
    fitNotes: 'XS = EU 36, S = EU 37, M = EU 38, L = EU 39, XL = EU 40.',
  }),
  createLuxuryItem({
    id: 'av-w-20',
    sku: 'AV-W-SH02',
    gender: 'Womenswear',
    category: 'Designer Heels & Boots',
    title: 'Odette Knee-High Glove Calfskin Runway Boots',
    price: 490,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'camille-laurent',
    fabricOrigin: 'Tuscan Calfskin • Leather-Lined Stiletto Heel',
    weave: 'leather',
    seed: 14,
    colors: [
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1518049362265-d5b2a6467637?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Supple Italian glove-leather tall boots with an almond toe and sleek 80mm covered heel.',
    fitNotes: 'True to European sizing.',
  }),

  // ==========================================================================
  // MENSWEAR COLLECTION (20 ITEMS)
  // ==========================================================================
  // --- Tailored Suits & Tuxedos (5) ---
  createLuxuryItem({
    id: 'av-m-01',
    sku: 'AV-M-SU01',
    gender: 'Menswear',
    category: 'Tailored Suits & Tuxedos',
    title: 'Brera Double-Breasted Super 150s Wool Suit',
    price: 720,
    badge: 'RUNWAY',
    modelId: 'julian-mercer',
    fabricOrigin: 'Biella Wool • Zegna-Grade Super 150s Twill',
    weave: 'wool',
    seed: 0,
    colors: [
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Full-canvas Milanese six-on-two double-breasted suit with sweeping peak lapels, roped shoulders, and pleated trousers.',
    fitNotes: 'Tailored drop-7 silhouette with unfinished hems for bespoke cuffing.',
  }),
  createLuxuryItem({
    id: 'av-m-02',
    sku: 'AV-M-SU02',
    gender: 'Menswear',
    category: 'Tailored Suits & Tuxedos',
    title: 'Opéra Silk-Lapel Evening Tuxedo Ensemble',
    price: 760,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'aarav-mehta',
    fabricOrigin: 'Como Silk & Barathea Wool • 100% Virgin Wool',
    weave: 'silk',
    seed: 8,
    colors: [
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Single-breasted shawl-collar dinner suit faced in lustrous Como silk grosgrain with satin-braided tuxedo trousers.',
    fitNotes: 'Crisp waist suppression with dual back vents.',
  }),
  createLuxuryItem({
    id: 'av-m-03',
    sku: 'AV-M-SU03',
    gender: 'Menswear',
    category: 'Tailored Suits & Tuxedos',
    title: 'Savile Unstructured Cashmere-Silk Blazer',
    price: 540,
    badge: 'NEW SEASON',
    modelId: 'mateo-silva',
    fabricOrigin: 'Biella Cashmere • 70% Cashmere / 30% Silk',
    weave: 'wool',
    seed: 3,
    colors: [
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Featherweight Neapolitan spalla camicia shoulder construction with patch pockets and genuine horn buttons.',
    fitNotes: 'Soft, natural shoulder drape; fits true to chest size.',
  }),
  createLuxuryItem({
    id: 'av-m-04',
    sku: 'AV-M-SU04',
    gender: 'Menswear',
    category: 'Tailored Suits & Tuxedos',
    title: 'Capri Relaxed-Drape Irish Linen Suit',
    price: 525,
    badge: 'NEW SEASON',
    modelId: 'julian-mercer',
    fabricOrigin: 'Belgian & Irish Flax • 280gsm Heavy Linen',
    weave: 'linen',
    seed: 2,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Breathable unlined two-piece resort suit with notched lapels and drawstring-waist pleated trousers.',
    fitNotes: 'Relaxed architectural cut; take your regular size.',
  }),
  createLuxuryItem({
    id: 'av-m-05',
    sku: 'AV-M-SU05',
    gender: 'Menswear',
    category: 'Tailored Suits & Tuxedos',
    title: 'Galleria Three-Piece Flannel Tailored Suit',
    price: 790,
    badge: 'RUNWAY',
    modelId: 'aarav-mehta',
    fabricOrigin: 'Biella Flannel • Vitale Barberis Super 130s',
    weave: 'wool',
    seed: 5,
    colors: [
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Includes single-breasted peak-lapel jacket, five-button waistcoat, and double-pleated trousers.',
    fitNotes: 'Classic Milanese tailored fit.',
  }),

  // --- Silk Shirts & Cashmere Knitwear (4) ---
  createLuxuryItem({
    id: 'av-m-06',
    sku: 'AV-M-SHK1',
    gender: 'Menswear',
    category: 'Silk Shirts & Cashmere Knitwear',
    title: 'Rivoli Cuban-Collar Heavy Silk Twill Shirt',
    price: 285,
    badge: 'RUNWAY',
    modelId: 'aarav-mehta',
    fabricOrigin: 'Como Silk • 22-Momme Mulberry Silk Twill',
    weave: 'silk',
    seed: 14,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Fluid camp-collar runway shirt with concealed mother-of-pearl placket and deep back yoke pleat.',
    fitNotes: 'Relaxed drape through the chest with a straight vented hem.',
  }),
  createLuxuryItem({
    id: 'av-m-07',
    sku: 'AV-M-SHK2',
    gender: 'Menswear',
    category: 'Silk Shirts & Cashmere Knitwear',
    title: 'Loro Fine-Gauge Cashmere-Silk Knit Polo',
    price: 310,
    badge: 'NEW SEASON',
    modelId: 'julian-mercer',
    fabricOrigin: 'Mongolian Cashmere • 70% Cashmere / 30% Silk',
    weave: 'wool',
    seed: 15,
    colors: [
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      '18-gauge breathable open-placket knit polo with ribbed Milano collar and tubular cuffs.',
    fitNotes: 'Refined close-to-body layering fit; size up for a looser drape.',
  }),
  createLuxuryItem({
    id: 'av-m-08',
    sku: 'AV-M-SHK3',
    gender: 'Menswear',
    category: 'Silk Shirts & Cashmere Knitwear',
    title: 'Marais Band-Collar Sea Island Cotton Shirt',
    price: 225,
    badge: 'NEW SEASON',
    modelId: 'mateo-silva',
    fabricOrigin: 'Albini Cotton • 100% West Indian Sea Island',
    weave: 'linen',
    seed: 6,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Crisp minimalist band collar with single-needle French side seams and Australian pearl buttons.',
    fitNotes: 'Tailored Parisian fit.',
  }),
  createLuxuryItem({
    id: 'av-m-09',
    sku: 'AV-M-SHK4',
    gender: 'Menswear',
    category: 'Silk Shirts & Cashmere Knitwear',
    title: 'Cortina Ribbed Cashmere Mock-Neck Sweater',
    price: 365,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'julian-mercer',
    fabricOrigin: 'Biella Cashmere • 100% 2-Ply Pure Cashmere',
    weave: 'wool',
    seed: 7,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Architectural English-ribbed mock neck engineered to layer seamlessly beneath tailored overcoats.',
    fitNotes: 'True to size.',
  }),

  // --- Selvedge Denim & Pleated Trousers (3) ---
  createLuxuryItem({
    id: 'av-m-10',
    sku: 'AV-M-DN01',
    gender: 'Menswear',
    category: 'Selvedge Denim & Pleated Trousers',
    title: 'Véra Double-Pleated Wool Gurkha Trousers',
    price: 315,
    badge: 'RUNWAY',
    modelId: 'aarav-mehta',
    fabricOrigin: 'Biella Wool • 100% High-Twist Tropical Wool',
    weave: 'wool',
    seed: 11,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'High-waisted double-pleated runway trousers with extended waist-tab buckles and crisp front creases.',
    fitNotes: 'Tapered full-length leg with 33" inseam.',
  }),
  createLuxuryItem({
    id: 'av-m-11',
    sku: 'AV-M-DN02',
    gender: 'Menswear',
    category: 'Selvedge Denim & Pleated Trousers',
    title: 'Kuroki 14oz Raw Selvedge Straight Denim',
    price: 295,
    badge: 'NEW SEASON',
    modelId: 'mateo-silva',
    fabricOrigin: 'Okayama Denim • 14oz Rope-Dyed Selvedge',
    weave: 'denim',
    seed: 11,
    colors: [
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Woven on vintage Toyoda shuttle looms with custom champagne-gold rivets and chain-stitched hems.',
    fitNotes: 'Mid-rise classic straight leg; 33" inseam.',
  }),
  createLuxuryItem({
    id: 'av-m-12',
    sku: 'AV-M-DN03',
    gender: 'Menswear',
    category: 'Selvedge Denim & Pleated Trousers',
    title: 'Amalfi Drawstring Linen-Silk Resort Trousers',
    price: 265,
    badge: 'NEW SEASON',
    modelId: 'julian-mercer',
    fabricOrigin: 'Belgian Flax & Silk • 75% Linen / 25% Silk',
    weave: 'linen',
    seed: 15,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Effortless wide-straight resort trousers with concealed interior drawstring and horn button fly.',
    fitNotes: 'Relaxed full-length fit.',
  }),

  // --- Resort Co-Ord Sets (3) ---
  createLuxuryItem({
    id: 'av-m-13',
    sku: 'AV-M-ST01',
    gender: 'Menswear',
    category: 'Resort Co-Ord Sets',
    title: 'Como Silk Overshirt & Relaxed Trouser Set',
    price: 520,
    badge: 'RUNWAY',
    modelId: 'aarav-mehta',
    fabricOrigin: 'Como Silk • 24-Momme Sand-Washed Silk',
    weave: 'silk',
    seed: 1,
    colors: [
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Champagne',
        code: 'CHP',
        photo:
          'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Coordinated boxy silk overshirt with twin flap pockets paired with fluid matching drawstring trousers.',
    fitNotes: 'Contemporary relaxed runway proportions.',
  }),
  createLuxuryItem({
    id: 'av-m-14',
    sku: 'AV-M-ST02',
    gender: 'Menswear',
    category: 'Resort Co-Ord Sets',
    title: 'Tangier Belted Linen Safari Jacket & Trouser Set',
    price: 495,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'mateo-silva',
    fabricOrigin: 'Belgian Flax • 100% Heavyweight Linen',
    weave: 'linen',
    seed: 2,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Four-pocket belted safari overshirt paired with straight-leg pleated linen trousers.',
    fitNotes: 'True to size with adjustable waist belt.',
  }),
  createLuxuryItem({
    id: 'av-m-15',
    sku: 'AV-M-ST03',
    gender: 'Menswear',
    category: 'Resort Co-Ord Sets',
    title: 'Positano Knit Cabana Shirt & Tailored Short Set',
    price: 410,
    badge: 'NEW SEASON',
    modelId: 'julian-mercer',
    fabricOrigin: 'Biella Silk-Cotton • Fine Open-Weave Knit',
    weave: 'linen',
    seed: 7,
    colors: [
      {
        name: 'Ivory Silk',
        code: 'IVR',
        photo:
          'https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Breathable Riviera knit button-through shirt matched with tailored pleated resort shorts.',
    fitNotes: 'Relaxed resort fit.',
  }),

  // --- Wool Overcoats & Leather Jackets (3) ---
  createLuxuryItem({
    id: 'av-m-16',
    sku: 'AV-M-OW01',
    gender: 'Menswear',
    category: 'Wool Overcoats & Leather Jackets',
    title: 'Mayfair Double-Faced Cashmere Belted Overcoat',
    price: 740,
    badge: 'RUNWAY',
    modelId: 'julian-mercer',
    fabricOrigin: 'Biella Cashmere • 90% Virgin Wool / 10% Cashmere',
    weave: 'wool',
    seed: 9,
    colors: [
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Hand-finished double-faced raglan overcoat with ulster lapels, waist sash, and deep walking vent.',
    fitNotes: 'Generous tailoring engineered to layer cleanly over suiting.',
  }),
  createLuxuryItem({
    id: 'av-m-17',
    sku: 'AV-M-OW02',
    gender: 'Menswear',
    category: 'Wool Overcoats & Leather Jackets',
    title: 'Navigli Full-Grain Lambskin Leather Aviator Jacket',
    price: 690,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'mateo-silva',
    fabricOrigin: 'Tuscan Calf & Lambskin • Silk Satin Lining',
    weave: 'leather',
    seed: 10,
    colors: [
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Supple Italian lambskin blouson with two-way brushed champagne zipper and ribbed cashmere-blend hem.',
    fitNotes: 'Cropped waist length with clean tailored shoulders.',
  }),
  createLuxuryItem({
    id: 'av-m-18',
    sku: 'AV-M-OW03',
    gender: 'Menswear',
    category: 'Wool Overcoats & Leather Jackets',
    title: 'Soho Tuscan Suede Harrington Overshirt Jacket',
    price: 640,
    badge: 'NEW SEASON',
    modelId: 'aarav-mehta',
    fabricOrigin: 'Tuscan Suede • 100% Full-Grain Calf Suede',
    weave: 'leather',
    seed: 4,
    colors: [
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Midnight Navy',
        code: 'NVY',
        photo:
          'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Velvety unlined Italian calf suede jacket with horn buttons and silk-lined sleeves.',
    fitNotes: 'True to size.',
  }),

  // --- Italian Loafers & Boots (2) ---
  createLuxuryItem({
    id: 'av-m-19',
    sku: 'AV-M-SH01',
    gender: 'Menswear',
    category: 'Italian Loafers & Boots',
    title: 'Brera Hand-Stitched Box Calfskin Penny Loafers',
    price: 360,
    badge: 'RUNWAY',
    modelId: 'julian-mercer',
    fabricOrigin: 'Tuscan Calfskin • Blake-Rapid Stitched Sole',
    weave: 'leather',
    seed: 12,
    colors: [
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Deep Burgundy',
        code: 'BRG',
        photo:
          'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Bench-made in Marche, Italy from burnished French box calfskin with hand-sewn apron stitching.',
    fitNotes: 'S = EU 41 (US 8), M = EU 42 (US 9), L = EU 43 (US 10), XL = EU 44 (US 11).',
  }),
  createLuxuryItem({
    id: 'av-m-20',
    sku: 'AV-M-SH02',
    gender: 'Menswear',
    category: 'Italian Loafers & Boots',
    title: 'Dolomiti Goodyear-Welted Calfskin Chelsea Boots',
    price: 440,
    badge: 'ATELIER EXCLUSIVE',
    modelId: 'mateo-silva',
    fabricOrigin: 'Tuscan Calfskin • Storm-Welted Leather & Lug Sole',
    weave: 'leather',
    seed: 13,
    colors: [
      {
        name: 'Obsidian Black',
        code: 'OBS',
        photo:
          'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Espresso',
        code: 'ESP',
        photo:
          'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Warm Taupe',
        code: 'TPE',
        photo:
          'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1400&q=85',
      },
    ],
    description:
      'Chiseled-toe Italian calfskin Chelsea boots with tonal woven pull tabs and stacked leather heel.',
    fitNotes: 'True to European sizing.',
  }),
];

// ============================================================================
// 6. INTERACTIVE EDITORIAL LOOKBOOK ("SHOP THE COMPLETE OUTFIT")
// ============================================================================
const LOOKBOOK_EDITORIALS = [
  {
    id: 'look-01',
    number: 'LOOK 01 • PARIS SALON',
    title: 'The Avenue Montaigne Silk & Trench Edit',
    gender: 'Womenswear',
    modelId: 'elena-vance',
    heroPhoto:
      'https://images.unsplash.com/photo-1551803091-e20673f15770?auto=format&fit=crop&w=1400&q=85',
    subtitle: 'Double-faced wool-silk tailoring layered over 30-momme Como silk.',
    story:
      'Photographed outside our Paris flagship: Elena Vance wears the Belgrave Wool-Silk Trench over the Seraphina Tiered Mulberry Silk Gown and Sienna Strappy Nappa Sandals.',
    hotspots: [
      {
        x: 46,
        y: 34,
        productId: 'av-w-16',
        swatchName: 'Warm Taupe',
        label: 'Belgrave Wool-Silk Trench',
      },
      {
        x: 54,
        y: 58,
        productId: 'av-w-01',
        swatchName: 'Ivory Silk',
        label: 'Seraphina Mulberry Silk Gown',
      },
      {
        x: 49,
        y: 86,
        productId: 'av-w-19',
        swatchName: 'Champagne',
        label: 'Sienna Nappa Sandals',
      },
    ],
  },
  {
    id: 'look-02',
    number: 'LOOK 02 • MILAN ATELIER',
    title: 'The Brera Full-Canvas Double-Breasted Edit',
    gender: 'Menswear',
    modelId: 'julian-mercer',
    heroPhoto:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85',
    subtitle: 'Super 150s Biella virgin wool paired with hand-stitched box calfskin.',
    story:
      'Julian Mercer wears our signature Brera Double-Breasted Wool Suit in Obsidian Black, styled with the Band-Collar Sea Island Cotton Shirt and Brera Penny Loafers.',
    hotspots: [
      {
        x: 50,
        y: 36,
        productId: 'av-m-01',
        swatchName: 'Obsidian Black',
        label: 'Brera Double-Breasted Suit',
      },
      {
        x: 49,
        y: 24,
        productId: 'av-m-08',
        swatchName: 'Ivory Silk',
        label: 'Sea Island Cotton Shirt',
      },
      {
        x: 52,
        y: 85,
        productId: 'av-m-19',
        swatchName: 'Espresso',
        label: 'Brera Calfskin Loafers',
      },
    ],
  },
  {
    id: 'look-03',
    number: 'LOOK 03 • NEW YORK SOHO',
    title: 'The Left Bank Silk Georgette & Selvedge Study',
    gender: 'Womenswear',
    modelId: 'camille-laurent',
    heroPhoto:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85',
    subtitle: 'Sand-washed silk georgette anchored by 13oz Okayama selvedge denim.',
    story:
      'Camille Laurent pairs the Camille Bishop-Sleeve Silk Blouse with high-rise Montaigne Wide-Leg Selvedge Denim and Odette Glove Calfskin Boots.',
    hotspots: [
      {
        x: 48,
        y: 30,
        productId: 'av-w-06',
        swatchName: 'Ivory Silk',
        label: 'Camille Silk Georgette Blouse',
      },
      {
        x: 52,
        y: 62,
        productId: 'av-w-10',
        swatchName: 'Midnight Navy',
        label: 'Montaigne Selvedge Denim',
      },
      {
        x: 48,
        y: 86,
        productId: 'av-w-20',
        swatchName: 'Espresso',
        label: 'Odette Runway Boots',
      },
    ],
  },
  {
    id: 'look-04',
    number: 'LOOK 04 • MILAN WINTER',
    title: 'The Mayfair Cashmere & Gurkha Tailoring Edit',
    gender: 'Menswear',
    modelId: 'aarav-mehta',
    heroPhoto:
      'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=1400&q=85',
    subtitle: 'Double-faced Biella cashmere over high-twist tropical wool trousers.',
    story:
      'Aarav Mehta wears the Mayfair Cashmere Belted Overcoat in Warm Taupe layered over the Rivoli Heavy Silk Twill Shirt and Double-Pleated Wool Gurkha Trousers.',
    hotspots: [
      {
        x: 47,
        y: 35,
        productId: 'av-m-16',
        swatchName: 'Warm Taupe',
        label: 'Mayfair Cashmere Overcoat',
      },
      {
        x: 52,
        y: 26,
        productId: 'av-m-06',
        swatchName: 'Ivory Silk',
        label: 'Rivoli Silk Twill Shirt',
      },
      {
        x: 50,
        y: 68,
        productId: 'av-m-10',
        swatchName: 'Warm Taupe',
        label: 'Wool Gurkha Trousers',
      },
    ],
  },
];

// ============================================================================
// 7. REAL HIGH-FASHION EDITORIAL STUDIO VIEWER (MULTI-ANGLE + 3X LOUPE)
// ============================================================================
function EditorialStudioViewer({
  product,
  variant,
  compact = false,
  onOpenLightbox,
}) {
  const stageRef = useRef(null);
  const [angleIdx, setAngleIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(false);
  const [lightingIdx, setLightingIdx] = useState(0);
  const [loupePinned, setLoupePinned] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [cursorPct, setCursorPct] = useState({ x: 50, y: 42 });
  const [resolvedUrl, setResolvedUrl] = useState('');

  const dragRef = useRef({ active: false, startX: 0, startIdx: 0, moved: false });

  const angles = variant?.angles || [];
  const activeAngle = angles[angleIdx] || angles[0];
  const lighting =
    STUDIO_LIGHTING_MODES[lightingIdx] || STUDIO_LIGHTING_MODES[0];
  const model =
    EDITORIAL_MODELS.find((m) => m.id === product?.modelId) ||
    EDITORIAL_MODELS[0];

  useEffect(() => {
    setAngleIdx(0);
  }, [product?.id, variant?.name]);

  // Auto-Cycle 360° through the 5 real editorial angles
  useEffect(() => {
    if (!autoCycle || angles.length <= 1) return;
    const timer = setInterval(() => {
      setAngleIdx((prev) => (prev + 1) % angles.length);
    }, 1500);
    return () => clearInterval(timer);
  }, [autoCycle, angles.length]);

  const updateCursorFromClient = (clientX, clientY) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setCursorPct({ x, y });
  };

  const handlePointerDown = (clientX, clientY) => {
    setAutoCycle(false);
    dragRef.current = {
      active: true,
      startX: clientX,
      startIdx: angleIdx,
      moved: false,
    };
    updateCursorFromClient(clientX, clientY);
  };

  useEffect(() => {
    const onMove = (e) => {
      if (!dragRef.current.active) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const dx = clientX - dragRef.current.startX;
      if (Math.abs(dx) > 6) {
        dragRef.current.moved = true;
      }
      const step = Math.round(dx / 55);
      const len = angles.length || 5;
      const next = (((dragRef.current.startIdx + step) % len) + len) % len;
      setAngleIdx(next);
    };

    const onUp = () => {
      dragRef.current.active = false;
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [angles.length]);

  const showOpticalLoupe = isHovering || loupePinned;
  const activeHighResUrl = toHighResUrl(resolvedUrl || activeAngle?.url, 2200);

  return (
    <div className="bg-[#F1EBE1] border border-[#C8BBAE] rounded-sm overflow-hidden shadow-sm">
      {/* Top Studio Controls: 4 Real Studio Lighting Gradings + 3x Optical Fabric Zoom */}
      <div className="px-3.5 py-2.5 bg-[#FAF7F2] border-b border-[#C8BBAE]/70 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[9px] tracking-[0.18em] uppercase text-[#8C7D70] mr-1">
            Studio Lighting:
          </span>
          {STUDIO_LIGHTING_MODES.map((mode, idx) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setLightingIdx(idx)}
              className={`px-2 py-1 text-[10px] tracking-wider rounded-xs border transition-colors ${
                lightingIdx === idx
                  ? 'bg-[#1E1815] text-[#FAF7F2] border-[#1E1815]'
                  : 'bg-[#F1EBE1] text-[#1E1815] border-[#C8BBAE]/80 hover:border-[#5E1926]'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLoupePinned((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase rounded-xs border transition-colors ${
              loupePinned
                ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926]'
                : 'bg-[#FAF7F2] text-[#1E1815] border-[#C8BBAE] hover:border-[#5E1926]'
            }`}
          >
            <ZoomIn className="w-3 h-3" />
            3× Fabric Zoom
          </button>

          {onOpenLightbox && (
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  angles,
                  initialAngleIdx: angleIdx,
                  product,
                  variant,
                  lighting,
                })
              }
              aria-label="Open fullscreen 1x to 3.5x zoom lightbox"
              className="p-1.5 bg-[#FAF7F2] text-[#1E1815] hover:text-[#5E1926] border border-[#C8BBAE] rounded-xs transition-colors"
              title="Fullscreen High-Res Lightbox (1× – 3.5×)"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Editorial Gallery Stage: Thumbnail Strip + High-Res Runway Model Photo */}
      <div className="grid grid-cols-12 bg-[#FAF7F2]">
        {/* Left Vertical Multi-Angle Thumbnails (Desktop) */}
        <div className="hidden sm:flex sm:col-span-2 flex-col gap-2 p-2.5 bg-[#F1EBE1]/75 border-r border-[#C8BBAE]/60 justify-between">
          <div className="space-y-2">
            {angles.map((ang, idx) => {
              const active = idx === angleIdx;
              return (
                <button
                  key={ang.label}
                  type="button"
                  onClick={() => {
                    setAutoCycle(false);
                    setAngleIdx(idx);
                  }}
                  className={`group w-full text-left rounded-xs overflow-hidden border transition-all ${
                    active
                      ? 'border-[#5E1926] ring-1 ring-[#5E1926]'
                      : 'border-[#C8BBAE]/80 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#FAF7F2]">
                    <EditorialImage
                      src={ang.url}
                      alt={`${product.title} — ${ang.label}`}
                      gender={product.gender}
                      className="w-full h-full object-cover object-top"
                      style={{ filter: lighting.cssFilter }}
                    />
                  </div>
                  <p
                    className={`px-1 py-1 text-[8px] tracking-wider uppercase truncate text-center ${
                      active
                        ? 'bg-[#5E1926] text-[#FAF7F2] font-semibold'
                        : 'bg-[#FAF7F2] text-[#1E1815]'
                    }`}
                  >
                    {ang.label.split(' ')[0]}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="text-[8px] tracking-[0.16em] uppercase text-[#8C7D70] text-center">
            5 Angles
          </p>
        </div>

        {/* Primary High-Resolution Runway Model Photo with 3x Optical Magnifier Lens */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          onMouseMove={(e) => updateCursorFromClient(e.clientX, e.clientY)}
          onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
          onTouchStart={(e) => {
            if (e.touches[0]) {
              handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
            }
          }}
          onClick={() => {
            if (!dragRef.current.moved && onOpenLightbox) {
              onOpenLightbox({
                angles,
                initialAngleIdx: angleIdx,
                product,
                variant,
                lighting,
              });
            }
          }}
          className={`col-span-12 sm:col-span-10 relative ${
            compact ? 'h-[430px] sm:h-[490px]' : 'h-[480px] sm:h-[580px]'
          } overflow-hidden cursor-zoom-in select-none bg-[#F1EBE1]`}
        >
          <EditorialImage
            src={activeAngle?.url}
            alt={`${product.title} in ${variant?.name} — ${activeAngle?.label}`}
            gender={product.gender}
            onResolvedSrc={(url) => setResolvedUrl(url)}
            className="w-full h-full object-cover object-top transition-all duration-500"
            style={{ filter: lighting.cssFilter }}
          />

          {/* Subtle Studio Lighting Ambient Tint Overlay */}
          <div
            className="absolute inset-0 pointer-events-none transition-colors duration-500"
            style={{ backgroundColor: lighting.tintOverlay }}
          />

          {/* Top-Left Live 360° Angle & Lighting Telemetry Badge */}
          <div className="absolute top-3 left-3 pointer-events-none flex flex-col gap-1">
            <span className="px-2.5 py-1 bg-[#FAF7F2]/92 backdrop-blur-xs border border-[#C8BBAE] text-[#5E1926] text-[9px] tracking-[0.18em] uppercase font-semibold rounded-xs">
              {activeAngle?.deg ?? 0}° • {activeAngle?.label}
            </span>
            <span className="px-2 py-0.5 bg-[#1E1815]/80 text-[#FAF7F2] text-[8px] tracking-[0.18em] uppercase rounded-xs w-fit">
              {lighting.badgeText}
            </span>
          </div>

          {/* Top-Right Auto-Cycle 360° Toggle */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setAutoCycle((c) => !c);
            }}
            className={`absolute top-3 right-3 px-3 py-1.5 text-[10px] tracking-[0.16em] uppercase font-medium rounded-xs border flex items-center gap-1.5 shadow-xs transition-colors ${
              autoCycle
                ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926]'
                : 'bg-[#FAF7F2]/92 text-[#1E1815] border-[#C8BBAE] hover:border-[#5E1926]'
            }`}
          >
            {autoCycle ? (
              <Pause className="w-3 h-3" />
            ) : (
              <Play className="w-3 h-3" />
            )}
            {autoCycle ? 'Pause 360°' : 'Auto-Cycle 360°'}
          </button>

          {/* Cursor-Following 3x Optical Magnifier Lens */}
          {showOpticalLoupe && (
            <div
              className="pointer-events-none absolute z-20 w-44 h-44 sm:w-52 sm:h-52 rounded-full border-2 border-[#B89758] shadow-[0_18px_40px_rgba(30,24,21,0.45)] overflow-hidden"
              style={{
                left: `calc(${cursorPct.x}% - 96px)`,
                top: `calc(${cursorPct.y}% - 96px)`,
                backgroundImage: `url("${activeHighResUrl}")`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: '320%',
                backgroundPosition: `${cursorPct.x}% ${cursorPct.y}%`,
                filter: lighting.cssFilter,
              }}
            >
              <div className="absolute inset-x-0 bottom-2 flex justify-center">
                <span className="px-2 py-0.5 bg-[#1E1815]/90 text-[#FAF7F2] text-[8px] tracking-[0.16em] uppercase rounded-xs border border-[#B89758]/60">
                  3.0× Optical Weave
                </span>
              </div>
            </div>
          )}

          {/* Bottom Editorial Model Stats & Interaction Hint Bar */}
          <div className="absolute bottom-3 inset-x-3 px-3.5 py-2 bg-[#FAF7F2]/94 backdrop-blur-xs border border-[#C8BBAE] rounded-xs flex flex-wrap items-center justify-between gap-2 text-[10px]">
            <div>
              <span className="uppercase tracking-[0.16em] text-[#5E1926] font-semibold">
                Model:{' '}
              </span>
              <strong className="font-editorial text-sm text-[#1E1815]">
                {model.name}
              </strong>{' '}
              <span className="text-[#8C7D70]">
                • {model.height} • Wearing Size {model.wearingSize}
              </span>
            </div>

            <span className="text-[9px] tracking-[0.14em] uppercase text-[#8C7D70] hidden md:inline">
              Drag to rotate • Hover for 3× zoom • Click for fullscreen
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Angle Selector Pills (Mobile & Desktop Quick Switcher) */}
      <div className="px-3.5 py-2.5 bg-[#FAF7F2] border-t border-[#C8BBAE]/70 flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1.5">
          {angles.map((ang, idx) => (
            <button
              key={ang.label}
              type="button"
              onClick={() => {
                setAutoCycle(false);
                setAngleIdx(idx);
              }}
              className={`px-2.5 py-1.5 text-[9px] sm:text-[10px] tracking-[0.12em] uppercase rounded-xs border whitespace-nowrap transition-colors ${
                angleIdx === idx
                  ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926] font-medium'
                  : 'bg-[#F1EBE1] text-[#1E1815] border-[#C8BBAE]/80 hover:border-[#5E1926]'
              }`}
            >
              {ang.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() =>
              setAngleIdx((prev) => (prev - 1 + angles.length) % angles.length)
            }
            aria-label="Previous angle"
            className="p-1.5 bg-[#F1EBE1] hover:bg-[#5E1926] text-[#1E1815] hover:text-[#FAF7F2] border border-[#C8BBAE] rounded-xs"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAngleIdx((prev) => (prev + 1) % angles.length)}
            aria-label="Next angle"
            className="p-1.5 bg-[#F1EBE1] hover:bg-[#5E1926] text-[#1E1815] hover:text-[#FAF7F2] border border-[#C8BBAE] rounded-xs"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 8. FULLSCREEN HIGH-RES LIGHTBOX MODAL (1.0x TO 3.5x ZOOM SLIDER)
// ============================================================================
function FullscreenZoomLightbox({ data, onClose }) {
  const [angleIdx, setAngleIdx] = useState(data.initialAngleIdx || 0);
  const [zoomScale, setZoomScale] = useState(1.5);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const angles = data.angles || [];
  const currentAngle = angles[angleIdx] || angles[0];

  useEffect(() => {
    setPan({ x: 0, y: 0 });
  }, [angleIdx]);

  const handleMouseDown = (e) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: pan.x,
      origY: pan.y,
    };
  };

  useEffect(() => {
    const onMove = (e) => {
      if (!dragRef.current.active) return;
      setPan({
        x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
        y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
      });
    };
    const onUp = () => {
      dragRef.current.active = false;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-[#1E1815]/95 text-[#FAF7F2] flex flex-col">
      {/* Top Lightbox Header */}
      <div className="px-5 py-3.5 border-b border-[#C8BBAE]/25 flex items-center justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#B89758]">
            {data.product.fabricOrigin} • {data.variant.name}
          </p>
          <h3 className="font-editorial text-xl sm:text-2xl">
            {data.product.title} —{' '}
            <span className="italic">{currentAngle?.label}</span>
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen zoom"
          className="p-2 bg-[#FAF7F2]/10 hover:bg-[#5E1926] rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main High-Res Pannable Image Stage */}
      <div
        onMouseDown={handleMouseDown}
        className="flex-1 relative overflow-hidden flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
      >
        <div
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomScale})`,
            transition: dragRef.current.active ? 'none' : 'transform 0.2s ease-out',
          }}
          className="max-h-[75vh] max-w-[90vw] flex items-center justify-center"
        >
          <EditorialImage
            src={toHighResUrl(currentAngle?.url, 2400)}
            alt={data.product.title}
            gender={data.product.gender}
            className="max-h-[75vh] w-auto object-contain rounded-xs shadow-2xl"
            style={{ filter: data.lighting?.cssFilter }}
          />
        </div>

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-[#1E1815]/85 border border-[#B89758]/50 rounded-full text-[10px] tracking-[0.16em] uppercase text-[#C8BBAE]">
          Drag image to pan • Adjust slider below from 1.0× to 3.5×
        </div>
      </div>

      {/* Bottom Zoom Slider (1.0x to 3.5x) & Angle Switcher */}
      <div className="px-5 py-4 bg-[#14100E] border-t border-[#C8BBAE]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full">
          {angles.map((ang, idx) => (
            <button
              key={ang.label}
              type="button"
              onClick={() => setAngleIdx(idx)}
              className={`px-3 py-1.5 text-[10px] tracking-[0.14em] uppercase rounded-xs border whitespace-nowrap ${
                angleIdx === idx
                  ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926]'
                  : 'bg-transparent text-[#C8BBAE] border-[#C8BBAE]/40 hover:border-[#FAF7F2]'
              }`}
            >
              {ang.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-80">
          <button
            type="button"
            onClick={() => setZoomScale((z) => Math.max(1, +(z - 0.25).toFixed(2)))}
            aria-label="Zoom out"
            className="p-1.5 border border-[#C8BBAE]/40 rounded-xs hover:border-[#B89758]"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <input
            type="range"
            min="1"
            max="3.5"
            step="0.1"
            value={zoomScale}
            onChange={(e) => setZoomScale(Number(e.target.value))}
            aria-label="Optical zoom magnification"
            className="flex-1 av-zoom-slider"
          />

          <button
            type="button"
            onClick={() =>
              setZoomScale((z) => Math.min(3.5, +(z + 0.25).toFixed(2)))
            }
            aria-label="Zoom in"
            className="p-1.5 border border-[#C8BBAE]/40 rounded-xs hover:border-[#B89758]"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono text-[#B89758] w-12 text-right">
            {zoomScale.toFixed(1)}×
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 9. MAIN FLAGSHIP STOREFRONT APPLICATION — ATELIER VÉRA
// ============================================================================
export default function App() {
  useMaisonStyles();

  // Primary Navigation Views
  const [activeNav, setActiveNav] = useState('home');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Hero Runway Showcase State
  const [heroProductIdx, setHeroProductIdx] = useState(0);
  const [heroVariantIdx, setHeroVariantIdx] = useState(0);

  // Catalog Filters
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modelFilter, setModelFilter] = useState('All');
  const [colorFilter, setColorFilter] = useState('All');
  const [sizeFilter, setSizeFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('featured');
  const [cardVariantMap, setCardVariantMap] = useState({});

  // Persistent Shopping Bag & Wishlist
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_vera_bag_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('atelier_vera_wishlist_v2');
      return saved ? JSON.parse(saved) : ['av-w-01', 'av-m-01'];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('atelier_vera_bag_v2', JSON.stringify(cart));
    } catch {
      // Ignore storage quota limits
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('atelier_vera_wishlist_v2', JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota limits
    }
  }, [wishlist]);

  // Product Detail Modal & Fullscreen Zoom Lightbox
  const [pdpProduct, setPdpProduct] = useState(null);
  const [pdpVariantIdx, setPdpVariantIdx] = useState(0);
  const [pdpSize, setPdpSize] = useState('M');
  const [pdpQty, setPdpQty] = useState(1);
  const [lightboxData, setLightboxData] = useState(null);

  // Smart Size & Fit Predictor + Size Chart
  const [predictorHeight, setPredictorHeight] = useState('5\'8" (173 cm)');
  const [predictorFit, setPredictorFit] = useState('Tailored');
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [sizeChartGender, setSizeChartGender] = useState('Womenswear');
  const [sizeChartUnit, setSizeChartUnit] = useState('in');

  // Slide-Over Drawers & Checkout
  const [bagOpen, setBagOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [adminDrawerOpen, setAdminDrawerOpen] = useState(false);

  // Promo Code State (ATELIER20 -> 20% off)
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoStatus, setPromoStatus] = useState('');

  // Interactive Lookbook State
  const [activeLookIdx, setActiveLookIdx] = useState(0);
  const [activeHotspotIdx, setActiveHotspotIdx] = useState(0);

  // Concierge Inquiry Form
  const [conciergeForm, setConciergeForm] = useState({
    name: '',
    email: '',
    salon: 'Paris — Avenue Montaigne Salon',
    message: '',
  });
  const [conciergeSent, setConciergeSent] = useState(false);

  // Editorial Notification Toast
  const [toast, setToast] = useState('');
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Hero Runway Featured Roster (Womenswear & Menswear)
  const heroRoster = useMemo(
    () => [
      PRODUCTS.find((p) => p.id === 'av-w-01'),
      PRODUCTS.find((p) => p.id === 'av-m-01'),
      PRODUCTS.find((p) => p.id === 'av-w-16'),
      PRODUCTS.find((p) => p.id === 'av-m-16'),
    ],
    []
  );

  const activeHeroProduct = heroRoster[heroProductIdx] || PRODUCTS[0];
  const activeHeroVariant =
    activeHeroProduct.variants[heroVariantIdx] || activeHeroProduct.variants[0];

  // Add Item to Bag
  const addToBag = (product, variant, size = 'M', qty = 1, openBag = true) => {
    const chosenVariant = variant || product.variants[0];
    const key = `${product.id}__${chosenVariant.name}__${size}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          sku: `${product.sku}-${chosenVariant.skuSuffix}`,
          title: product.title,
          gender: product.gender,
          category: product.category,
          price: product.price,
          variant: chosenVariant,
          size,
          quantity: qty,
        },
      ];
    });
    if (openBag) setBagOpen(true);
    setToast(
      `Added ${product.title} (${chosenVariant.name}, Size ${size}) to bag`
    );
  };

  // Add Complete 3-Piece Lookbook Outfit to Bag
  const addCompleteOutfitToBag = (look) => {
    look.hotspots.forEach((spot) => {
      const prod = PRODUCTS.find((p) => p.id === spot.productId);
      if (!prod) return;
      const variant =
        prod.variants.find((v) => v.name === spot.swatchName) ||
        prod.variants[0];
      const defaultSize = prod.sizes.includes('M') ? 'M' : prod.sizes[0];
      addToBag(prod, variant, defaultSize, 1, false);
    });
    setBagOpen(true);
    setToast(`Added complete 3-piece "${look.title}" outfit to your bag`);
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        setToast('Removed from saved wishlist');
        return prev.filter((id) => id !== productId);
      }
      setToast('Saved to your Atelier Véra wishlist');
      return [...prev, productId];
    });
  };

  const openProductModal = (product, variantIdx = 0) => {
    setPdpProduct(product);
    setPdpVariantIdx(variantIdx);
    setPdpSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setPdpQty(1);
  };

  const navigate = (navId, resetFilters = true) => {
    setActiveNav(navId);
    if (resetFilters) {
      setCategoryFilter('All');
      setModelFilter('All');
    }
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Bag Calculations & $250 Free Express Shipping Bar
  const bagCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.quantity, 0),
    [cart]
  );

  const rawSubtotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cart]
  );

  const discountAmount = useMemo(() => {
    if (!appliedPromo) return 0;
    return Math.round(rawSubtotal * appliedPromo.rate * 100) / 100;
  }, [rawSubtotal, appliedPromo]);

  const netSubtotal = Math.max(0, rawSubtotal - discountAmount);
  const freeShippingGoal = 250;
  const remainingForFreeShipping = Math.max(0, freeShippingGoal - netSubtotal);
  const shippingProgress = Math.min(100, (netSubtotal / freeShippingGoal) * 100);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoCodeInput.trim().toUpperCase();
    if (!code) {
      setPromoStatus('Enter a privilege code.');
      return;
    }
    if (code === 'ATELIER20') {
      setAppliedPromo({ code: 'ATELIER20', rate: 0.2 });
      setPromoStatus('ATELIER20 applied — 20% Maison privilege deducted.');
      setToast('20% Atelier privilege (ATELIER20) applied');
    } else {
      setPromoStatus('Invalid code. Use ATELIER20 for 20% off your order.');
    }
  };

  // Catalog Filtering Logic
  const activeGenderScope =
    activeNav === 'womenswear'
      ? 'Womenswear'
      : activeNav === 'menswear'
      ? 'Menswear'
      : 'All';

  const availableCategoryTabs = useMemo(() => {
    if (activeGenderScope === 'Womenswear') return ['All', ...WOMENS_CATEGORIES];
    if (activeGenderScope === 'Menswear') return ['All', ...MENS_CATEGORIES];
    return [
      'All',
      ...Array.from(new Set([...WOMENS_CATEGORIES, ...MENS_CATEGORIES])),
    ];
  }, [activeGenderScope]);

  const visibleCastingModels = useMemo(() => {
    if (activeGenderScope === 'All') return EDITORIAL_MODELS;
    return EDITORIAL_MODELS.filter((m) => m.gender === activeGenderScope);
  }, [activeGenderScope]);

  const filteredProducts = useMemo(() => {
    let items = [...PRODUCTS];
    if (activeGenderScope !== 'All') {
      items = items.filter((p) => p.gender === activeGenderScope);
    }
    if (categoryFilter !== 'All') {
      items = items.filter((p) => p.category === categoryFilter);
    }
    if (modelFilter !== 'All') {
      items = items.filter((p) => p.modelId === modelFilter);
    }
    if (colorFilter !== 'All') {
      items = items.filter((p) =>
        p.variants.some((v) => v.name === colorFilter)
      );
    }
    if (sizeFilter !== 'All') {
      items = items.filter((p) => p.sizes.includes(sizeFilter));
    }
    if (sortOrder === 'price-asc') {
      items.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      items.sort((a, b) => b.price - a.price);
    }
    return items;
  }, [
    activeGenderScope,
    categoryFilter,
    modelFilter,
    colorFilter,
    sizeFilter,
    sortOrder,
  ]);

  const predictedSize = useMemo(() => {
    const isTall =
      predictorHeight.includes('5\'10"') ||
      predictorHeight.includes('6\'0"') ||
      predictorHeight.includes('6\'2"');
    if (predictorFit === 'Relaxed') {
      return isTall ? 'L' : 'M';
    }
    return isTall ? 'M' : 'S';
  }, [predictorHeight, predictorFit]);

  // ==========================================================================
  // LUXURY EDITORIAL PRODUCT CARD (100% REAL PHOTOGRAPHY + HOVER ANGLE + SWATCHES)
  // ==========================================================================
  const renderProductCard = (product) => {
    const vIdx = cardVariantMap[product.id] ?? 0;
    const currentVariant = product.variants[vIdx] || product.variants[0];
    const saved = wishlist.includes(product.id);
    const model =
      EDITORIAL_MODELS.find((m) => m.id === product.modelId) ||
      EDITORIAL_MODELS[0];

    return (
      <article
        key={product.id}
        className="group bg-[#FAF7F2] border border-[#C8BBAE]/70 hover:border-[#5E1926] rounded-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_18px_38px_-18px_rgba(30,24,21,0.22)]"
      >
        {/* High-Fashion Editorial Model Photo with Secondary Angle Crossfade on Hover */}
        <div className="relative aspect-[3/4] bg-[#F1EBE1] overflow-hidden">
          <button
            type="button"
            onClick={() => openProductModal(product, vIdx)}
            className="block w-full h-full focus:outline-none relative"
            aria-label={`Inspect ${product.title} in multi-angle 360° gallery`}
          >
            <EditorialImage
              src={currentVariant.heroImg}
              alt={`${product.title} — ${currentVariant.name}`}
              gender={product.gender}
              className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-[1.03]"
            />
            <EditorialImage
              src={currentVariant.hoverImg}
              alt={`${product.title} alternate editorial angle`}
              gender={product.gender}
              className="w-full h-full object-cover object-top absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            />
          </button>

          {/* Editorial Badge */}
          {product.badge && (
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 text-[9px] tracking-[0.18em] uppercase font-semibold rounded-xs ${
                product.badge === 'RUNWAY'
                  ? 'bg-[#5E1926] text-[#FAF7F2]'
                  : product.badge === 'ATELIER EXCLUSIVE'
                  ? 'bg-[#1E1815] text-[#B89758] border border-[#B89758]/50'
                  : 'bg-[#FAF7F2]/95 text-[#1E1815] border border-[#C8BBAE]'
              }`}
            >
              {product.badge}
            </span>
          )}

          {/* Wishlist Heart */}
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#FAF7F2]/92 border border-[#C8BBAE] flex items-center justify-center text-[#1E1815] hover:border-[#5E1926] hover:text-[#5E1926] transition-colors"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                saved ? 'fill-[#5E1926] text-[#5E1926]' : ''
              }`}
            />
          </button>

          {/* Hover Quick Actions */}
          <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-95 sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
            <button
              type="button"
              onClick={() => openProductModal(product, vIdx)}
              className="flex-1 py-2.5 px-3 bg-[#1E1815]/95 hover:bg-[#5E1926] text-[#FAF7F2] text-[10px] tracking-[0.16em] uppercase font-medium rounded-xs transition-colors flex items-center justify-center gap-1.5 shadow-sm"
            >
              <RotateCw className="w-3.5 h-3.5 text-[#B89758]" />
              360° &amp; 3× Zoom
            </button>

            <button
              type="button"
              onClick={() =>
                addToBag(
                  product,
                  currentVariant,
                  product.sizes.includes('M') ? 'M' : product.sizes[0],
                  1,
                  true
                )
              }
              className="py-2.5 px-3 bg-[#FAF7F2]/95 hover:bg-[#5E1926] text-[#1E1815] hover:text-[#FAF7F2] border border-[#C8BBAE] text-[10px] tracking-[0.14em] uppercase font-medium rounded-xs transition-colors"
            >
              + Bag
            </button>
          </div>
        </div>

        {/* Product Details & Interactive Colorway Swatches */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.16em] uppercase text-[#8C7D70]">
              <span>
                {product.gender === 'Womenswear' ? 'Women' : 'Men'} •{' '}
                {product.category}
              </span>
              <span className="text-xs font-semibold text-[#1E1815]">
                ${product.price}
              </span>
            </div>

            <button
              type="button"
              onClick={() => openProductModal(product, vIdx)}
              className="text-left block w-full mt-1"
            >
              <h3 className="font-editorial text-xl leading-snug text-[#1E1815] group-hover:text-[#5E1926] transition-colors">
                {product.title}
              </h3>
            </button>

            <p className="mt-1 text-[11px] text-[#8C7D70]">
              Model: <span className="text-[#1E1815]">{model.name}</span> (
              {model.height.split(' ')[0]} • Size {model.wearingSize})
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-[#C8BBAE]/50 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {product.variants.map((vr, idx) => {
                const active = idx === vIdx;
                return (
                  <button
                    key={vr.name}
                    type="button"
                    onClick={() =>
                      setCardVariantMap((prev) => ({
                        ...prev,
                        [product.id]: idx,
                      }))
                    }
                    title={vr.name}
                    aria-label={`Switch colorway to ${vr.name}`}
                    className={`w-5 h-5 rounded-full border transition-transform ${
                      active
                        ? 'ring-1 ring-offset-2 ring-[#5E1926] border-[#1E1815] scale-105'
                        : 'border-[#8C7D70]/60 hover:scale-105'
                    }`}
                    style={{ backgroundColor: vr.hex }}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-[#8C7D70] truncate">
              {currentVariant.name}
            </span>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1815] selection:bg-[#5E1926] selection:text-[#FAF7F2]">
      {/* Editorial Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#1E1815] text-[#FAF7F2] border border-[#B89758]/60 px-4 py-3 rounded-xs shadow-2xl flex items-center gap-3 animate-fade-up"
        >
          <span className="w-2 h-2 rounded-full bg-[#B89758] shrink-0" />
          <p className="text-xs tracking-wide leading-relaxed">{toast}</p>
          <button
            type="button"
            onClick={() => setToast('')}
            aria-label="Close notification"
            className="text-[#C8BBAE] hover:text-[#FAF7F2] ml-auto"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. TOP PRIVILEGE & SHOPIFY ARCHITECTURE BAR */}
      <div className="bg-[#1E1815] text-[#FAF7F2] px-4 py-2 text-[10px] sm:text-[11px] tracking-[0.16em] uppercase border-b border-[#B89758]/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-1.5 text-center">
          <p className="text-[#FAF7F2]/90">
            COMPLIMENTARY WHITE-GLOVE EXPRESS SHIPPING OVER $250 • PRIVILEGE CODE:{' '}
            <span className="text-[#B89758] font-semibold">ATELIER20</span> (20%
            OFF)
          </p>
          <button
            type="button"
            onClick={() => setAdminDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 text-[#B89758] hover:text-[#FAF7F2] underline underline-offset-4 font-medium shrink-0 transition-colors"
          >
            <Layers className="w-3 h-3" />
            Shopify Admin &amp; SEO Preview
          </button>
        </div>
      </div>

      {/* 2. STICKY LUXURY HEADER & DUAL-GENDER NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#C8BBAE]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-20 sm:h-22 grid grid-cols-3 items-center">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden p-2 -ml-2 text-[#1E1815] hover:text-[#5E1926]"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => navigate('home')}
                className={`hidden lg:inline-flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase transition-colors ${
                  activeNav === 'home'
                    ? 'text-[#5E1926] font-semibold'
                    : 'text-[#8C7D70] hover:text-[#1E1815]'
                }`}
              >
                Flagship Salon
              </button>
            </div>

            <div className="flex flex-col items-center justify-center text-center">
              <button
                type="button"
                onClick={() => navigate('home')}
                className="group focus:outline-none"
              >
                <span className="block font-editorial text-2xl sm:text-3xl lg:text-[36px] tracking-[0.24em] font-semibold text-[#1E1815] group-hover:text-[#5E1926] transition-colors leading-none">
                  ATELIER VÉRA
                </span>
                <span className="block mt-1.5 text-[9px] sm:text-[10px] tracking-[0.32em] uppercase text-[#8C7D70]">
                  PARIS • MILAN • NEW YORK
                </span>
              </button>
            </div>

            <div className="flex items-center justify-end gap-2 sm:gap-4">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search Atelier Véra"
                className="p-2 text-[#1E1815] hover:text-[#5E1926] transition-colors"
              >
                <Search className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              </button>

              <button
                type="button"
                onClick={() => setWishlistOpen(true)}
                aria-label="Open saved wishlist"
                className="relative p-2 text-[#1E1815] hover:text-[#5E1926] transition-colors"
              >
                <Heart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                {wishlist.length > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#F1EBE1] border border-[#C8BBAE] text-[#1E1815] text-[9px] font-semibold flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setBagOpen(true)}
                aria-label="Open shopping bag"
                className="relative p-2 text-[#1E1815] hover:text-[#5E1926] transition-colors flex items-center gap-1"
              >
                <ShoppingBag className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#5E1926] text-[#FAF7F2] text-[10px] font-medium flex items-center justify-center">
                  {bagCount}
                </span>
              </button>
            </div>
          </div>

          {/* Desktop Editorial Navigation Bar */}
          <nav
            aria-label="Maison Collections"
            className="hidden lg:flex items-center justify-center gap-7 py-2.5 border-t border-[#C8BBAE]/50 text-[11px] tracking-[0.17em] uppercase"
          >
            {[
              { id: 'all', label: 'All (40)' },
              { id: 'womenswear', label: 'Womenswear (20)' },
              { id: 'menswear', label: 'Menswear (20)' },
              { id: 'lookbook', label: 'Runway Lookbook' },
              { id: 'brand', label: 'Brand Story' },
              { id: 'shipping', label: 'Shipping & Returns' },
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-0.5 border-b transition-colors ${
                    active
                      ? 'text-[#5E1926] border-[#5E1926] font-semibold'
                      : 'text-[#1E1815] border-transparent hover:text-[#5E1926]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* MOBILE NAVIGATION DRAWER */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#1E1815]/50 backdrop-blur-xs"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <div className="relative w-full max-w-xs bg-[#FAF7F2] h-full shadow-2xl border-r border-[#C8BBAE] p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#C8BBAE]/60">
                <div>
                  <p className="font-editorial text-xl tracking-[0.2em] font-semibold">
                    ATELIER VÉRA
                  </p>
                  <p className="text-[9px] tracking-[0.26em] uppercase text-[#8C7D70]">
                    PARIS • MILAN • NEW YORK
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close navigation"
                  className="p-2 text-[#1E1815]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 space-y-1">
                {[
                  { id: 'home', label: 'Flagship Salon Home' },
                  { id: 'all', label: 'All (40)' },
                  { id: 'womenswear', label: 'Womenswear (20)' },
                  { id: 'menswear', label: 'Menswear (20)' },
                  { id: 'lookbook', label: 'Runway Lookbook' },
                  { id: 'brand', label: 'Brand Story' },
                  { id: 'shipping', label: 'Shipping & Returns' },
                ].map((link) => (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => navigate(link.id)}
                    className={`w-full flex items-center justify-between py-3 px-2 text-left text-xs tracking-[0.16em] uppercase border-b border-[#C8BBAE]/35 ${
                      activeNav === link.id
                        ? 'text-[#5E1926] font-semibold'
                        : 'text-[#1E1815]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#8C7D70]" />
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-[#C8BBAE]/60 mt-6">
              <button
                type="button"
                onClick={() => {
                  setMobileDrawerOpen(false);
                  setAdminDrawerOpen(true);
                }}
                className="w-full py-2.5 px-3 bg-[#1E1815] text-[#FAF7F2] text-[10px] tracking-[0.18em] uppercase font-medium rounded-xs flex items-center justify-center gap-2"
              >
                <Layers className="w-3.5 h-3.5 text-[#B89758]" />
                Shopify Admin &amp; SEO Preview
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MAIN CONTENT VIEWS                                                   */}
      {/* ==================================================================== */}
      <main className="flex-1">
        {/* VIEW 1: FLAGSHIP HERO SALON & REAL MULTI-ANGLE STUDIO SHOWCASE */}
        {activeNav === 'home' && (
          <div>
            <section className="py-10 sm:py-14 lg:py-16 bg-[#FAF7F2] border-b border-[#C8BBAE]/60">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left Editorial Story & Runway Outfit Switcher */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#F1EBE1] border border-[#C8BBAE] rounded-full">
                      <Sparkles className="w-3.5 h-3.5 text-[#5E1926]" />
                      <span className="text-[10px] tracking-[0.2em] uppercase text-[#5E1926] font-semibold">
                        Autumn / Winter Runway Flagship
                      </span>
                    </div>

                    <h1 className="font-editorial text-4xl sm:text-5xl lg:text-[56px] leading-[1.06] text-[#1E1815] font-normal">
                      Architectural Silk &amp;{' '}
                      <span className="italic text-[#5E1926]">
                        Sartorial Couture
                      </span>
                    </h1>

                    <p className="text-sm text-[#8C7D70] leading-relaxed">
                      Explore forty runway silhouettes crafted in Como mulberry
                      silk, Biella Super 150s wool, and Okayama selvedge denim.
                      Drag across our editorial photography to inspect every
                      angle, or hover for our 3× optical textile loupe.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="button"
                        onClick={() => navigate('womenswear')}
                        className="flex-1 py-3.5 px-5 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-xs tracking-[0.18em] uppercase font-medium rounded-xs transition-colors flex items-center justify-center gap-2"
                      >
                        Womenswear (20)
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => navigate('menswear')}
                        className="flex-1 py-3.5 px-5 bg-[#1E1815] hover:bg-[#5E1926] text-[#FAF7F2] text-xs tracking-[0.18em] uppercase font-medium rounded-xs transition-colors flex items-center justify-center gap-2"
                      >
                        Menswear (20)
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Interactive Hero Look & Color Variant Switcher */}
                    <div className="p-5 bg-[#F1EBE1]/85 border border-[#C8BBAE] rounded-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#5E1926] font-semibold">
                          Featured Runway Silhouettes
                        </p>
                        <span className="text-xs font-semibold text-[#1E1815]">
                          ${activeHeroProduct.price}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        {heroRoster.map((item, idx) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => {
                              setHeroProductIdx(idx);
                              setHeroVariantIdx(0);
                            }}
                            className={`p-2 text-left rounded-xs border transition-all flex items-center gap-2.5 ${
                              heroProductIdx === idx
                                ? 'bg-[#FAF7F2] border-[#5E1926] shadow-xs'
                                : 'bg-[#FAF7F2]/55 border-[#C8BBAE]/70 hover:border-[#8C7D70]'
                            }`}
                          >
                            <div className="w-10 h-12 rounded-xs overflow-hidden shrink-0 bg-[#F1EBE1]">
                              <EditorialImage
                                src={item.variants[0].heroImg}
                                alt={item.title}
                                gender={item.gender}
                                className="w-full h-full object-cover object-top"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[9px] tracking-[0.14em] uppercase text-[#8C7D70]">
                                {item.gender}
                              </p>
                              <p className="font-editorial text-sm text-[#1E1815] truncate">
                                {item.title}
                              </p>
                            </div>
                          </button>
                        ))}
                      </div>

                      {/* Real Photo Color Swatch Switcher */}
                      <div className="pt-3 border-t border-[#C8BBAE]/60 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          {activeHeroProduct.variants.map((vr, idx) => (
                            <button
                              key={vr.name}
                              type="button"
                              onClick={() => setHeroVariantIdx(idx)}
                              title={vr.name}
                              aria-label={`Select colorway ${vr.name}`}
                              className={`w-6 h-6 rounded-full border transition-transform ${
                                heroVariantIdx === idx
                                  ? 'ring-2 ring-offset-2 ring-[#5E1926] border-[#1E1815]'
                                  : 'border-[#8C7D70]/60'
                              }`}
                              style={{ backgroundColor: vr.hex }}
                            />
                          ))}
                          <span className="text-[11px] text-[#8C7D70] ml-1">
                            {activeHeroVariant.name}
                          </span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              openProductModal(
                                activeHeroProduct,
                                heroVariantIdx
                              )
                            }
                            className="px-3 py-2 bg-[#FAF7F2] border border-[#C8BBAE] hover:border-[#5E1926] text-[10px] tracking-[0.14em] uppercase rounded-xs"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              addToBag(
                                activeHeroProduct,
                                activeHeroVariant,
                                activeHeroProduct.sizes.includes('M')
                                  ? 'M'
                                  : 'S',
                                1,
                                true
                              )
                            }
                            className="px-3.5 py-2 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-[10px] tracking-[0.14em] uppercase font-medium rounded-xs"
                          >
                            + Add to Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Real High-Fashion Editorial Studio Viewer */}
                  <div className="lg:col-span-7">
                    <EditorialStudioViewer
                      product={activeHeroProduct}
                      variant={activeHeroVariant}
                      onOpenLightbox={(payload) => setLightboxData(payload)}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* SHOP BY MODEL LOOK — 6 EDITORIAL RUNWAY MODELS */}
            <section className="py-14 sm:py-18 bg-[#F1EBE1]/75 border-b border-[#C8BBAE]/60">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#5E1926] font-semibold">
                      Paris • Milan • New York Casting
                    </p>
                    <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E1815] mt-1">
                      Shop by <span className="italic">Model Look</span>
                    </h2>
                  </div>
                  <p className="text-xs text-[#8C7D70] max-w-md">
                    Explore pieces curated and photographed on our six resident
                    runway models with exact height and garment fit notes.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                  {EDITORIAL_MODELS.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setActiveNav('all');
                        setCategoryFilter('All');
                        setModelFilter(m.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="group bg-[#FAF7F2] border border-[#C8BBAE] hover:border-[#5E1926] rounded-sm overflow-hidden text-left transition-all"
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-[#F1EBE1]">
                        <EditorialImage
                          src={m.portrait}
                          alt={m.name}
                          gender={m.gender}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3">
                        <p className="text-[9px] tracking-[0.16em] uppercase text-[#5E1926] font-semibold">
                          {m.gender === 'Womenswear' ? 'Women' : 'Men'} • Size{' '}
                          {m.wearingSize}
                        </p>
                        <h3 className="font-editorial text-lg text-[#1E1815] leading-tight mt-0.5">
                          {m.name}
                        </h3>
                        <p className="text-[10px] text-[#8C7D70] mt-0.5">
                          {m.height}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* CURATED RUNWAY HIGHLIGHTS */}
            <section className="py-16 sm:py-20 bg-[#FAF7F2] border-b border-[#C8BBAE]/60">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#5E1926] font-semibold">
                      Curated Flagship Selection
                    </p>
                    <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl text-[#1E1815] mt-1">
                      Runway <span className="italic">Icons &amp; Tailoring</span>
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('all')}
                    className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#1E1815] hover:text-[#5E1926] font-medium"
                  >
                    Shop All 40 Pieces
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    PRODUCTS[0],
                    PRODUCTS[5],
                    PRODUCTS[15],
                    PRODUCTS[18],
                    PRODUCTS[20],
                    PRODUCTS[25],
                    PRODUCTS[35],
                    PRODUCTS[38],
                  ].map((item) => renderProductCard(item))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW 2: FULL 40-PIECE DUAL-GENDER CATALOG */}
        {(activeNav === 'all' ||
          activeNav === 'womenswear' ||
          activeNav === 'menswear') && (
          <section className="py-10 sm:py-14 bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto pb-8 border-b border-[#C8BBAE]/60">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#5E1926] font-semibold">
                  Atelier Véra • Paris • Milan • New York
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl text-[#1E1815] mt-1.5">
                  {activeNav === 'womenswear' ? (
                    <>
                      Womenswear <span className="italic">Collection</span>
                    </>
                  ) : activeNav === 'menswear' ? (
                    <>
                      Menswear <span className="italic">Collection</span>
                    </>
                  ) : (
                    <>
                      Complete Maison <span className="italic">Collections</span>
                    </>
                  )}
                </h1>
                <p className="mt-2.5 text-xs sm:text-sm text-[#8C7D70]">
                  Switch color swatches directly on any card to update live
                  model photography, or open{' '}
                  <strong className="text-[#1E1815]">360° &amp; 3× Zoom</strong>{' '}
                  for full multi-angle inspection.
                </p>

                {/* Gender Toggle Tabs */}
                <div className="mt-5 inline-flex p-1 bg-[#F1EBE1] border border-[#C8BBAE] rounded-sm">
                  {[
                    { id: 'all', label: 'All (40)' },
                    { id: 'womenswear', label: 'Womenswear (20)' },
                    { id: 'menswear', label: 'Menswear (20)' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => navigate(tab.id)}
                      className={`px-4 py-2 text-[11px] tracking-[0.16em] uppercase rounded-xs transition-colors ${
                        activeNav === tab.id
                          ? 'bg-[#5E1926] text-[#FAF7F2] font-medium'
                          : 'text-[#1E1815] hover:text-[#5E1926]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter Pills */}
              <div className="py-4 border-b border-[#C8BBAE]/50 flex items-center gap-2 overflow-x-auto">
                {availableCategoryTabs.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase rounded-xs whitespace-nowrap transition-colors ${
                      categoryFilter === cat
                        ? 'bg-[#1E1815] text-[#FAF7F2] font-medium'
                        : 'bg-[#F1EBE1] text-[#1E1815] hover:border-[#5E1926] border border-transparent'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* "Shop by Model Look" Filter Strip */}
              <div className="py-3.5 border-b border-[#C8BBAE]/50 flex items-center gap-2.5 overflow-x-auto">
                <span className="text-[10px] tracking-[0.16em] uppercase text-[#8C7D70] flex items-center gap-1.5 shrink-0">
                  <Users className="w-3.5 h-3.5 text-[#5E1926]" />
                  Shop by Model Look:
                </span>
                <button
                  type="button"
                  onClick={() => setModelFilter('All')}
                  className={`px-3 py-1.5 text-[10px] tracking-wider uppercase rounded-full border shrink-0 ${
                    modelFilter === 'All'
                      ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926]'
                      : 'bg-[#FAF7F2] text-[#1E1815] border-[#C8BBAE]'
                  }`}
                >
                  All Models
                </button>
                {visibleCastingModels.map((m) => {
                  const active = modelFilter === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModelFilter(m.id)}
                      className={`inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border text-[10px] shrink-0 transition-colors ${
                        active
                          ? 'bg-[#1E1815] text-[#FAF7F2] border-[#1E1815]'
                          : 'bg-[#FAF7F2] text-[#1E1815] border-[#C8BBAE] hover:border-[#5E1926]'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full overflow-hidden shrink-0">
                        <EditorialImage
                          src={m.portrait}
                          alt={m.name}
                          gender={m.gender}
                          className="w-full h-full object-cover object-top"
                        />
                      </span>
                      <span>
                        {m.name} ({m.height.split(' ')[0]})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Color Swatch, Size (XS-XXL) & Price Sort Bar */}
              <div className="py-4 border-b border-[#C8BBAE]/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] tracking-[0.16em] uppercase text-[#8C7D70] flex items-center gap-1 mr-1">
                      <SlidersHorizontal className="w-3 h-3" />
                      Color:
                    </span>
                    <button
                      type="button"
                      onClick={() => setColorFilter('All')}
                      className={`px-2.5 py-1 rounded-full text-[10px] border ${
                        colorFilter === 'All'
                          ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926]'
                          : 'bg-[#FAF7F2] text-[#1E1815] border-[#C8BBAE]'
                      }`}
                    >
                      All
                    </button>
                    {Object.entries(SWATCH_COLORS).map(([name, hex]) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setColorFilter(name)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] border transition-colors ${
                          colorFilter === name
                            ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926]'
                            : 'bg-[#FAF7F2] text-[#1E1815] border-[#C8BBAE]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full border border-[#8C7D70]/50"
                          style={{ backgroundColor: hex }}
                        />
                        {name}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] tracking-[0.16em] uppercase text-[#8C7D70]">
                      Size:
                    </span>
                    {['All', ...ALL_SIZES].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSizeFilter(sz)}
                        className={`px-2.5 py-1 text-[10px] rounded-xs border ${
                          sizeFilter === sz
                            ? 'bg-[#1E1815] text-[#FAF7F2] border-[#1E1815]'
                            : 'bg-[#FAF7F2] text-[#1E1815] border-[#C8BBAE]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between lg:justify-end gap-4">
                  <span className="text-xs text-[#8C7D70]">
                    <strong className="text-[#1E1815]">
                      {filteredProducts.length}
                    </strong>{' '}
                    pieces
                  </span>
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    aria-label="Sort collection"
                    className="px-3 py-1.5 bg-[#F1EBE1] border border-[#C8BBAE] rounded-xs text-xs text-[#1E1815]"
                  >
                    <option value="featured">Sort: Runway Order</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="py-16 text-center bg-[#F1EBE1]/60 border border-[#C8BBAE] rounded-sm mt-8 px-4">
                  <p className="font-editorial text-2xl text-[#1E1815]">
                    No silhouettes match your current filter selection.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategoryFilter('All');
                      setModelFilter('All');
                      setColorFilter('All');
                      setSizeFilter('All');
                    }}
                    className="mt-4 px-5 py-2.5 bg-[#5E1926] text-[#FAF7F2] text-xs tracking-[0.16em] uppercase rounded-xs"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((p) => renderProductCard(p))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* VIEW 3: INTERACTIVE LOOKBOOK ("SHOP THE COMPLETE OUTFIT" + HOTSPOTS) */}
        {activeNav === 'lookbook' && (
          <section className="py-12 sm:py-16 bg-[#FAF7F2]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#5E1926] font-semibold">
                  Editorial Campaign • Click Hotspot Pins (+)
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl text-[#1E1815] mt-1.5">
                  Runway <span className="italic">Lookbook</span>
                </h1>
                <p className="mt-2.5 text-xs sm:text-sm text-[#8C7D70]">
                  Tap any interactive hotspot pin on the editorial campaign
                  portrait to inspect individual garments, or add the complete
                  3-piece outfit to your bag in one click.
                </p>
              </div>

              {/* Look Switcher Tabs */}
              <div className="flex flex-wrap justify-center gap-2.5 mb-10">
                {LOOKBOOK_EDITORIALS.map((lk, idx) => (
                  <button
                    key={lk.id}
                    type="button"
                    onClick={() => {
                      setActiveLookIdx(idx);
                      setActiveHotspotIdx(0);
                    }}
                    className={`px-4 py-2.5 text-xs tracking-[0.15em] uppercase rounded-xs border transition-colors ${
                      activeLookIdx === idx
                        ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926]'
                        : 'bg-[#F1EBE1] text-[#1E1815] border-[#C8BBAE] hover:border-[#5E1926]'
                    }`}
                  >
                    {lk.number}
                  </button>
                ))}
              </div>

              {(() => {
                const look =
                  LOOKBOOK_EDITORIALS[activeLookIdx] || LOOKBOOK_EDITORIALS[0];
                const resolvedHotspots = look.hotspots.map((spot) => {
                  const prod =
                    PRODUCTS.find((p) => p.id === spot.productId) ||
                    PRODUCTS[0];
                  const variant =
                    prod.variants.find((v) => v.name === spot.swatchName) ||
                    prod.variants[0];
                  return { ...spot, prod, variant };
                });
                const totalOutfitPrice = resolvedHotspots.reduce(
                  (sum, h) => sum + h.prod.price,
                  0
                );
                const lookModel =
                  EDITORIAL_MODELS.find((m) => m.id === look.modelId) ||
                  EDITORIAL_MODELS[0];

                return (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-[#F1EBE1]/75 border border-[#C8BBAE] p-5 sm:p-8 rounded-sm">
                    {/* Full-Bleed Editorial Photo with Interactive Hotspot Pins (+) */}
                    <div className="lg:col-span-6 relative aspect-[3/4] rounded-sm overflow-hidden border border-[#C8BBAE] bg-[#FAF7F2]">
                      <EditorialImage
                        src={look.heroPhoto}
                        alt={look.title}
                        gender={look.gender}
                        className="w-full h-full object-cover object-top"
                      />

                      {resolvedHotspots.map((spot, idx) => {
                        const isSelected = activeHotspotIdx === idx;
                        return (
                          <button
                            key={spot.productId}
                            type="button"
                            onClick={() => setActiveHotspotIdx(idx)}
                            style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                            aria-label={`Inspect ${spot.label}`}
                            className={`-translate-x-1/2 -translate-y-1/2 absolute z-10 w-9 h-9 rounded-full flex items-center justify-center border-2 transition-transform animate-hotspot ${
                              isSelected
                                ? 'bg-[#5E1926] text-[#FAF7F2] border-[#FAF7F2] scale-110'
                                : 'bg-[#FAF7F2]/95 text-[#1E1815] border-[#5E1926] hover:scale-110'
                            }`}
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        );
                      })}

                      <div className="absolute bottom-3 inset-x-3 px-3.5 py-2 bg-[#FAF7F2]/92 backdrop-blur-xs border border-[#C8BBAE] rounded-xs text-[10px] flex justify-between items-center">
                        <span>
                          <strong>Model:</strong> {lookModel.name} (
                          {lookModel.height})
                        </span>
                        <span className="text-[#5E1926] uppercase tracking-wider font-semibold">
                          Tap + Pins to Shop
                        </span>
                      </div>
                    </div>

                    {/* Right Outfit Breakdown & One-Click Complete Ensemble Purchase */}
                    <div className="lg:col-span-6 space-y-6">
                      <div>
                        <span className="text-[10px] tracking-[0.22em] uppercase text-[#5E1926] font-semibold">
                          {look.number}
                        </span>
                        <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E1815] mt-1">
                          {look.title}
                        </h2>
                        <p className="font-editorial italic text-xl text-[#8C7D70] mt-0.5">
                          {look.subtitle}
                        </p>
                        <p className="mt-3 text-xs sm:text-sm text-[#1E1815]/85 leading-relaxed">
                          {look.story}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {resolvedHotspots.map((item, idx) => {
                          const highlighted = activeHotspotIdx === idx;
                          return (
                            <div
                              key={item.productId}
                              onClick={() => setActiveHotspotIdx(idx)}
                              className={`p-3.5 rounded-xs border flex items-center gap-4 cursor-pointer transition-all ${
                                highlighted
                                  ? 'bg-[#FAF7F2] border-[#5E1926] shadow-sm'
                                  : 'bg-[#FAF7F2]/80 border-[#C8BBAE] hover:border-[#8C7D70]'
                              }`}
                            >
                              <div className="w-16 h-20 bg-[#F1EBE1] rounded-xs overflow-hidden shrink-0">
                                <EditorialImage
                                  src={item.variant.heroImg}
                                  alt={item.prod.title}
                                  gender={item.prod.gender}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[9px] tracking-[0.16em] uppercase text-[#5E1926] font-semibold">
                                  Pin 0{idx + 1} • {item.prod.category}
                                </p>
                                <h3 className="font-editorial text-lg text-[#1E1815] truncate">
                                  {item.prod.title}
                                </h3>
                                <p className="text-xs text-[#8C7D70]">
                                  {item.variant.name} • ${item.prod.price}
                                </p>
                              </div>
                              <div className="flex flex-col gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openProductModal(
                                      item.prod,
                                      item.prod.variants.findIndex(
                                        (v) => v.name === item.variant.name
                                      )
                                    );
                                  }}
                                  className="px-2.5 py-1.5 border border-[#C8BBAE] hover:border-[#5E1926] text-[9px] tracking-[0.14em] uppercase rounded-xs"
                                >
                                  360° View
                                </button>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    addToBag(
                                      item.prod,
                                      item.variant,
                                      'M',
                                      1,
                                      true
                                    );
                                  }}
                                  className="px-2.5 py-1.5 bg-[#1E1815] hover:bg-[#5E1926] text-[#FAF7F2] text-[9px] tracking-[0.14em] uppercase rounded-xs"
                                >
                                  + Add Piece
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="pt-4 border-t border-[#C8BBAE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <p className="text-[10px] tracking-[0.18em] uppercase text-[#8C7D70]">
                            Complete 3-Piece Runway Outfit
                          </p>
                          <p className="font-editorial text-2xl text-[#1E1815]">
                            ${totalOutfitPrice}{' '}
                            <span className="text-xs font-sans text-[#5E1926]">
                              • Free White-Glove Express
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => addCompleteOutfitToBag(look)}
                          className="px-6 py-3.5 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-xs tracking-[0.18em] uppercase font-medium rounded-xs transition-colors flex items-center justify-center gap-2 shrink-0"
                        >
                          <ShoppingBag className="w-4 h-4" />
                          Shop the Complete Outfit
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          </section>
        )}

        {/* VIEW 4: BRAND STORY */}
        {activeNav === 'brand' && (
          <section className="py-14 sm:py-20 bg-[#FAF7F2]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <p className="text-[10px] tracking-[0.25em] uppercase text-[#5E1926] font-semibold">
                  Paris • Milan • New York
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl text-[#1E1815]">
                  The Savoir-Faire of <span className="italic">Atelier Véra</span>
                </h1>
                <p className="text-sm text-[#8C7D70] leading-relaxed">
                  Founded across Paris, Milan, and New York, Atelier Véra unites
                  French couture drapery, Lombardy full-canvas tailoring, and
                  Japanese selvedge craftsmanship.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    city: 'PARIS SALON',
                    title: 'Como Silk & Lyon Organza Couture',
                    photo:
                      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85',
                    desc: 'Every evening gown and bishop-sleeve blouse is draped on wooden atelier forms in our Avenue Montaigne studio using 22-to-30 momme mulberry silk.',
                  },
                  {
                    city: 'MILAN ATELIER',
                    title: 'Biella Super 150s Full-Canvas Tailoring',
                    photo:
                      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85',
                    desc: 'Our double-breasted suits, trenches, and cashmere overcoats feature breathable horsehair chest canvas and hand-sewn Milanese buttonholes.',
                  },
                  {
                    city: 'NEW YORK FLAGSHIP',
                    title: 'Okayama Selvedge & Tuscan Leather',
                    photo:
                      'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85',
                    desc: 'Shuttle-loom Japanese denim and bench-made Marche footwear bring effortless architectural permanence to modern wardrobes.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.city}
                    className="bg-[#F1EBE1]/80 border border-[#C8BBAE] rounded-sm overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <EditorialImage
                        src={pillar.photo}
                        alt={pillar.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-6 space-y-2.5 flex-1">
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#B89758] font-semibold">
                        {pillar.city}
                      </p>
                      <h2 className="font-editorial text-2xl text-[#1E1815]">
                        {pillar.title}
                      </h2>
                      <p className="text-xs text-[#8C7D70] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* VIEW 5: SHIPPING & RETURNS + PRIVATE CONCIERGE */}
        {activeNav === 'shipping' && (
          <section className="py-14 sm:py-20 bg-[#FAF7F2]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-2xl mx-auto">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#5E1926] font-semibold">
                  White-Glove Client Care
                </p>
                <h1 className="font-editorial text-4xl sm:text-5xl text-[#1E1815] mt-1">
                  Shipping, Returns &amp;{' '}
                  <span className="italic">Private Concierge</span>
                </h1>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-5 bg-[#F1EBE1]/80 border border-[#C8BBAE] p-7 rounded-sm space-y-6">
                  <h2 className="font-editorial text-2xl text-[#1E1815]">
                    Global Delivery &amp; Salon Policies
                  </h2>
                  <div className="space-y-4 text-xs">
                    <div className="flex items-start gap-3">
                      <Truck className="w-4 h-4 text-[#5E1926] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">
                          Complimentary Express Shipping Over $250
                        </p>
                        <p className="text-[#8C7D70]">
                          2–3 business days via insured DHL/FedEx courier in
                          wooden-hanger linen garment bags. Orders under $250
                          ship at a flat $15 rate.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <RefreshCw className="w-4 h-4 text-[#5E1926] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">
                          14-Day Returns &amp; Free Size Exchanges
                        </p>
                        <p className="text-[#8C7D70]">
                          Complimentary size exchanges worldwide; 14-day return
                          window on unworn pieces with original atelier seals.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#5E1926] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">
                          Paris • Milan • New York Flagships
                        </p>
                        <p className="text-[#8C7D70]">
                          24 Avenue Montaigne, Paris • Via Gesù 12, Milan • 118
                          Greene St, New York
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#C8BBAE] p-7 rounded-sm">
                  {conciergeSent ? (
                    <div className="py-10 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-[#5E1926] text-[#FAF7F2] flex items-center justify-center mx-auto">
                        <Check className="w-6 h-6" />
                      </div>
                      <h3 className="font-editorial text-3xl text-[#1E1815]">
                        Private Appointment Confirmed
                      </h3>
                      <p className="text-xs text-[#8C7D70] max-w-md mx-auto">
                        Thank you, {conciergeForm.name}. Our{' '}
                        {conciergeForm.salon} director will respond to{' '}
                        {conciergeForm.email} within 12 hours.
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setConciergeSent(true);
                        setToast(
                          'Private styling request sent to Atelier Véra Concierge'
                        );
                      }}
                      className="space-y-4"
                    >
                      <h3 className="font-editorial text-2xl text-[#1E1815]">
                        Book a Private Salon or Virtual Styling Appointment
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                          type="text"
                          required
                          placeholder="Full Name"
                          value={conciergeForm.name}
                          onChange={(e) =>
                            setConciergeForm({
                              ...conciergeForm,
                              name: e.target.value,
                            })
                          }
                          className="px-3.5 py-3 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                        />
                        <input
                          type="email"
                          required
                          placeholder="Email Address"
                          value={conciergeForm.email}
                          onChange={(e) =>
                            setConciergeForm({
                              ...conciergeForm,
                              email: e.target.value,
                            })
                          }
                          className="px-3.5 py-3 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                        />
                      </div>
                      <select
                        value={conciergeForm.salon}
                        onChange={(e) =>
                          setConciergeForm({
                            ...conciergeForm,
                            salon: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-3 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                      >
                        <option>Paris — Avenue Montaigne Salon</option>
                        <option>Milan — Via Gesù Tailoring Atelier</option>
                        <option>New York — Greene Street Flagship</option>
                        <option>Virtual Styling Consultation</option>
                      </select>
                      <textarea
                        rows={4}
                        required
                        placeholder="Share desired pieces, measurements, or event date..."
                        value={conciergeForm.message}
                        onChange={(e) =>
                          setConciergeForm({
                            ...conciergeForm,
                            message: e.target.value,
                          })
                        }
                        className="w-full px-3.5 py-3 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                      />
                      <button
                        type="submit"
                        className="px-7 py-3.5 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-xs tracking-[0.18em] uppercase font-medium rounded-xs"
                      >
                        Request Private Appointment
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* 3. MAISON FOOTER */}
      <footer className="bg-[#1E1815] text-[#FAF7F2] border-t border-[#B89758]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-editorial text-2xl tracking-[0.24em] font-semibold">
              ATELIER VÉRA
            </p>
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#B89758] mt-1">
              PARIS • MILAN • NEW YORK
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[11px] tracking-[0.16em] uppercase text-[#C8BBAE]">
            <button
              type="button"
              onClick={() => navigate('womenswear')}
              className="hover:text-[#FAF7F2]"
            >
              Womenswear (20)
            </button>
            <button
              type="button"
              onClick={() => navigate('menswear')}
              className="hover:text-[#FAF7F2]"
            >
              Menswear (20)
            </button>
            <button
              type="button"
              onClick={() => navigate('lookbook')}
              className="hover:text-[#FAF7F2]"
            >
              Runway Lookbook
            </button>
            <button
              type="button"
              onClick={() => setSizeChartOpen(true)}
              className="hover:text-[#FAF7F2]"
            >
              Size Chart
            </button>
            <button
              type="button"
              onClick={() => setAdminDrawerOpen(true)}
              className="text-[#B89758] hover:text-[#FAF7F2]"
            >
              Shopify Admin &amp; SEO Preview
            </button>
          </div>

          <p className="text-[11px] text-[#8C7D70]">
            © Atelier Véra Maison • Code:{' '}
            <span className="text-[#FAF7F2]">ATELIER20</span>
          </p>
        </div>
      </footer>

      {/* 4. PRODUCT DETAIL PAGE MODAL (MULTI-ANGLE 360° VIEWER + 3X ZOOM + SIZE PREDICTOR) */}
      {pdpProduct &&
        (() => {
          const activeVariant =
            pdpProduct.variants[pdpVariantIdx] || pdpProduct.variants[0];
          const saved = wishlist.includes(pdpProduct.id);
          const pdpModel =
            EDITORIAL_MODELS.find((m) => m.id === pdpProduct.modelId) ||
            EDITORIAL_MODELS[0];

          return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
              <div
                className="fixed inset-0 bg-[#1E1815]/60 backdrop-blur-xs"
                onClick={() => setPdpProduct(null)}
              />
              <div className="relative z-10 w-full max-w-6xl bg-[#FAF7F2] border border-[#C8BBAE] rounded-sm shadow-2xl overflow-hidden my-auto max-h-[95vh] flex flex-col">
                <div className="px-5 py-3.5 bg-[#F1EBE1] border-b border-[#C8BBAE] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[10px] tracking-[0.18em] uppercase text-[#8C7D70]">
                    <span>{pdpProduct.gender}</span>
                    <ChevronRight className="w-3 h-3" />
                    <span>{pdpProduct.category}</span>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-[#1E1815] font-semibold">
                      {pdpProduct.sku}-{activeVariant.skuSuffix}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPdpProduct(null)}
                    aria-label="Close product view"
                    className="p-1.5 text-[#1E1815] hover:text-[#5E1926]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="overflow-y-auto p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left Real High-Fashion Editorial Studio Viewer */}
                  <div className="lg:col-span-6">
                    <EditorialStudioViewer
                      product={pdpProduct}
                      variant={activeVariant}
                      compact
                      onOpenLightbox={(payload) => setLightboxData(payload)}
                    />
                  </div>

                  {/* Right Product Configuration, Model Stats & Size Predictor */}
                  <div className="lg:col-span-6 space-y-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        {pdpProduct.badge && (
                          <span className="px-2.5 py-0.5 bg-[#5E1926] text-[#FAF7F2] text-[9px] tracking-[0.18em] uppercase rounded-xs">
                            {pdpProduct.badge}
                          </span>
                        )}
                        <span className="text-[10px] tracking-[0.16em] uppercase text-[#B89758] font-semibold">
                          {pdpProduct.fabricOrigin}
                        </span>
                      </div>

                      <h2 className="font-editorial text-3xl sm:text-4xl text-[#1E1815] leading-tight">
                        {pdpProduct.title}
                      </h2>
                      <p className="mt-1.5 text-xl font-semibold text-[#1E1815]">
                        ${pdpProduct.price}
                      </p>
                    </div>

                    {/* Prominent Real Model Stats Badge */}
                    <div className="p-3 bg-[#F1EBE1] border border-[#C8BBAE] rounded-xs flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full overflow-hidden border border-[#B89758] shrink-0">
                        <EditorialImage
                          src={pdpModel.portrait}
                          alt={pdpModel.name}
                          gender={pdpModel.gender}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="text-xs">
                        <p className="font-medium text-[#1E1815]">
                          Model:{' '}
                          <span className="font-editorial text-base font-semibold">
                            {pdpModel.name}
                          </span>{' '}
                          • {pdpModel.height} • Wearing Size{' '}
                          <span className="text-[#5E1926] font-semibold">
                            {pdpModel.wearingSize}
                          </span>
                        </p>
                        <p className="text-[11px] text-[#8C7D70]">
                          {pdpModel.measurements} ({pdpModel.city})
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-[#1E1815]/85 leading-relaxed">
                      {pdpProduct.description}
                    </p>

                    {/* Colorway Swatches That Update Real Photography & SKU */}
                    <div className="pt-2 border-t border-[#C8BBAE]/50">
                      <p className="text-xs uppercase tracking-[0.15em] text-[#8C7D70] mb-2">
                        Colorway:{' '}
                        <strong className="text-[#1E1815]">
                          {activeVariant.name}
                        </strong>{' '}
                        <span className="text-[10px] font-mono">
                          ({pdpProduct.sku}-{activeVariant.skuSuffix})
                        </span>
                      </p>
                      <div className="flex items-center gap-3">
                        {pdpProduct.variants.map((vr, idx) => (
                          <button
                            key={vr.name}
                            type="button"
                            onClick={() => setPdpVariantIdx(idx)}
                            aria-label={`Select color ${vr.name}`}
                            className={`w-8 h-8 rounded-full border flex items-center justify-center transition-transform ${
                              pdpVariantIdx === idx
                                ? 'ring-2 ring-offset-2 ring-[#5E1926] border-[#1E1815]'
                                : 'border-[#8C7D70]/70 hover:scale-105'
                            }`}
                            style={{ backgroundColor: vr.hex }}
                          >
                            {pdpVariantIdx === idx && (
                              <Check
                                className={`w-3.5 h-3.5 ${
                                  vr.name === 'Ivory Silk' ||
                                  vr.name === 'Champagne'
                                    ? 'text-[#1E1815]'
                                    : 'text-[#FAF7F2]'
                                }`}
                              />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Smart Size & Fit Predictor */}
                    <div className="p-4 bg-[#F1EBE1]/80 border border-[#C8BBAE] rounded-xs space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] tracking-[0.18em] uppercase text-[#5E1926] font-semibold flex items-center gap-1.5">
                          <Ruler className="w-3.5 h-3.5" />
                          Smart Size &amp; Fit Predictor
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setSizeChartGender(pdpProduct.gender);
                            setSizeChartOpen(true);
                          }}
                          className="text-[11px] underline underline-offset-4 text-[#1E1815] hover:text-[#5E1926]"
                        >
                          Full Size Chart (in/cm)
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <select
                          value={predictorHeight}
                          onChange={(e) => setPredictorHeight(e.target.value)}
                          aria-label="Select your height"
                          className="px-2.5 py-1.5 bg-[#FAF7F2] border border-[#C8BBAE] rounded-xs text-[11px]"
                        >
                          <option>5&apos;4&quot; (163 cm)</option>
                          <option>5&apos;8&quot; (173 cm)</option>
                          <option>5&apos;10&quot; (178 cm)</option>
                          <option>6&apos;0&quot; (183 cm)</option>
                          <option>6&apos;2&quot; (188 cm)</option>
                        </select>
                        <div className="grid grid-cols-2 border border-[#C8BBAE] rounded-xs overflow-hidden text-[11px]">
                          {['Tailored', 'Relaxed'].map((fit) => (
                            <button
                              key={fit}
                              type="button"
                              onClick={() => setPredictorFit(fit)}
                              className={`${
                                predictorFit === fit
                                  ? 'bg-[#1E1815] text-[#FAF7F2]'
                                  : 'bg-[#FAF7F2] text-[#1E1815]'
                              }`}
                            >
                              {fit}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#8C7D70]">
                          Recommended Atelier Size:{' '}
                          <strong className="text-[#5E1926]">
                            {predictedSize}
                          </strong>
                        </span>
                        {pdpProduct.sizes.includes(predictedSize) && (
                          <button
                            type="button"
                            onClick={() => setPdpSize(predictedSize)}
                            className="text-[10px] tracking-wider uppercase text-[#5E1926] font-semibold underline"
                          >
                            Apply Size {predictedSize}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Size Selector (XS–XXL) */}
                    <div>
                      <p className="text-xs uppercase tracking-[0.15em] text-[#8C7D70] mb-2">
                        Select Size:{' '}
                        <strong className="text-[#1E1815]">{pdpSize}</strong>
                      </p>
                      <div className="grid grid-cols-6 gap-2">
                        {ALL_SIZES.map((sz) => {
                          const available = pdpProduct.sizes.includes(sz);
                          const selected = pdpSize === sz;
                          return (
                            <button
                              key={sz}
                              type="button"
                              disabled={!available}
                              onClick={() => setPdpSize(sz)}
                              className={`py-2.5 text-xs rounded-xs border transition-colors ${
                                !available
                                  ? 'bg-[#F1EBE1]/40 text-[#8C7D70]/50 border-[#C8BBAE]/40 line-through cursor-not-allowed'
                                  : selected
                                  ? 'bg-[#5E1926] text-[#FAF7F2] border-[#5E1926] font-semibold'
                                  : 'bg-[#FAF7F2] text-[#1E1815] border-[#C8BBAE] hover:border-[#5E1926]'
                              }`}
                            >
                              {sz}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quantity & Add to Bag CTA */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-1">
                      <div className="flex items-center justify-between border border-[#C8BBAE] bg-[#F1EBE1]/60 rounded-xs px-3 py-2 sm:w-32">
                        <button
                          type="button"
                          onClick={() => setPdpQty((q) => Math.max(1, q - 1))}
                          aria-label="Decrease quantity"
                          className="p-1"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-semibold">{pdpQty}</span>
                        <button
                          type="button"
                          onClick={() => setPdpQty((q) => q + 1)}
                          aria-label="Increase quantity"
                          className="p-1"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          addToBag(
                            pdpProduct,
                            activeVariant,
                            pdpSize,
                            pdpQty,
                            true
                          );
                          setPdpProduct(null);
                        }}
                        className="flex-1 py-3.5 px-6 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-xs tracking-[0.2em] uppercase font-medium rounded-xs flex items-center justify-center gap-2"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Add to Bag — ${pdpProduct.price * pdpQty}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleWishlist(pdpProduct.id)}
                        aria-label="Save to wishlist"
                        className="py-3.5 px-4 border border-[#C8BBAE] hover:border-[#5E1926] rounded-xs flex items-center justify-center"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            saved ? 'fill-[#5E1926] text-[#5E1926]' : ''
                          }`}
                        />
                      </button>
                    </div>

                    <p className="text-xs text-[#8C7D70] pt-2 border-t border-[#C8BBAE]/50">
                      <strong>Atelier Fit Note:</strong> {pdpProduct.fitNotes}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

      {/* FULLSCREEN HIGH-RES LIGHTBOX (1x TO 3.5x ZOOM) */}
      {lightboxData && (
        <FullscreenZoomLightbox
          data={lightboxData}
          onClose={() => setLightboxData(null)}
        />
      )}

      {/* 5. WOMEN'S & MEN'S MEASUREMENT SIZE CHART MODAL */}
      {sizeChartOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-[#1E1815]/60 backdrop-blur-xs"
            onClick={() => setSizeChartOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl bg-[#FAF7F2] border border-[#C8BBAE] rounded-sm shadow-2xl p-6 sm:p-8">
            <div className="flex items-start justify-between pb-4 border-b border-[#C8BBAE]">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-[#5E1926] font-semibold">
                  Paris • Milan • New York Tailoring Standards
                </p>
                <h3 className="font-editorial text-3xl text-[#1E1815] mt-0.5">
                  Atelier Véra <span className="italic">Size &amp; Fit Chart</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSizeChartOpen(false)}
                aria-label="Close size chart"
                className="p-1.5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex border border-[#C8BBAE] rounded-xs overflow-hidden text-xs">
                {['Womenswear', 'Menswear'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setSizeChartGender(g)}
                    className={`px-3.5 py-1.5 uppercase tracking-wider text-[11px] ${
                      sizeChartGender === g
                        ? 'bg-[#5E1926] text-[#FAF7F2]'
                        : 'bg-[#F1EBE1] text-[#1E1815]'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>

              <div className="inline-flex border border-[#C8BBAE] rounded-xs overflow-hidden text-xs">
                {['in', 'cm'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setSizeChartUnit(u)}
                    className={`px-3 py-1.5 uppercase tracking-wider text-[11px] ${
                      sizeChartUnit === u
                        ? 'bg-[#1E1815] text-[#FAF7F2]'
                        : 'bg-[#F1EBE1] text-[#1E1815]'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 overflow-x-auto border border-[#C8BBAE] rounded-xs">
              {sizeChartGender === 'Womenswear' ? (
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F1EBE1] uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-2.5 px-4">Size</th>
                      <th className="py-2.5 px-4">Bust</th>
                      <th className="py-2.5 px-4">Waist</th>
                      <th className="py-2.5 px-4">Hip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C8BBAE]/50">
                    {[
                      {
                        s: 'XS',
                        b: '31–32"',
                        w: '23–24"',
                        h: '34–35"',
                        bc: '79–81 cm',
                        wc: '58–61 cm',
                        hc: '86–89 cm',
                      },
                      {
                        s: 'S',
                        b: '33–34"',
                        w: '25–26"',
                        h: '36–37"',
                        bc: '84–86 cm',
                        wc: '64–66 cm',
                        hc: '91–94 cm',
                      },
                      {
                        s: 'M',
                        b: '35–36"',
                        w: '27–28"',
                        h: '38–39"',
                        bc: '89–91 cm',
                        wc: '69–71 cm',
                        hc: '97–99 cm',
                      },
                      {
                        s: 'L',
                        b: '37–39"',
                        w: '29–31"',
                        h: '40–42"',
                        bc: '94–99 cm',
                        wc: '74–79 cm',
                        hc: '102–107 cm',
                      },
                      {
                        s: 'XL',
                        b: '40–42"',
                        w: '32–34"',
                        h: '43–45"',
                        bc: '102–107 cm',
                        wc: '81–86 cm',
                        hc: '109–114 cm',
                      },
                      {
                        s: 'XXL',
                        b: '43–45"',
                        w: '35–37"',
                        h: '46–48"',
                        bc: '109–114 cm',
                        wc: '89–94 cm',
                        hc: '117–122 cm',
                      },
                    ].map((r) => (
                      <tr key={r.s}>
                        <td className="py-2.5 px-4 font-semibold text-[#5E1926]">
                          {r.s}
                        </td>
                        <td className="py-2.5 px-4">
                          {sizeChartUnit === 'in' ? r.b : r.bc}
                        </td>
                        <td className="py-2.5 px-4">
                          {sizeChartUnit === 'in' ? r.w : r.wc}
                        </td>
                        <td className="py-2.5 px-4">
                          {sizeChartUnit === 'in' ? r.h : r.hc}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F1EBE1] uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="py-2.5 px-4">Size</th>
                      <th className="py-2.5 px-4">IT / EU</th>
                      <th className="py-2.5 px-4">Chest</th>
                      <th className="py-2.5 px-4">Waist</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C8BBAE]/50">
                    {[
                      {
                        s: 'XS',
                        eu: '44',
                        c: '35–36"',
                        w: '28–29"',
                        cc: '89–91 cm',
                        wc: '71–74 cm',
                      },
                      {
                        s: 'S',
                        eu: '46',
                        c: '37–38"',
                        w: '30–31"',
                        cc: '94–97 cm',
                        wc: '76–79 cm',
                      },
                      {
                        s: 'M',
                        eu: '48',
                        c: '39–40"',
                        w: '32–33"',
                        cc: '99–102 cm',
                        wc: '81–84 cm',
                      },
                      {
                        s: 'L',
                        eu: '50',
                        c: '41–42"',
                        w: '34–35"',
                        cc: '104–107 cm',
                        wc: '86–89 cm',
                      },
                      {
                        s: 'XL',
                        eu: '52',
                        c: '43–44"',
                        w: '36–37"',
                        cc: '109–112 cm',
                        wc: '91–94 cm',
                      },
                      {
                        s: 'XXL',
                        eu: '54',
                        c: '45–46"',
                        w: '38–39"',
                        cc: '114–117 cm',
                        wc: '97–99 cm',
                      },
                    ].map((r) => (
                      <tr key={r.s}>
                        <td className="py-2.5 px-4 font-semibold text-[#5E1926]">
                          {r.s}
                        </td>
                        <td className="py-2.5 px-4 text-[#8C7D70]">{r.eu}</td>
                        <td className="py-2.5 px-4">
                          {sizeChartUnit === 'in' ? r.c : r.cc}
                        </td>
                        <td className="py-2.5 px-4">
                          {sizeChartUnit === 'in' ? r.w : r.wc}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. SLIDE-OUT SHOPPING BAG DRAWER */}
      {bagOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#1E1815]/50 backdrop-blur-xs"
            onClick={() => setBagOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#C8BBAE] flex flex-col">
            <div className="px-6 py-4 bg-[#F1EBE1] border-b border-[#C8BBAE] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-[#5E1926]" />
                <h2 className="font-editorial text-2xl text-[#1E1815]">
                  Shopping Bag ({bagCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                aria-label="Close shopping bag"
                className="p-1.5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Live $250 Free Express Shipping Bar */}
            <div className="px-6 py-3 bg-[#FAF7F2] border-b border-[#C8BBAE]/60">
              <p className="text-xs text-center text-[#1E1815]">
                {remainingForFreeShipping === 0 ? (
                  <span className="text-[#5E1926] font-semibold">
                    Complimentary White-Glove Express Shipping Unlocked
                  </span>
                ) : (
                  <>
                    Add{' '}
                    <strong className="text-[#5E1926]">
                      ${remainingForFreeShipping.toFixed(0)}
                    </strong>{' '}
                    more for <strong>Free Express Shipping</strong>
                  </>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full bg-[#F1EBE1] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#5E1926] transition-all duration-500"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#C8BBAE]/50">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#C8BBAE] mb-3" />
                  <p className="font-editorial text-2xl text-[#1E1815]">
                    Your shopping bag is empty
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setBagOpen(false);
                      navigate('all');
                    }}
                    className="mt-4 px-6 py-2.5 bg-[#5E1926] text-[#FAF7F2] text-xs tracking-[0.18em] uppercase rounded-xs"
                  >
                    Explore 40 Runway Pieces
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.key} className="py-4 flex gap-3.5">
                    <div className="w-20 h-24 bg-[#F1EBE1] border border-[#C8BBAE]/70 rounded-xs overflow-hidden shrink-0">
                      <EditorialImage
                        src={item.variant.heroImg}
                        alt={item.title}
                        gender={item.gender}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-editorial text-lg text-[#1E1815] leading-snug">
                            {item.title}
                          </h3>
                          <button
                            type="button"
                            onClick={() =>
                              setCart((prev) =>
                                prev.filter((c) => c.key !== item.key)
                              )
                            }
                            aria-label="Remove item"
                            className="text-[#8C7D70] hover:text-[#5E1926]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-xs text-[#8C7D70] mt-0.5">
                          {item.variant.name} • Size {item.size}
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#C8BBAE] bg-[#F1EBE1]/60 rounded-xs">
                          <button
                            type="button"
                            onClick={() =>
                              setCart((prev) =>
                                prev
                                  .map((c) =>
                                    c.key === item.key
                                      ? { ...c, quantity: c.quantity - 1 }
                                      : c
                                  )
                                  .filter((c) => c.quantity > 0)
                              )
                            }
                            className="px-2 py-1"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setCart((prev) =>
                                prev.map((c) =>
                                  c.key === item.key
                                    ? { ...c, quantity: c.quantity + 1 }
                                    : c
                                )
                              )
                            }
                            className="px-2 py-1"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-xs font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 bg-[#F1EBE1] border-t border-[#C8BBAE] space-y-4">
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      placeholder="Privilege code (try ATELIER20)"
                      className="flex-1 px-3 py-2 bg-[#FAF7F2] border border-[#C8BBAE] text-xs rounded-xs uppercase tracking-wider"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#1E1815] hover:bg-[#5E1926] text-[#FAF7F2] text-[10px] tracking-[0.16em] uppercase font-medium rounded-xs"
                    >
                      Apply
                    </button>
                  </div>
                  {promoStatus && (
                    <p
                      className={`text-[11px] ${
                        appliedPromo
                          ? 'text-[#5E1926] font-medium'
                          : 'text-[#8C7D70]'
                      }`}
                    >
                      {promoStatus}
                    </p>
                  )}
                </form>

                <div className="space-y-1.5 text-xs pt-2 border-t border-[#C8BBAE]/60">
                  <div className="flex justify-between text-[#8C7D70]">
                    <span>Subtotal</span>
                    <span>${rawSubtotal.toFixed(2)}</span>
                  </div>
                  {appliedPromo && (
                    <div className="flex justify-between text-[#5E1926] font-medium">
                      <span>Privilege ({appliedPromo.code} • 20%)</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#8C7D70]">
                    <span>White-Glove Express Delivery</span>
                    <span>
                      {remainingForFreeShipping === 0
                        ? 'Complimentary'
                        : '$15.00'}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-semibold text-[#1E1815] pt-2 border-t border-[#C8BBAE]/60">
                    <span>Estimated Total</span>
                    <span>
                      $
                      {(
                        netSubtotal + (remainingForFreeShipping === 0 ? 0 : 15)
                      ).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBagOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="w-full py-3.5 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-xs tracking-[0.2em] uppercase font-medium rounded-xs flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 7. 3-STEP WHITE-GLOVE CHECKOUT SIMULATION MODAL */}
      {checkoutOpen && (
        <CheckoutModal
          cart={cart}
          rawSubtotal={rawSubtotal}
          appliedPromo={appliedPromo}
          discountAmount={discountAmount}
          netSubtotal={netSubtotal}
          freeShipping={remainingForFreeShipping === 0}
          onClose={() => setCheckoutOpen(false)}
          onComplete={() => {
            setCart([]);
            setAppliedPromo(null);
            setPromoCodeInput('');
            setPromoStatus('');
          }}
        />
      )}

      {/* 8. WISHLIST DRAWER */}
      {wishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#1E1815]/50 backdrop-blur-xs"
            onClick={() => setWishlistOpen(false)}
          />
          <div className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#C8BBAE] flex flex-col">
            <div className="px-6 py-4 bg-[#F1EBE1] border-b border-[#C8BBAE] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#5E1926] fill-[#5E1926]" />
                <h2 className="font-editorial text-2xl text-[#1E1815]">
                  Saved Wishlist ({wishlist.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                className="p-1.5"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#C8BBAE]/50">
              {wishlist.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart className="w-10 h-10 text-[#C8BBAE] mb-3" />
                  <p className="font-editorial text-2xl text-[#1E1815]">
                    No saved pieces yet
                  </p>
                </div>
              ) : (
                wishlist
                  .map((id) => PRODUCTS.find((p) => p.id === id))
                  .filter(Boolean)
                  .map((prod) => (
                    <div key={prod.id} className="py-4 flex gap-3.5">
                      <div className="w-20 h-24 bg-[#F1EBE1] rounded-xs overflow-hidden shrink-0">
                        <EditorialImage
                          src={prod.variants[0].heroImg}
                          alt={prod.title}
                          gender={prod.gender}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between gap-2">
                            <h3 className="font-editorial text-lg text-[#1E1815]">
                              {prod.title}
                            </h3>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(prod.id)}
                              className="text-[#8C7D70] hover:text-[#5E1926]"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#8C7D70]">${prod.price}</p>
                        </div>
                        <div className="flex gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => {
                              setWishlistOpen(false);
                              openProductModal(prod, 0);
                            }}
                            className="flex-1 py-1.5 bg-[#1E1815] text-[#FAF7F2] text-[10px] tracking-wider uppercase rounded-xs"
                          >
                            360° View
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setWishlistOpen(false);
                              addToBag(prod, prod.variants[0], 'M', 1, true);
                            }}
                            className="flex-1 py-1.5 bg-[#5E1926] text-[#FAF7F2] text-[10px] tracking-wider uppercase rounded-xs"
                          >
                            + Add to Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* 9. INSTANT SEARCH OVERLAY */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex flex-col">
          <div
            className="fixed inset-0 bg-[#1E1815]/50 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative z-10 bg-[#FAF7F2] border-b border-[#C8BBAE] shadow-xl">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
              <div className="flex items-center gap-3 border-b border-[#1E1815] pb-3">
                <Search className="w-5 h-5 text-[#5E1926]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Como silk, double-breasted suit, Okayama denim, cashmere..."
                  className="flex-1 bg-transparent text-base sm:text-lg font-editorial focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="p-1"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-[55vh] overflow-y-auto">
                {PRODUCTS.filter((p) => {
                  const q = searchQuery.trim().toLowerCase();
                  if (!q) return true;
                  return (
                    p.title.toLowerCase().includes(q) ||
                    p.gender.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q) ||
                    p.fabricOrigin.toLowerCase().includes(q)
                  );
                })
                  .slice(0, 6)
                  .map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setSearchOpen(false);
                        openProductModal(p, 0);
                      }}
                      className="flex items-center gap-3 p-2.5 bg-[#F1EBE1]/75 hover:bg-[#F1EBE1] border border-[#C8BBAE] rounded-xs text-left"
                    >
                      <div className="w-12 h-14 bg-[#FAF7F2] rounded-xs overflow-hidden shrink-0">
                        <EditorialImage
                          src={p.variants[0].heroImg}
                          alt={p.title}
                          gender={p.gender}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[9px] tracking-[0.14em] uppercase text-[#8C7D70]">
                          {p.gender} • {p.category}
                        </p>
                        <p className="font-editorial text-base text-[#1E1815] truncate">
                          {p.title}
                        </p>
                        <p className="text-xs font-semibold text-[#5E1926]">
                          ${p.price}
                        </p>
                      </div>
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 10. SHOPIFY ADMIN & SEO ARCHITECTURE DRAWER */}
      {adminDrawerOpen && (
        <ShopifyArchitectureDrawer onClose={() => setAdminDrawerOpen(false)} />
      )}
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT A: 3-STEP WHITE-GLOVE CHECKOUT SIMULATION MODAL
// ============================================================================
function CheckoutModal({
  cart,
  rawSubtotal,
  appliedPromo,
  discountAmount,
  netSubtotal,
  freeShipping,
  onClose,
  onComplete,
}) {
  const [step, setStep] = useState(1);
  const [client, setClient] = useState({
    email: 'camille.laurent@ateliervera.com',
    firstName: 'Camille',
    lastName: 'Laurent',
    address: '24 Avenue Montaigne',
    city: 'New York',
    zip: '10013',
  });
  const [orderRef] = useState(
    () => `AV-PMN-${Math.floor(10000 + Math.random() * 90000)}`
  );

  const shippingFee = freeShipping ? 0 : 15;
  const grandTotal = netSubtotal + shippingFee;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 overflow-y-auto">
      <div
        className="fixed inset-0 bg-[#1E1815]/60 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-4xl bg-[#FAF7F2] border border-[#C8BBAE] rounded-sm shadow-2xl overflow-hidden my-auto max-h-[94vh] flex flex-col">
        <div className="px-6 py-4 bg-[#1E1815] text-[#FAF7F2] flex items-center justify-between">
          <div>
            <p className="font-editorial text-xl tracking-[0.22em]">
              ATELIER VÉRA
            </p>
            <p className="text-[9px] tracking-[0.24em] uppercase text-[#B89758]">
              White-Glove Checkout • Paris • Milan • New York
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-[#C8BBAE] hover:text-[#FAF7F2]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 bg-[#F1EBE1] border-b border-[#C8BBAE] flex items-center justify-center gap-3 text-[11px] tracking-[0.16em] uppercase">
          <span
            className={
              step === 1 ? 'text-[#5E1926] font-semibold' : 'text-[#8C7D70]'
            }
          >
            1. Shipping
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#8C7D70]" />
          <span
            className={
              step === 2 ? 'text-[#5E1926] font-semibold' : 'text-[#8C7D70]'
            }
          >
            2. Delivery
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#8C7D70]" />
          <span
            className={
              step === 3 ? 'text-[#5E1926] font-semibold' : 'text-[#8C7D70]'
            }
          >
            3. Order Confirmed
          </span>
        </div>

        <div className="overflow-y-auto p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            {step === 1 && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(2);
                }}
                className="space-y-4"
              >
                <h3 className="font-editorial text-2xl text-[#1E1815]">
                  Client Contact &amp; Shipping Address
                </h3>
                <input
                  type="email"
                  required
                  value={client.email}
                  onChange={(e) =>
                    setClient({ ...client, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={client.firstName}
                    onChange={(e) =>
                      setClient({ ...client, firstName: e.target.value })
                    }
                    className="px-3.5 py-2.5 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                  />
                  <input
                    type="text"
                    required
                    value={client.lastName}
                    onChange={(e) =>
                      setClient({ ...client, lastName: e.target.value })
                    }
                    className="px-3.5 py-2.5 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={client.address}
                  onChange={(e) =>
                    setClient({ ...client, address: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={client.city}
                    onChange={(e) =>
                      setClient({ ...client, city: e.target.value })
                    }
                    className="px-3.5 py-2.5 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                  />
                  <input
                    type="text"
                    required
                    value={client.zip}
                    onChange={(e) =>
                      setClient({ ...client, zip: e.target.value })
                    }
                    className="px-3.5 py-2.5 bg-[#F1EBE1]/60 border border-[#C8BBAE] text-xs rounded-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-xs tracking-[0.2em] uppercase font-medium rounded-xs"
                >
                  Continue to Delivery
                </button>
              </form>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h3 className="font-editorial text-2xl text-[#1E1815]">
                  White-Glove Courier Delivery
                </h3>
                <div className="p-4 bg-[#F1EBE1]/80 border border-[#5E1926] rounded-xs flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#1E1815]">
                      {freeShipping
                        ? 'Complimentary White-Glove Express (Orders $250+)'
                        : 'Insured Atelier Courier Delivery'}
                    </p>
                    <p className="text-[11px] text-[#8C7D70] mt-0.5">
                      2–3 Business Days • Wooden Hanger &amp; Linen Garment Bag
                      Included
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#5E1926]">
                    {freeShipping ? 'COMPLIMENTARY' : '$15.00'}
                  </span>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-5 py-3.5 border border-[#C8BBAE] text-xs uppercase tracking-wider rounded-xs"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(3);
                      onComplete();
                    }}
                    className="flex-1 py-3.5 bg-[#5E1926] hover:bg-[#47111C] text-[#FAF7F2] text-xs tracking-[0.2em] uppercase font-medium rounded-xs flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    Confirm Order • ${grandTotal.toFixed(2)}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="py-6 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#5E1926] text-[#FAF7F2] flex items-center justify-center mx-auto">
                  <Check className="w-7 h-7" />
                </div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#5E1926] font-semibold">
                  Order Confirmed • #{orderRef}
                </p>
                <h3 className="font-editorial text-3xl text-[#1E1815]">
                  Merci, <span className="italic">{client.firstName}</span>
                </h3>
                <p className="text-xs text-[#8C7D70] max-w-md mx-auto leading-relaxed">
                  Your Atelier Véra pieces are being steamed and prepared for
                  white-glove dispatch. Confirmation sent to{' '}
                  <strong>{client.email}</strong>.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-7 py-3 bg-[#1E1815] text-[#FAF7F2] text-xs tracking-[0.18em] uppercase rounded-xs"
                >
                  Return to Flagship
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#F1EBE1]/80 border border-[#C8BBAE] p-5 rounded-xs space-y-3 h-fit">
            <h4 className="font-editorial text-xl text-[#1E1815] pb-2 border-b border-[#C8BBAE]/60">
              Order Summary
            </h4>
            {cart.map((item) => (
              <div key={item.key} className="flex justify-between text-xs">
                <span className="truncate pr-2">
                  {item.title} × {item.quantity} ({item.size})
                </span>
                <span className="font-medium shrink-0">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-[#C8BBAE]/60 space-y-1 text-xs">
              <div className="flex justify-between text-[#8C7D70]">
                <span>Subtotal</span>
                <span>${rawSubtotal.toFixed(2)}</span>
              </div>
              {appliedPromo && (
                <div className="flex justify-between text-[#5E1926]">
                  <span>Discount ({appliedPromo.code})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#8C7D70]">
                <span>White-Glove Shipping</span>
                <span>{shippingFee === 0 ? 'Complimentary' : '$15.00'}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold pt-2 border-t border-[#C8BBAE]/60">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SUB-COMPONENT B: SHOPIFY ADMIN & SEO PREVIEW DRAWER
// ============================================================================
function ShopifyArchitectureDrawer({ onClose }) {
  const [tab, setTab] = useState('collections');

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-[#1E1815]/60 backdrop-blur-xs"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-4xl bg-[#FAF7F2] h-full shadow-2xl border-l border-[#C8BBAE] flex flex-col">
        <div className="px-6 py-4 bg-[#1E1815] text-[#FAF7F2] flex items-center justify-between">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#B89758]">
              Shopify Plus Online Store 2.0 Architecture
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl">
              Shopify Admin &amp; <span className="italic">SEO Preview</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#C8BBAE] hover:text-[#FAF7F2]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 bg-[#F1EBE1] border-b border-[#C8BBAE] flex gap-2 overflow-x-auto">
          {[
            { id: 'collections', label: '1. Automated Gender & Category Rules' },
            { id: 'inventory', label: '2. 40-SKU Variant Inventory' },
            { id: 'seo', label: '3. On-Page SEO & Google SERP Preview' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 text-[11px] tracking-[0.14em] uppercase rounded-xs whitespace-nowrap ${
                tab === t.id
                  ? 'bg-[#5E1926] text-[#FAF7F2] font-medium'
                  : 'bg-[#FAF7F2] text-[#1E1815] border border-[#C8BBAE]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
          {tab === 'collections' && (
            <div className="space-y-4">
              <h3 className="font-editorial text-2xl text-[#1E1815]">
                Automated Smart Collections (40 SKUs)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  {
                    name: 'Womenswear Flagship (20 SKUs)',
                    rule: 'Tag = "Gender:Womenswear" AND Status = "Active"',
                  },
                  {
                    name: 'Menswear Flagship (20 SKUs)',
                    rule: 'Tag = "Gender:Menswear" AND Status = "Active"',
                  },
                  {
                    name: 'Multi-Angle & 3× Optical Loupe Enabled (40 SKUs)',
                    rule: 'Metafield custom.multi_angle_gallery = true',
                  },
                  {
                    name: 'Runway & Atelier Exclusives',
                    rule: 'Tag IN ("RUNWAY", "ATELIER EXCLUSIVE")',
                  },
                ].map((rule) => (
                  <div
                    key={rule.name}
                    className="p-4 bg-[#F1EBE1]/80 border border-[#C8BBAE] rounded-xs space-y-1.5"
                  >
                    <p className="font-editorial text-xl text-[#1E1815] font-semibold">
                      {rule.name}
                    </p>
                    <p className="text-[11px] font-mono bg-[#FAF7F2] border border-[#C8BBAE] px-3 py-1.5 rounded-xs">
                      {rule.rule}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'inventory' && (
            <div className="space-y-4">
              <h3 className="font-editorial text-2xl text-[#1E1815]">
                40-SKU Variant Inventory &amp; Colorway Matrix
              </h3>
              <div className="overflow-x-auto border border-[#C8BBAE] rounded-xs">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#F1EBE1] uppercase text-[10px]">
                    <tr>
                      <th className="py-2.5 px-3">SKU</th>
                      <th className="py-2.5 px-3">Piece</th>
                      <th className="py-2.5 px-3">Gender</th>
                      <th className="py-2.5 px-3">Color Variants</th>
                      <th className="py-2.5 px-3">Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#C8BBAE]/50">
                    {PRODUCTS.map((p) => {
                      const totalUnits = Object.values(p.stock).reduce(
                        (a, b) => a + b,
                        0
                      );
                      return (
                        <tr key={p.id}>
                          <td className="py-2 px-3 font-mono text-[11px] text-[#5E1926]">
                            {p.sku}
                          </td>
                          <td className="py-2 px-3 font-medium">{p.title}</td>
                          <td className="py-2 px-3 text-[#8C7D70]">{p.gender}</td>
                          <td className="py-2 px-3 text-[11px]">
                            {p.variants.map((v) => v.name).join(', ')}
                          </td>
                          <td className="py-2 px-3 font-semibold">
                            {totalUnits}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === 'seo' && (
            <div className="space-y-4">
              <h3 className="font-editorial text-2xl text-[#1E1815]">
                Google Search Rich Snippet Preview
              </h3>
              <div className="p-6 bg-white border border-[#C8BBAE] rounded-xs space-y-2">
                <p className="text-xs text-[#202124]">
                  https://ateliervera.com/collections/all
                </p>
                <p className="text-lg text-[#1a0dab] font-medium">
                  ATELIER VÉRA | Paris • Milan • New York — Luxury Womenswear
                  &amp; Menswear
                </p>
                <p className="text-xs text-[#4d5156] leading-relaxed">
                  Discover Atelier Véra’s 40-piece Paris, Milan, and New York
                  runway collections. Featuring Como mulberry silk gowns,
                  Biella Super 150s double-breasted suiting, and Okayama
                  selvedge denim.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}