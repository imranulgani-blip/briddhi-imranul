/* =================================================================
   BRIDDHI — Application Layer
   Pages: Overview, Investors, Funds, Geography, Demographics,
          Behavior & Sentiment, Onboarding Pipeline
   ================================================================= */

(function () {
  const B = window.BRIDDHI;
  const TX = B.TRANSACTIONS;
  const INVESTORS = B.buildInvestors();
  const FUNDS = B.FUNDS;
  const LEADS = B.PIPELINE_LEADS;

  /* ---------- Theme / Chart defaults ------------------------------- */
  Chart.defaults.color = '#B7BFD9';
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.font.size = 11.5;
  Chart.defaults.borderColor = 'rgba(255,255,255,0.06)';
  Chart.defaults.plugins.tooltip.backgroundColor = '#0B0F1F';
  Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.12)';
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.plugins.tooltip.padding = 10;
  Chart.defaults.plugins.tooltip.titleFont = { weight: '600' };
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.plugins.legend.display = false;
  /* Motion: polished, cascading entrance for chart series */
  Chart.defaults.animation = {
    duration: 900,
    easing: 'easeOutQuart'
  };
  Chart.defaults.animations = {
    colors: { duration: 600, easing: 'easeOutQuart' },
    numbers: { duration: 700, easing: 'easeOutQuart' }
  };
  Chart.defaults.transitions = {
    show: { animations: { x: { from: 0 }, y: { from: 0 } } }
  };

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =================================================================
     THEME TOGGLE
     ================================================================= */
  const THEME_KEY = 'briddhi-theme';
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const path = document.getElementById('themeIconPath');
    if (path) {
      if (theme === 'light') {
        /* Sun icon */
        path.setAttribute('d', 'M12 4V2M12 22v-2M6.34 6.34 4.93 4.93M19.07 19.07l-1.41-1.41M4 12H2M22 12h-2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z');
        path.setAttribute('fill', 'none');
        path.setAttribute('stroke', 'currentColor');
        path.setAttribute('stroke-width', '2');
        path.setAttribute('stroke-linecap', 'round');
      } else {
        /* Moon icon */
        path.setAttribute('d', 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z');
        path.setAttribute('fill', 'currentColor');
        path.removeAttribute('stroke');
        path.removeAttribute('stroke-width');
        path.removeAttribute('stroke-linecap');
      }
    }
  }
  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || 'dark';
    applyTheme(saved);
    const btn = document.getElementById('themeToggle');
    if (btn) btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, next);
      applyTheme(next);
      /* Re-render current page so charts pick up theme colors */
      if (currentRoute) ROUTES[currentRoute]?.render();
    });
  }

  /* =================================================================
     PAGE SCENES (atmospheric per-page backgrounds)
     ================================================================= */
  const SCENES = {
    /* DHAKA NIGHT SKYLINE — the home page hero */
    overview: () => `
      <svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="dhakaSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"  stop-color="#070A1F"/>
            <stop offset="45%" stop-color="#16213F"/>
            <stop offset="80%" stop-color="#3B1F3D"/>
            <stop offset="100%" stop-color="#5B2A35"/>
          </linearGradient>
          <radialGradient id="moonHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%"  stop-color="#FFE4B0" stop-opacity="0.45"/>
            <stop offset="100%" stop-color="#FFE4B0" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="cityGlow" cx="50%" cy="100%" r="60%">
            <stop offset="0%"  stop-color="rgba(255,178,63,0.30)"/>
            <stop offset="100%" stop-color="rgba(255,178,63,0)"/>
          </radialGradient>
        </defs>
        <rect width="1600" height="400" fill="url(#dhakaSky)"/>
        <!-- Stars -->
        <g fill="#FFFFFF">
          ${[
            [120,40,1.2,''],[210,75,1,'s2'],[340,55,1.4,'s3'],[455,28,1,''],[580,68,1.2,'s4'],
            [720,42,1,'s2'],[820,80,1.3,''],[950,52,1,'s3'],[1080,75,1.4,'s4'],[1180,30,1,''],
            [1295,62,1.1,'s2'],[1380,90,1,''],[1490,40,1.2,'s3'],[260,140,1,'s4'],[480,160,1.2,''],
            [680,135,1,'s2'],[890,150,1.3,'s3'],[1110,140,1,''],[1330,170,1.2,'s4'],[1530,120,1,'s2']
          ].map(([x,y,r,c]) => `<circle class="star ${c}" cx="${x}" cy="${y}" r="${r}"/>`).join('')}
        </g>
        <!-- Moon -->
        <g transform="translate(1280,110)">
          <circle r="68" fill="url(#moonHalo)"/>
          <circle r="28" fill="#FFE9C0"/>
          <circle r="28" cx="9" fill="#16213F"/>
        </g>
        <!-- City horizon glow -->
        <ellipse cx="800" cy="380" rx="1100" ry="110" fill="url(#cityGlow)"/>
        <!-- Far skyline silhouette (lighter, hazy) -->
        <path fill="rgba(50,60,110,0.55)" d="
          M 0,300 L 60,290 L 80,250 L 110,250 L 120,275 L 160,275 L 170,255 L 210,255 L 220,290 L 270,290
          L 280,260 L 320,260 L 330,280 L 380,280 L 390,240 L 420,240 L 430,265 L 470,265 L 480,290
          L 540,290 L 560,255 L 600,255 L 610,290 L 670,290 L 690,260 L 730,260 L 740,290
          L 810,290 L 830,265 L 870,265 L 880,290 L 940,290 L 960,250 L 1000,250 L 1010,285
          L 1070,285 L 1090,265 L 1130,265 L 1140,290 L 1200,290 L 1220,255 L 1270,255 L 1280,290
          L 1340,290 L 1360,270 L 1400,270 L 1410,290 L 1480,290 L 1500,260 L 1540,260 L 1560,290 L 1600,290 L 1600,400 L 0,400 Z"/>
        <!-- Mid skyline -->
        <path fill="rgba(20,30,70,0.85)" d="
          M 0,340 L 50,340 L 60,300 L 90,300 L 100,320 L 130,320 L 140,290 L 175,290 L 185,330 L 240,330
          L 250,300 L 290,300 L 300,325 L 350,325 L 360,280 L 395,280 L 405,330 L 450,330 L 460,310 L 500,310
          L 510,325 L 560,325 L 575,290 L 615,290 L 625,330 L 690,330 L 705,300 L 745,300 L 755,330 L 810,330
          L 825,275 L 870,275 L 880,330 L 940,330 L 955,305 L 995,305 L 1005,330 L 1075,330 L 1090,290 L 1130,290
          L 1145,330 L 1210,330 L 1230,305 L 1275,305 L 1285,330 L 1350,330 L 1370,285 L 1420,285 L 1430,330
          L 1500,330 L 1515,310 L 1560,310 L 1575,330 L 1600,330 L 1600,400 L 0,400 Z"/>
        <!-- Mosque (Bangladeshi signature element) -->
        <g transform="translate(640,300)">
          <rect x="-30" y="0" width="60" height="35" fill="#0B1334"/>
          <path d="M -32,0 Q 0,-40 32,0 Z" fill="#0B1334"/>
          <circle cx="0" cy="-32" r="4" fill="#FFC857" opacity="0.9"/>
          <path d="M -2,-37 a 4,4 0 1 0 4,4" stroke="#FFC857" stroke-width="2" fill="none" opacity="0.9"/>
          <rect x="-44" y="-5" width="4" height="40" fill="#0B1334"/>
          <rect x="40" y="-5" width="4" height="40" fill="#0B1334"/>
        </g>
        <!-- National Parliament-inspired geometric building -->
        <g transform="translate(420,275)">
          <polygon points="-32,55 -32,18 -22,5 22,5 32,18 32,55" fill="#080F26"/>
          <circle cx="0" cy="18" r="4" fill="#FFC857" opacity="0.7"/>
        </g>
        <!-- Foreground buildings with lit windows -->
        <g fill="#070C24">
          <rect x="0"    y="240" width="80"  height="160"/>
          <rect x="95"   y="200" width="60"  height="200"/>
          <rect x="170"  y="220" width="90"  height="180"/>
          <rect x="280"  y="180" width="70"  height="220"/>
          <rect x="370"  y="260" width="100" height="140"/>
          <rect x="490"  y="210" width="80"  height="190"/>
          <rect x="590"  y="245" width="55"  height="155"/>
          <rect x="720"  y="170" width="75"  height="230"/>
          <rect x="815"  y="225" width="95"  height="175"/>
          <rect x="930"  y="200" width="65"  height="200"/>
          <rect x="1015" y="240" width="80"  height="160"/>
          <rect x="1115" y="190" width="70"  height="210"/>
          <rect x="1205" y="220" width="90"  height="180"/>
          <rect x="1315" y="250" width="60"  height="150"/>
          <rect x="1395" y="200" width="85"  height="200"/>
          <rect x="1500" y="230" width="100" height="170"/>
        </g>
        <!-- Window lights -->
        <g fill="#FFC857">
          ${(() => {
            const wins = [];
            const bldgs = [
              [0,240,80,160],[95,200,60,200],[170,220,90,180],[280,180,70,220],[370,260,100,140],
              [490,210,80,190],[590,245,55,155],[720,170,75,230],[815,225,95,175],[930,200,65,200],
              [1015,240,80,160],[1115,190,70,210],[1205,220,90,180],[1315,250,60,150],[1395,200,85,200],[1500,230,100,170]
            ];
            let i = 0;
            bldgs.forEach(([bx,by,bw,bh]) => {
              for (let y = by + 14; y < by + bh - 8; y += 12) {
                for (let x = bx + 8; x < bx + bw - 6; x += 10) {
                  if (Math.random() > 0.42) {
                    const cls = (i % 7 === 0) ? 'flicker' : (i % 13 === 0 ? 'flicker f2' : (i % 19 === 0 ? 'flicker f3' : ''));
                    wins.push(`<rect class="win ${cls}" x="${x}" y="${y}" width="3" height="4" opacity="${(0.55 + Math.random()*0.45).toFixed(2)}"/>`);
                    i++;
                  }
                }
              }
            });
            return wins.join('');
          })()}
        </g>
        <!-- Suspension bridge cables (Padma Bridge nod) -->
        <g stroke="rgba(255,200,87,0.22)" stroke-width="1" fill="none">
          <path d="M 1100,400 Q 1300,260 1500,400"/>
          <path d="M 1130,400 Q 1300,280 1470,400"/>
          <line x1="1100" y1="400" x2="1100" y2="320"/>
          <line x1="1500" y1="400" x2="1500" y2="320"/>
        </g>
      </svg>`,

    /* INVESTORS — crowd of figures */
    investors: () => `
      <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="invBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(30,64,175,0.18)"/>
            <stop offset="100%" stop-color="rgba(30,64,175,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="320" fill="url(#invBg)"/>
        ${Array.from({length: 28}, (_, i) => {
          const x = 30 + i * 56;
          const y = 220 + (i % 3) * 6;
          const h = 56 + (i % 5) * 4;
          const fill = i % 4 === 0 ? 'rgba(255,122,26,0.32)' : 'rgba(91,141,239,0.28)';
          return `<g transform="translate(${x},${y})" fill="${fill}"><circle cy="-14" r="9"/><path d="M -16,${h*0.3} Q -16,0 0,0 Q 16,0 16,${h*0.3} L 16,${h} L -16,${h} Z"/></g>`;
        }).join('')}
      </svg>`,

    /* FUNDS — candlestick chart pattern */
    funds: () => `
      <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="fundBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(255,122,26,0.10)"/>
            <stop offset="100%" stop-color="rgba(255,122,26,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="320" fill="url(#fundBg)"/>
        ${Array.from({length: 50}, (_, i) => {
          const x = 20 + i * 32;
          const open  = 140 + Math.sin(i * 0.5) * 60 + Math.random()*30;
          const close = open + (Math.random() - 0.5) * 60;
          const high  = Math.min(open, close) - Math.random()*30 - 8;
          const low   = Math.max(open, close) + Math.random()*30 + 8;
          const up = close < open;
          const color = up ? 'rgba(255,122,26,0.45)' : 'rgba(91,141,239,0.40)';
          const top = Math.min(open, close), bot = Math.max(open, close);
          return `<g stroke="${color}" stroke-width="1.4">
            <line x1="${x}" y1="${high}" x2="${x}" y2="${low}"/>
            <rect x="${x-6}" y="${top}" width="12" height="${bot-top}" fill="${color}" stroke="none"/>
          </g>`;
        }).join('')}
        <path d="M 0,160 ${Array.from({length:50},(_,i)=>'L '+(20+i*32)+','+(160+Math.sin(i*0.6)*50)).join(' ')}"
          stroke="rgba(255,122,26,0.6)" stroke-width="2" fill="none" opacity="0.5"/>
      </svg>`,

    /* GEOGRAPHY — topographic contours */
    geography: () => `
      <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="geoBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(45,212,191,0.10)"/>
            <stop offset="100%" stop-color="rgba(45,212,191,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="320" fill="url(#geoBg)"/>
        ${Array.from({length: 8}, (_, i) => {
          const r = 80 + i * 35;
          return `<ellipse cx="900" cy="200" rx="${r * 1.4}" ry="${r}" fill="none" stroke="rgba(45,212,191,${0.35 - i*0.04})" stroke-width="1.2"/>`;
        }).join('')}
        ${Array.from({length: 6}, (_, i) => {
          const r = 60 + i * 28;
          return `<ellipse cx="300" cy="240" rx="${r * 1.3}" ry="${r}" fill="none" stroke="rgba(255,122,26,${0.28 - i*0.04})" stroke-width="1.2"/>`;
        }).join('')}
      </svg>`,

    /* DEMOGRAPHICS — generational silhouettes */
    demographics: () => `
      <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="demoBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(123,108,255,0.14)"/>
            <stop offset="100%" stop-color="rgba(123,108,255,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="320" fill="url(#demoBg)"/>
        ${Array.from({length: 20}, (_, i) => {
          const x = 60 + i * 78;
          const scale = 0.6 + (i % 4) * 0.18;
          const y = 280 - 80 * scale;
          const fill = i % 3 === 0 ? 'rgba(255,122,26,0.32)' : (i % 3 === 1 ? 'rgba(91,141,239,0.30)' : 'rgba(178,124,255,0.30)');
          return `<g transform="translate(${x},${y}) scale(${scale})" fill="${fill}">
            <circle cy="-16" r="11"/>
            <path d="M -22,40 Q -22,0 0,0 Q 22,0 22,40 L 22,80 L -22,80 Z"/>
          </g>`;
        }).join('')}
      </svg>`,

    /* BEHAVIOR — neural network nodes */
    behavior: () => `
      <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="behBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(255,122,26,0.12)"/>
            <stop offset="100%" stop-color="rgba(255,122,26,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="320" fill="url(#behBg)"/>
        ${(() => {
          const nodes = Array.from({length: 26}, (_, i) => ({
            x: 80 + (i % 8) * 200 + Math.sin(i)*20,
            y: 80 + Math.floor(i / 8) * 80 + Math.cos(i)*15
          }));
          const lines = [];
          nodes.forEach((a, i) => nodes.slice(i+1).forEach(b => {
            const dx = a.x - b.x, dy = a.y - b.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 220) lines.push(`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="rgba(255,122,26,${(0.3 - dist/800).toFixed(2)})" stroke-width="0.7"/>`);
          }));
          const dots = nodes.map(n => `<circle cx="${n.x}" cy="${n.y}" r="${2.5 + Math.random()*2}" fill="rgba(255,122,26,0.6)"/>`);
          return lines.join('') + dots.join('');
        })()}
      </svg>`,

    /* PIPELINE — funnel rays */
    pipeline: () => `
      <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="pipeBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(255,178,63,0.12)"/>
            <stop offset="100%" stop-color="rgba(255,178,63,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="320" fill="url(#pipeBg)"/>
        ${Array.from({length: 5}, (_, i) => {
          const y = 40 + i * 60;
          const w = 1400 - i * 200;
          const x = (1600 - w) / 2;
          return `<rect x="${x}" y="${y}" width="${w}" height="40" rx="20" fill="rgba(255,178,63,${0.10 + i*0.02})"/>`;
        }).join('')}
      </svg>`,

    /* KYC — document grid */
    kyc: () => `
      <svg viewBox="0 0 1600 320" preserveAspectRatio="xMidYEnd slice">
        <defs>
          <linearGradient id="kycBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="rgba(45,212,191,0.10)"/>
            <stop offset="100%" stop-color="rgba(45,212,191,0)"/>
          </linearGradient>
        </defs>
        <rect width="1600" height="320" fill="url(#kycBg)"/>
        ${Array.from({length: 32}, (_, i) => {
          const x = 60 + (i % 8) * 200;
          const y = 60 + Math.floor(i / 8) * 70;
          return `<g transform="translate(${x},${y})">
            <rect width="60" height="78" rx="4" fill="rgba(45,212,191,0.10)" stroke="rgba(45,212,191,0.35)" stroke-width="1"/>
            <line x1="10" y1="20" x2="50" y2="20" stroke="rgba(45,212,191,0.5)" stroke-width="1"/>
            <line x1="10" y1="32" x2="50" y2="32" stroke="rgba(45,212,191,0.35)" stroke-width="1"/>
            <line x1="10" y1="44" x2="40" y2="44" stroke="rgba(45,212,191,0.35)" stroke-width="1"/>
          </g>`;
        }).join('')}
      </svg>`
  };

  function mountScene(routeName) {
    const page = document.getElementById('page-' + routeName);
    if (!page) return;
    let scene = page.querySelector('.page-scene');
    if (!scene) {
      scene = document.createElement('div');
      scene.className = 'page-scene';
      page.insertBefore(scene, page.firstChild);
    }
    const builder = SCENES[routeName];
    scene.innerHTML = builder ? builder() : '';
  }

  /* ---------- Motion helpers --------------------------------------- */
  /* Animate a number from 0 to target inside an element. Preserves the
     surrounding non-numeric text (currency prefix, units) by replacing
     only the digits/decimal/comma sequence. */
  function tickerize(el) {
    if (!el || REDUCED) return;
    const final = el.textContent;
    const match = final.match(/([\d,]+(?:\.\d+)?)/);
    if (!match) return;
    const numStr = match[1];
    const target = parseFloat(numStr.replace(/,/g, ''));
    if (!isFinite(target)) return;
    const isInt = !numStr.includes('.');
    const decimals = isInt ? 0 : (numStr.split('.')[1] || '').length;
    const start = performance.now();
    const dur = 850;
    let raf = 0, ivl = 0;
    function step(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 4);
      const val = target * eased;
      const out = isInt
        ? Math.round(val).toLocaleString('en-IN')
        : val.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      el.textContent = final.replace(numStr, out);
      if (t >= 1) {
        el.textContent = final;
        cancelAnimationFrame(raf);
        clearInterval(ivl);
      }
    }
    /* Set initial zero */
    el.textContent = final.replace(numStr, isInt ? '0' : '0.' + '0'.repeat(decimals));
    /* Drive with RAF when tab is visible; setInterval as backup when not */
    const loop = () => { step(performance.now()); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    ivl = setInterval(() => step(performance.now()), 40);
  }

  function tickerizeAll(root) {
    (root || document).querySelectorAll('.kpi-value').forEach(tickerize);
  }

  /* Add --i staggered index to children of a container */
  function staggerize(rootSel) {
    document.querySelectorAll(rootSel).forEach(root => {
      [...root.children].forEach((c, i) => c.style.setProperty('--i', i));
    });
  }

  /* Bar-fill: take existing inline width and move it into --mg-w so the
     CSS keyframe can animate to it. Run after innerHTML updates. */
  function animateBars(rootSel) {
    document.querySelectorAll((rootSel || '') + ' .bar-fill').forEach((el, i) => {
      const w = el.style.width;
      if (w && !el.style.getPropertyValue('--mg-w')) {
        el.style.setProperty('--mg-w', w);
        el.style.setProperty('--i', i);
      }
    });
  }

  const COLOR = {
    brand: '#FF7A1A', brand2: '#FFA45E', brand3: '#E05E10',
    briddhi: '#1E40AF', briddhiLight: '#5B8DEF',
    teal: '#2DD4BF', blue: '#5B8DEF', indigo: '#7B6CFF',
    gold: '#FFB23F', rose: '#F43F5E', violet: '#B27CFF',
    risk: { HIGH: '#F43F5E', MEDIUM: '#FFB23F', LOW: '#2DD4BF' },
    gender: { MALE: '#5B8DEF', FEMALE: '#FF7A1A', UNKNOWN: '#6B7395' }
  };
  const PALETTE = ['#FF7A1A', '#5B8DEF', '#FFB23F', '#2DD4BF', '#7B6CFF', '#F43F5E', '#B27CFF', '#FFA45E', '#A4C5FF', '#FFE3A8', '#80F0CA', '#FF9AA4'];

  const AVATAR_COLORS = [
    'linear-gradient(135deg,#FF7A1A,#FFB23F)',
    'linear-gradient(135deg,#5B8DEF,#1E40AF)',
    'linear-gradient(135deg,#FFB23F,#F43F5E)',
    'linear-gradient(135deg,#7B6CFF,#5B8DEF)',
    'linear-gradient(135deg,#2DD4BF,#5B8DEF)',
    'linear-gradient(135deg,#E05E10,#FF7A1A)'
  ];
  function avatarBg(seed) {
    let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    return AVATAR_COLORS[h % AVATAR_COLORS.length];
  }
  function initials(name) {
    const parts = String(name).trim().split(/\s+/);
    return ((parts[0]?.[0] || '') + (parts[parts.length - 1]?.[0] || '')).toUpperCase();
  }

  /* ---------- AMC logo helper ------------------------------------- */
  function amcLogo(key, size = 'md') {
    const a = B.getAMC(key);
    if (!a) return '';
    if (a.logoMark) {
      /* Real logo: render SVG on a white tile so brand colors are preserved */
      return `<span class="amc-logo ${size} amc-logo-real" title="${a.full}">${a.logoMark}</span>`;
    }
    /* Fallback: monogram badge for AMCs without provided logo */
    return `<span class="amc-logo ${size}" style="background:linear-gradient(135deg,${a.primary},${shade(a.primary,-12)});color:${a.text}" title="${a.full}">${a.monogram}</span>`;
  }
  function amcCell(key) {
    const a = B.getAMC(key);
    if (!a) return '<span class="cell-mute">—</span>';
    return `<div class="amc-cell">${amcLogo(key,'md')}<div><div class="name">${a.short}</div><div class="full">${a.full.replace(/ Ltd\.?$/i,'')}</div></div></div>`;
  }
  function amcWordmark(key) {
    const a = B.getAMC(key);
    if (!a) return '';
    if (a.logoWordmark) {
      return `<div class="amc-wordmark" title="${a.full}">${a.logoWordmark}</div>`;
    }
    /* Fallback for AMCs without wordmark — use big monogram */
    return amcLogo(key, 'xl');
  }
  /* darken a hex color by N% (positive = lighter, negative = darker) */
  function shade(hex, percent) {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 0xff, g = (n >> 8) & 0xff, b = n & 0xff;
    const f = (c) => Math.max(0, Math.min(255, c + Math.round(c * percent / 100)));
    return '#' + [f(r), f(g), f(b)].map(x => x.toString(16).padStart(2,'0')).join('');
  }

  const charts = {};
  function mountChart(id, cfg) {
    if (charts[id]) { charts[id].destroy(); delete charts[id]; }
    const el = document.getElementById(id);
    if (!el) return;
    charts[id] = new Chart(el, cfg);
    return charts[id];
  }

  /* =================================================================
     ROUTER
     ================================================================= */
  const ROUTES = {
    overview: { title: 'Executive Overview', render: renderOverview },
    investors: { title: 'Investors',          render: renderInvestors },
    funds:     { title: 'Fund Analytics',     render: renderFunds },
    geography: { title: 'Geography',          render: renderGeography },
    demographics: { title: 'Demographics',    render: renderDemographics },
    behavior:  { title: 'Behavior & Sentiment', render: renderBehavior },
    pipeline:  { title: 'Onboarding Pipeline', render: renderPipeline },
    kyc:       { title: 'KYC & Documents',     render: renderKYC }
  };
  let currentRoute = 'overview';
  function setRoute(name) {
    if (!ROUTES[name]) name = 'overview';
    currentRoute = name;
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const page = document.getElementById('page-' + name);
    page.classList.add('active');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.route === name));
    document.getElementById('hdrPage').textContent = ROUTES[name].title;
    mountScene(name);
    ROUTES[name].render();
    /* Apply motion: mark grids/cards for stagger, init bar fills, tick numbers */
    const grids = page.querySelectorAll('.kpi-grid, .partners-grid');
    grids.forEach(g => {
      g.classList.add('mg-stagger');
      [...g.children].forEach((c, i) => c.style.setProperty('--i', i));
    });
    animateBars('#page-' + name);
    tickerizeAll(page);
    window.scrollTo({ top: 0 });
  }

  /* =================================================================
     KPI CARD HELPER
     ================================================================= */
  function kpiCard({ label, value, sub, delta, deltaType, icon }) {
    const deltaHtml = delta != null
      ? `<span class="kpi-delta ${deltaType || 'neutral'}">${delta}</span>`
      : '';
    return `
      <div class="kpi">
        <div class="kpi-label">${label}<span class="kpi-icon">${icon || ''}</span></div>
        <div class="kpi-value">${value}</div>
        <div class="kpi-foot">${sub || '&nbsp;'}${deltaHtml}</div>
      </div>`;
  }
  const ICON = {
    aum: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 12h16M4 17h16M4 7h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    people: `<svg viewBox="0 0 24 24" fill="none"><circle cx="9" cy="8" r="3.2" stroke="currentColor" stroke-width="1.8"/><path d="M3 20c0-3 2.7-5 6-5s6 2 6 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    ticket: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 8h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4z" stroke="currentColor" stroke-width="1.8"/></svg>`,
    fund: `<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" stroke-width="1.8"/></svg>`,
    arrowUp: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 19 19 5M19 5H8M19 5v11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    pulse: `<svg viewBox="0 0 24 24" fill="none"><path d="M3 12h4l2-6 4 12 2-6h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    target: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" stroke="currentColor" stroke-width="1.8"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.5 6 6.5.6-5 4.4 1.5 6.5L12 17l-5.5 3.5L8 14 3 9.6l6.5-.6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none"><path d="m12 3 9 5-9 5-9-5 9-5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m3 13 9 5 9-5M3 17l9 5 9-5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    chevron: `<svg viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
  };

  /* =================================================================
     OVERVIEW
     ================================================================= */
  function renderOverview() {
    const totalAUM = TX.reduce((s, t) => s + t.amount, 0);
    const activeCount = INVESTORS.length;
    const txCount = TX.length;
    const avgPerInvestor = totalAUM / activeCount;
    const avgTicket = totalAUM / txCount;
    const lumpAmt = TX.filter(t => t.type === 'LUMPSUM').reduce((s, t) => s + t.amount, 0);
    const sipAmt = TX.filter(t => t.type === 'SIP').reduce((s, t) => s + t.amount, 0);
    const sipPct = (sipAmt / totalAUM) * 100;
    const fundCount = new Set(TX.map(t => t.fund)).size;
    const femaleCount = INVESTORS.filter(i => i.gender === 'FEMALE').length;
    const femalePct = (femaleCount / activeCount) * 100;

    document.getElementById('ovKpis').innerHTML = [
      kpiCard({ label: 'Assets under Management', value: B.fmtBDT(totalAUM, { compact: true }), sub: 'Total contributed capital', delta: '+ ৳' + (totalAUM/100000).toFixed(1) + 'L', deltaType: 'up', icon: ICON.aum }),
      kpiCard({ label: 'Active investors', value: activeCount, sub: 'With running LUMPSUM / SIP', delta: 'BFT001–BFT018', deltaType: 'neutral', icon: ICON.people }),
      kpiCard({ label: 'Avg AUM per investor', value: B.fmtBDT(avgPerInvestor, { compact: true }), sub: 'Capital concentration', icon: ICON.ticket }),
      kpiCard({ label: 'Funds in book', value: fundCount, sub: 'Active fund coverage of 11', delta: Math.round(fundCount / 11 * 100) + '% coverage', deltaType: 'up', icon: ICON.fund })
    ].join('');

    /* Inflow trend */
    const byMonth = {};
    TX.forEach(t => {
      const k = B.monthKey(t.date);
      if (!k) return;
      if (!byMonth[k]) byMonth[k] = { amount: 0, count: 0, label: B.fmtMonth(t.date) };
      byMonth[k].amount += t.amount;
      byMonth[k].count += 1;
    });
    const monthKeys = Object.keys(byMonth).sort();
    const flowLabels = monthKeys.map(k => byMonth[k].label);
    const flowAmt = monthKeys.map(k => byMonth[k].amount);
    const flowCnt = monthKeys.map(k => byMonth[k].count);

    mountChart('chOvFlow', {
      type: 'bar',
      data: {
        labels: flowLabels,
        datasets: [
          {
            type: 'line',
            label: 'Inflow',
            data: flowAmt,
            borderColor: COLOR.brand,
            backgroundColor: 'rgba(255,122,26,0.20)',
            tension: 0.35,
            fill: true,
            yAxisID: 'y',
            pointRadius: 3,
            pointBackgroundColor: COLOR.brand,
            borderWidth: 2.5
          },
          {
            type: 'bar',
            label: 'Transactions',
            data: flowCnt,
            backgroundColor: 'rgba(79,139,255,0.4)',
            borderRadius: 6,
            barThickness: 14,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        maintainAspectRatio: false,
        scales: {
          y:  { position: 'left',  ticks: { callback: v => '৳' + (v/1000).toFixed(0) + 'K' }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y1: { position: 'right', grid: { display: false }, ticks: { stepSize: 2 } },
          x:  { grid: { display: false } }
        },
        plugins: {
          tooltip: {
            callbacks: {
              label: ctx => ctx.dataset.label === 'Inflow' ? 'Inflow: ' + B.fmtBDT(ctx.raw) : 'Transactions: ' + ctx.raw
            }
          }
        }
      }
    });

    /* Risk pie */
    const riskAUM = { HIGH: 0, MEDIUM: 0, LOW: 0 };
    TX.forEach(t => { const f = B.getFund(t.fund); if (f) riskAUM[f.risk] += t.amount; });
    mountChart('chOvRisk', {
      type: 'doughnut',
      data: {
        labels: ['HIGH', 'MEDIUM', 'LOW'],
        datasets: [{
          data: [riskAUM.HIGH, riskAUM.MEDIUM, riskAUM.LOW],
          backgroundColor: [COLOR.risk.HIGH, COLOR.risk.MEDIUM, COLOR.risk.LOW],
          borderColor: 'rgba(255,255,255,0.04)',
          borderWidth: 2,
          cutout: '68%'
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          tooltip: {
            callbacks: {
              label: ctx => `${ctx.label}: ${B.fmtBDT(ctx.raw)} (${(ctx.raw/totalAUM*100).toFixed(1)}%)`
            }
          }
        }
      }
    });
    document.getElementById('ovRiskLegend').innerHTML = ['HIGH', 'MEDIUM', 'LOW'].map(r => `
      <div class="bar-row" style="grid-template-columns: 100px 1fr 90px">
        <div><span class="risk-pill ${r}">${r}</span></div>
        <div class="bar-track"><div class="bar-fill ${r==='HIGH'?'rose':r==='MEDIUM'?'gold':''}" style="width:${(riskAUM[r]/totalAUM*100).toFixed(1)}%"></div></div>
        <div class="bar-value">${B.fmtBDT(riskAUM[r], { compact: true })}</div>
      </div>`).join('');

    /* Fund allocation bars */
    const byFund = {};
    TX.forEach(t => { byFund[t.fund] = (byFund[t.fund] || 0) + t.amount; });
    const fundBars = Object.entries(byFund).sort((a, b) => b[1] - a[1]).slice(0, 8);
    const maxFund = Math.max(...fundBars.map(f => f[1]));
    document.getElementById('ovFundBars').innerHTML = fundBars.map((f, i) => {
      const fundMeta = B.getFund(f[0]);
      const cls = ['','indigo','blue','gold','rose','',''][i] || '';
      return `
        <div class="bar-row" style="grid-template-columns: 220px 1fr 120px">
          <div>
            <div class="cell-strong" style="font-size:13px">${f[0]}</div>
            <div class="f-sm text-mute"><span class="risk-pill ${fundMeta?.risk || 'LOW'}">${fundMeta?.risk || ''}</span></div>
          </div>
          <div class="bar-track"><div class="bar-fill ${cls}" style="width:${(f[1]/maxFund*100).toFixed(1)}%"></div></div>
          <div class="bar-value">${B.fmtBDT(f[1])}<br/><span class="f-sm text-mute">${(f[1]/totalAUM*100).toFixed(1)}% of AUM</span></div>
        </div>`;
    }).join('');

    /* Top investors */
    document.getElementById('ovTopTbl').querySelector('tbody').innerHTML =
      INVESTORS.slice(0, 8).map(i => `
        <tr class="clickable" data-cid="${i.customerId}">
          <td>
            <div class="investor-cell">
              <div class="row-avatar" style="background:${avatarBg(i.customerId)}">${initials(i.name)}</div>
              <div class="investor-meta"><div class="name">${i.name}</div><div class="id">${i.customerId} · ${i.gender}${i.age ? ' · ' + i.age : ''}</div></div>
            </div>
          </td>
          <td class="num cell-strong">${B.fmtBDT(i.totalInvested, { compact: true })}</td>
          <td class="num">${i.txCount}</td>
          <td>${i.lumpsumCount && i.sipCount ? '<span class="type-tag LUMPSUM">L</span> <span class="type-tag SIP">S</span>'
                : i.lumpsumCount ? '<span class="type-tag LUMPSUM">LUMPSUM</span>'
                : '<span class="type-tag SIP">SIP</span>'}</td>
        </tr>`).join('');

    /* Recent activity */
    const recent = [...TX].sort((a, b) => b.date - a.date).slice(0, 10);
    document.getElementById('ovRecentTbl').querySelector('tbody').innerHTML = recent.map(t => `
      <tr><td class="cell-mute">${B.fmtDate(t.date)}</td>
          <td><span class="cell-strong">${t.name}</span><br/><span class="f-sm text-mute">${t.customerId}</span></td>
          <td>${t.fund}</td>
          <td><span class="type-tag ${t.type}">${t.type}</span></td>
          <td class="num cell-strong">${B.fmtBDT(t.amount)}</td></tr>`).join('');

    /* LUMPSUM vs SIP donut */
    mountChart('chOvType', {
      type: 'doughnut',
      data: {
        labels: ['LUMPSUM', 'SIP'],
        datasets: [{
          data: [lumpAmt, sipAmt],
          backgroundColor: [COLOR.blue, COLOR.teal],
          borderColor: 'rgba(255,255,255,0.04)',
          borderWidth: 2,
          cutout: '60%'
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: 'bottom', labels: { boxWidth: 10, padding: 14 } },
          tooltip: {
            callbacks: { label: ctx => `${ctx.label}: ${B.fmtBDT(ctx.raw)} (${(ctx.raw/totalAUM*100).toFixed(1)}%)` }
          }
        }
      }
    });
  }

  /* =================================================================
     INVESTORS
     ================================================================= */
  let invFilters = { gender: '', risk: '', type: '', sort: 'aum', search: '' };

  function renderInvestors() {
    const totalAUM = INVESTORS.reduce((s, i) => s + i.totalInvested, 0);
    const hni = INVESTORS.filter(i => i.totalInvested >= 100000).length;
    const sipOnly = INVESTORS.filter(i => i.sipCount && !i.lumpsumCount).length;
    const mixed = INVESTORS.filter(i => i.sipCount && i.lumpsumCount).length;

    document.getElementById('invKpis').innerHTML = [
      kpiCard({ label: 'Active investors', value: INVESTORS.length, sub: 'Running LUMPSUM / SIP', icon: ICON.people }),
      kpiCard({ label: 'High-net-worth (≥1L)', value: hni, sub: `${(hni/INVESTORS.length*100).toFixed(0)}% of book`, delta: 'PRIORITY', deltaType: 'up', icon: ICON.star }),
      kpiCard({ label: 'SIP-only investors', value: sipOnly, sub: 'Recurring commitments', icon: ICON.pulse }),
      kpiCard({ label: 'Mixed-style investors', value: mixed, sub: 'Both LUMPSUM &amp; SIP', icon: ICON.layers })
    ].join('');

    /* Filters event bindings — bind once */
    if (!renderInvestors._bound) {
      document.getElementById('invFilterGender').addEventListener('change', e => { invFilters.gender = e.target.value; drawInvestorTable(); });
      document.getElementById('invFilterRisk').addEventListener('change', e => { invFilters.risk = e.target.value; drawInvestorTable(); });
      document.getElementById('invFilterType').addEventListener('change', e => { invFilters.type = e.target.value; drawInvestorTable(); });
      document.getElementById('invSort').addEventListener('change', e => { invFilters.sort = e.target.value; drawInvestorTable(); });
      renderInvestors._bound = true;
    }
    drawInvestorTable();
  }

  function drawInvestorTable() {
    let rows = INVESTORS.slice();
    if (invFilters.gender) rows = rows.filter(i => i.gender === invFilters.gender);
    if (invFilters.risk)   rows = rows.filter(i => i.risks.includes(invFilters.risk));
    if (invFilters.type === 'LUMPSUM') rows = rows.filter(i => i.lumpsumCount && !i.sipCount);
    if (invFilters.type === 'SIP')     rows = rows.filter(i => i.sipCount && !i.lumpsumCount);
    if (invFilters.type === 'BOTH')    rows = rows.filter(i => i.sipCount && i.lumpsumCount);
    if (invFilters.search) {
      const q = invFilters.search.toLowerCase();
      rows = rows.filter(i =>
        i.name.toLowerCase().includes(q) ||
        i.customerId.toLowerCase().includes(q) ||
        i.funds.some(f => f.toLowerCase().includes(q))
      );
    }
    switch (invFilters.sort) {
      case 'tx':     rows.sort((a, b) => b.txCount - a.txCount); break;
      case 'recent': rows.sort((a, b) => b.lastInvest - a.lastInvest); break;
      case 'name':   rows.sort((a, b) => a.name.localeCompare(b.name)); break;
      default:       rows.sort((a, b) => b.totalInvested - a.totalInvested);
    }
    document.getElementById('invCountLabel').textContent = `${rows.length} investors · AUM ${B.fmtBDT(rows.reduce((s,i)=>s+i.totalInvested,0), { compact: true })}`;
    document.getElementById('invTbl').querySelector('tbody').innerHTML = rows.map(i => `
      <tr class="clickable" data-cid="${i.customerId}">
        <td>
          <div class="investor-cell">
            <div class="row-avatar" style="background:${avatarBg(i.customerId)}">${initials(i.name)}</div>
            <div class="investor-meta"><div class="name">${i.name}</div><div class="id">${i.customerId} · ${i.gender || '—'}</div></div>
          </div>
        </td>
        <td>${i.age ?? '<span class="cell-mute">—</span>'}</td>
        <td>${i.region.city}<br/><span class="f-sm text-mute">${i.region.area}</span></td>
        <td>${i.funds.length}<br/><span class="f-sm text-mute">${i.primaryFund.length > 22 ? i.primaryFund.slice(0,20)+'…' : i.primaryFund}</span></td>
        <td>${i.lumpsumCount && i.sipCount ? '<span class="type-tag LUMPSUM">L</span> <span class="type-tag SIP">S</span>'
              : i.lumpsumCount ? '<span class="type-tag LUMPSUM">LUMPSUM</span>'
              : '<span class="type-tag SIP">SIP</span>'}</td>
        <td>${i.risks.map(r => `<span class="risk-pill ${r}">${r}</span>`).join(' ')}</td>
        <td class="num cell-strong">${B.fmtBDT(i.totalInvested)}</td>
        <td class="num">${B.fmtBDT(i.avgTicket, { compact: true })}</td>
        <td class="num">${i.txCount}</td>
        <td class="cell-mute f-sm">${B.fmtDate(i.firstInvest)}<br/>→ ${B.fmtDate(i.lastInvest)}</td>
      </tr>`).join('') || `<tr><td colspan="10" class="empty">No investors match these filters.</td></tr>`;
  }

  /* =================================================================
     FUNDS
     ================================================================= */
  function renderFunds() {
    const fundAgg = {};
    TX.forEach(t => {
      if (!fundAgg[t.fund]) fundAgg[t.fund] = { fund: t.fund, aum: 0, tx: 0, holders: new Set(), lumpsum: 0, sip: 0 };
      const a = fundAgg[t.fund];
      a.aum += t.amount; a.tx += 1; a.holders.add(t.customerId);
      if (t.type === 'LUMPSUM') a.lumpsum += t.amount;
      if (t.type === 'SIP')     a.sip     += t.amount;
    });
    const fundsArr = Object.values(fundAgg).map(f => ({ ...f, holders: f.holders.size, meta: B.getFund(f.fund) })).sort((a, b) => b.aum - a.aum);
    const totalAUM = TX.reduce((s, t) => s + t.amount, 0);

    /* KPIs */
    const topFund = fundsArr[0];
    const concentration = (topFund.aum / totalAUM) * 100;
    const avgFundAum = totalAUM / fundsArr.length;
    const sharia = fundsArr.find(f => /shariah/i.test(f.fund));
    document.getElementById('fundKpis').innerHTML = [
      kpiCard({ label: 'Active funds', value: fundsArr.length, sub: 'Of 11 available', icon: ICON.fund }),
      kpiCard({ label: 'Top fund concentration', value: concentration.toFixed(1) + '%', sub: topFund.fund, delta: 'WATCH', deltaType: concentration > 35 ? 'down' : 'neutral', icon: ICON.target }),
      kpiCard({ label: 'Avg AUM per fund', value: B.fmtBDT(avgFundAum, { compact: true }), sub: 'Capital per fund', icon: ICON.aum }),
      kpiCard({ label: 'Shariah-compliant AUM', value: sharia ? B.fmtBDT(sharia.aum, { compact: true }) : '৳0', sub: sharia ? sharia.fund : 'No Shariah holdings', icon: ICON.star })
    ].join('');

    /* Institutional partners grid */
    const amcAgg = {};
    fundsArr.forEach(f => {
      const k = f.meta?.amc;
      if (!k) return;
      if (!amcAgg[k]) amcAgg[k] = { key: k, aum: 0, funds: 0, tx: 0, holders: new Set() };
      amcAgg[k].aum += f.aum;
      amcAgg[k].funds += 1;
      amcAgg[k].tx += f.tx;
    });
    /* Tally holders per AMC properly across investors */
    TX.forEach(t => {
      const fmeta = B.getFund(t.fund);
      if (!fmeta || !fmeta.amc) return;
      if (amcAgg[fmeta.amc]) amcAgg[fmeta.amc].holders.add(t.customerId);
    });
    const partners = Object.values(amcAgg).map(p => ({ ...p, holders: p.holders.size, brand: B.getAMC(p.key) })).sort((a,b)=>b.aum-a.aum);
    document.getElementById('partnersGrid').innerHTML = partners.map(p => {
      const hasWordmark = !!p.brand.logoWordmark;
      return `
      <div class="partner-card ${hasWordmark ? 'with-wordmark' : ''}" style="--partner-glow: ${p.brand.primary}22">
        ${hasWordmark ? amcWordmark(p.key) : amcLogo(p.key, 'xl')}
        <div class="partner-meta">
          ${hasWordmark ? '' : `<div class="name">${p.brand.full}</div>`}
          <div class="full">${p.brand.tagline}</div>
          <div class="partner-stats">
            <div class="stat"><div class="label">AUM</div><div class="val">${B.fmtBDT(p.aum, { compact: true })}</div></div>
            <div class="stat"><div class="label">Funds</div><div class="val">${p.funds}</div></div>
            <div class="stat"><div class="label">Holders</div><div class="val">${p.holders}</div></div>
          </div>
        </div>
      </div>`;
    }).join('');

    /* AUM by fund - horizontal bar */
    const labels = fundsArr.map(f => f.fund);
    const data = fundsArr.map(f => f.aum);
    const colors = fundsArr.map(f => COLOR.risk[f.meta?.risk || 'LOW']);
    mountChart('chFundAUM', {
      type: 'bar',
      data: { labels, datasets: [{ label: 'AUM', data, backgroundColor: colors, borderRadius: 6, barThickness: 14 }] },
      options: {
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          x: { ticks: { callback: v => '৳' + (v/1000).toFixed(0) + 'K' }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { grid: { display: false }, ticks: { font: { size: 10.5 } } }
        },
        plugins: { tooltip: { callbacks: { label: ctx => B.fmtBDT(ctx.raw) } } }
      }
    });

    /* LUMPSUM vs SIP per fund - stacked bar */
    mountChart('chFundType', {
      type: 'bar',
      data: {
        labels: fundsArr.map(f => f.fund),
        datasets: [
          { label: 'LUMPSUM', data: fundsArr.map(f => f.lumpsum), backgroundColor: COLOR.blue, borderRadius: 4, barThickness: 14, stack: 's' },
          { label: 'SIP',     data: fundsArr.map(f => f.sip),     backgroundColor: COLOR.teal,   borderRadius: 4, barThickness: 14, stack: 's' }
        ]
      },
      options: {
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          x: { stacked: true, ticks: { callback: v => '৳' + (v/1000).toFixed(0) + 'K' }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { stacked: true, grid: { display: false }, ticks: { font: { size: 10.5 } } }
        },
        plugins: {
          legend: { display: true, position: 'bottom', labels: { boxWidth: 10, padding: 14 } },
          tooltip: { callbacks: { label: ctx => `${ctx.dataset.label}: ${B.fmtBDT(ctx.raw)}` } }
        }
      }
    });

    /* Fund table */
    document.getElementById('fundTbl').querySelector('tbody').innerHTML = fundsArr.map(f => `
      <tr>
        <td><div class="amc-cell">${amcLogo(f.meta?.amc, 'sm')}<span class="cell-strong" style="margin-left:2px">${f.fund}</span></div></td>
        <td>${amcCell(f.meta?.amc)}</td>
        <td>${f.meta ? `<span class="risk-pill ${f.meta.risk}">${f.meta.risk}</span>` : '—'}</td>
        <td class="num cell-strong">${B.fmtBDT(f.aum)}</td>
        <td class="num">${(f.aum/totalAUM*100).toFixed(1)}%</td>
        <td class="num">${f.holders}</td>
        <td class="num">${f.tx}</td>
        <td class="num">${B.fmtBDT(f.aum/f.tx, { compact: true })}</td>
        <td class="num">${B.fmtBDT(f.lumpsum, { compact: true })}</td>
        <td class="num">${B.fmtBDT(f.sip, { compact: true })}</td>
      </tr>`).join('');
  }

  /* =================================================================
     GEOGRAPHY
     ================================================================= */
  function renderGeography() {
    const codeAgg = {};
    INVESTORS.forEach(i => {
      const k = i.postalCode || 'UNK';
      if (!codeAgg[k]) codeAgg[k] = { postalCode: k, region: i.region, investors: 0, aum: 0, tx: 0 };
      codeAgg[k].investors += 1;
      codeAgg[k].aum += i.totalInvested;
      codeAgg[k].tx += i.txCount;
    });
    const rows = Object.values(codeAgg).sort((a, b) => b.aum - a.aum);
    const knownCount = rows.filter(r => r.postalCode !== 'UNK' && r.postalCode !== 0).reduce((s, r) => s + r.investors, 0);
    const unknownRow = rows.find(r => r.postalCode === 0 || r.postalCode === 'UNK');
    const totalAUM = rows.reduce((s, r) => s + r.aum, 0);

    document.getElementById('geoKpis').innerHTML = [
      kpiCard({ label: 'Postal codes covered', value: rows.filter(r => r.postalCode !== 'UNK' && r.postalCode !== 0).length, sub: 'Distinct delivery areas', icon: ICON.globe }),
      kpiCard({ label: 'Investors with PC captured', value: knownCount + ' / ' + INVESTORS.length, sub: `${(knownCount/INVESTORS.length*100).toFixed(0)}% data coverage`, delta: knownCount/INVESTORS.length < 0.5 ? 'GAP' : 'OK', deltaType: knownCount/INVESTORS.length < 0.5 ? 'down' : 'up', icon: ICON.target }),
      kpiCard({ label: 'Divisions reached', value: new Set(rows.filter(r => r.postalCode !== 'UNK' && r.postalCode !== 0).map(r => r.region.division)).size, sub: 'Of 8 BD divisions', icon: ICON.layers }),
      kpiCard({ label: 'Capital from known PC', value: B.fmtBDT(rows.filter(r => r.postalCode !== 'UNK' && r.postalCode !== 0).reduce((s, r) => s + r.aum, 0), { compact: true }), sub: 'Traceable inflow', icon: ICON.aum })
    ].join('');

    /* Bangladesh choropleth */
    const divAgg = {};
    rows.forEach(r => {
      const k = r.region.division;
      if (!divAgg[k]) divAgg[k] = { aum: 0, investors: 0 };
      divAgg[k].aum += r.aum;
      divAgg[k].investors += r.investors;
    });
    renderBangladeshMap(divAgg);

    /* City bars */
    const cityAgg = {};
    INVESTORS.forEach(i => {
      const k = i.region.city;
      cityAgg[k] = (cityAgg[k] || 0) + 1;
    });
    const cityArr = Object.entries(cityAgg).sort((a, b) => b[1] - a[1]);
    const maxC = Math.max(...cityArr.map(c => c[1]));
    document.getElementById('geoCityBars').innerHTML = cityArr.map(([city, cnt], i) => `
      <div class="bar-row" style="grid-template-columns: 120px 1fr 50px">
        <div class="cell-strong">${city}</div>
        <div class="bar-track"><div class="bar-fill ${['','indigo','gold','blue'][i] || ''}" style="width:${(cnt/maxC*100).toFixed(0)}%"></div></div>
        <div class="bar-value">${cnt}</div>
      </div>`).join('');

    /* Region detail table */
    document.getElementById('geoTbl').querySelector('tbody').innerHTML = rows.map(r => `
      <tr>
        <td class="cell-strong">${r.postalCode === 0 || r.postalCode === 'UNK' ? '<span class="cell-mute">Missing</span>' : r.postalCode}</td>
        <td>${r.region.area}</td>
        <td>${r.region.city}</td>
        <td>${r.region.division}</td>
        <td class="num cell-strong">${r.investors}</td>
        <td class="num">${B.fmtBDT(r.aum, { compact: true })}</td>
        <td class="num">${B.fmtBDT(r.aum/r.tx, { compact: true })}</td>
      </tr>`).join('');

    document.getElementById('geoNote').innerHTML = `<span class="chip gold">●  Data quality</span> <span style="margin-left:8px;color:var(--text-2)">${unknownRow ? unknownRow.investors : 0} of ${INVESTORS.length} investors have no postal code captured. Mandate postal code at onboarding to unlock granular catchment analytics.</span>`;
  }

  /* =================================================================
     BANGLADESH CHOROPLETH
     ================================================================= */
  function renderBangladeshMap(divAgg) {
    const svg = document.getElementById('bdMap');
    const tt  = document.getElementById('bdTooltip');
    if (!svg) return;

    const divs = B.BD_DIVISIONS;
    const knownDivs = divs.map(d => d.id);

    /* Max value drives the color scale */
    const aums = knownDivs.map(id => (divAgg[id]?.aum || 0));
    const maxAum = Math.max(1, ...aums);

    /* Build SVG */
    const paths = divs.map(d => {
      const stats = divAgg[d.id] || { aum: 0, investors: 0 };
      const intensity = stats.aum / maxAum;
      const fill = stats.aum > 0
        ? `rgba(255,122,26,${(0.18 + intensity * 0.78).toFixed(3)})`
        : 'rgba(255,255,255,0.045)';
      return `<path class="division" id="div-${d.id}" data-id="${d.id}"
                 d="${d.d}" style="fill:${fill}"></path>`;
    }).join('');

    /* Country outline silhouette behind divisions for a sense of border */
    const countryOutline = `<path class="country-stroke" d="${divs.map(d => d.d).join(' ')}"></path>`;

    /* Labels */
    const labels = divs.map(d => {
      const stats = divAgg[d.id] || { aum: 0, investors: 0 };
      const valTxt = stats.aum > 0 ? B.fmtBDT(stats.aum, { compact: true }) : '';
      return `
        <g pointer-events="none">
          <text class="division-label" x="${d.labelX}" y="${d.labelY}">${d.label}</text>
          ${valTxt ? `<text class="division-value" x="${d.labelX}" y="${d.labelY + 14}">${valTxt}</text>` : ''}
        </g>`;
    }).join('');

    svg.innerHTML = countryOutline + paths + labels;
    /* Stagger reveal */
    [...svg.querySelectorAll('.division')].forEach((p, i) => p.style.setProperty('--i', i));
    [...svg.querySelectorAll('g')].forEach((g, i) => g.style.setProperty('--i', i));

    /* Legend max */
    document.getElementById('bdLegendMax').textContent = B.fmtBDT(maxAum, { compact: true });

    /* Unknown callout */
    const unknown = divAgg['Unknown'];
    const unknownEl = document.getElementById('bdUnknown');
    if (unknown && unknown.investors > 0) {
      document.getElementById('bdUnknownVal').textContent =
        `${unknown.investors} investor${unknown.investors > 1 ? 's' : ''} · ${B.fmtBDT(unknown.aum, { compact: true })}`;
      unknownEl.style.display = 'flex';
    } else {
      unknownEl.style.display = 'none';
    }

    /* Hover behaviour */
    const wrap = document.getElementById('bdMapWrap');
    svg.querySelectorAll('.division').forEach(p => {
      p.addEventListener('mousemove', e => {
        const id = p.dataset.id;
        const stats = divAgg[id] || { aum: 0, investors: 0 };
        const totalAum = Object.values(divAgg).reduce((s, x) => s + x.aum, 0);
        const share = totalAum > 0 ? (stats.aum / totalAum * 100).toFixed(1) : '0.0';
        tt.innerHTML = `
          <div class="tt-title">${id}</div>
          <div class="tt-row"><span>AUM</span><strong>${stats.aum > 0 ? B.fmtBDT(stats.aum) : '—'}</strong></div>
          <div class="tt-row"><span>Investors</span><strong>${stats.investors || 0}</strong></div>
          <div class="tt-row"><span>Share of book</span><strong>${share}%</strong></div>`;
        const wrapRect = wrap.getBoundingClientRect();
        tt.style.left = (e.clientX - wrapRect.left) + 'px';
        tt.style.top  = (e.clientY - wrapRect.top - 8) + 'px';
        tt.classList.add('show');
      });
      p.addEventListener('mouseleave', () => tt.classList.remove('show'));
    });
  }

  /* =================================================================
     DEMOGRAPHICS
     ================================================================= */
  function renderDemographics() {
    const totalAUM = INVESTORS.reduce((s, i) => s + i.totalInvested, 0);
    const ages = INVESTORS.filter(i => i.age).map(i => i.age);
    const avgAge = ages.length ? ages.reduce((a, b) => a + b, 0) / ages.length : null;
    const female = INVESTORS.filter(i => i.gender === 'FEMALE');
    const femaleAUM = female.reduce((s, i) => s + i.totalInvested, 0);

    document.getElementById('demoKpis').innerHTML = [
      kpiCard({ label: 'Female investors', value: `${female.length} / ${INVESTORS.length}`, sub: `${(female.length/INVESTORS.length*100).toFixed(0)}% of book`, icon: ICON.people }),
      kpiCard({ label: 'Female capital share', value: (femaleAUM/totalAUM*100).toFixed(1) + '%', sub: B.fmtBDT(femaleAUM, { compact: true }), delta: female.length ? '↑ engage' : '–', deltaType: 'neutral', icon: ICON.aum }),
      kpiCard({ label: 'Avg investor age', value: avgAge ? Math.round(avgAge) + ' yrs' : '—', sub: `Among ${ages.length} disclosed`, icon: ICON.clock }),
      kpiCard({ label: 'Age data coverage', value: `${ages.length} / ${INVESTORS.length}`, sub: 'Capture pending', delta: ages.length/INVESTORS.length < 0.7 ? 'GAP' : 'OK', deltaType: ages.length/INVESTORS.length < 0.7 ? 'down' : 'up', icon: ICON.target })
    ].join('');

    /* Gender chart */
    const genderCounts = { MALE: 0, FEMALE: 0 };
    INVESTORS.forEach(i => { genderCounts[i.gender] = (genderCounts[i.gender] || 0) + 1; });
    mountChart('chDemoGender', {
      type: 'doughnut',
      data: {
        labels: ['Male', 'Female'],
        datasets: [{
          data: [genderCounts.MALE, genderCounts.FEMALE],
          backgroundColor: [COLOR.gender.MALE, COLOR.gender.FEMALE],
          borderColor: 'rgba(255,255,255,0.04)', borderWidth: 2, cutout: '64%'
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: 'bottom', labels: { boxWidth: 10, padding: 14 } }
        }
      }
    });
    document.getElementById('demoGenderLegend').innerHTML = `
      <div class="bar-row" style="grid-template-columns: 90px 1fr 60px"><div><span style="color:${COLOR.gender.MALE}">●</span> Male</div><div class="bar-track"><div class="bar-fill blue" style="width:${(genderCounts.MALE/INVESTORS.length*100).toFixed(0)}%"></div></div><div class="bar-value">${genderCounts.MALE}</div></div>
      <div class="bar-row" style="grid-template-columns: 90px 1fr 60px"><div><span style="color:${COLOR.gender.FEMALE}">●</span> Female</div><div class="bar-track"><div class="bar-fill indigo" style="width:${(genderCounts.FEMALE/INVESTORS.length*100).toFixed(0)}%"></div></div><div class="bar-value">${genderCounts.FEMALE}</div></div>
    `;

    /* Age brackets */
    const brackets = [
      { label: '18-24', min: 18, max: 24 },
      { label: '25-29', min: 25, max: 29 },
      { label: '30-34', min: 30, max: 34 },
      { label: '35-44', min: 35, max: 44 },
      { label: '45+',   min: 45, max: 200 }
    ];
    const ageCounts = brackets.map(b => ages.filter(a => a >= b.min && a <= b.max).length);
    mountChart('chDemoAge', {
      type: 'bar',
      data: {
        labels: brackets.map(b => b.label),
        datasets: [{ label: 'Investors', data: ageCounts, backgroundColor: COLOR.brand, borderRadius: 6, barThickness: 28 }]
      },
      options: {
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: 'rgba(255,255,255,0.04)' } }, x: { grid: { display: false } } }
      }
    });

    /* Gender vs AUM */
    const aumByGender = { MALE: 0, FEMALE: 0 };
    INVESTORS.forEach(i => { aumByGender[i.gender] = (aumByGender[i.gender] || 0) + i.totalInvested; });
    mountChart('chDemoGenderAum', {
      type: 'doughnut',
      data: {
        labels: ['Male AUM', 'Female AUM'],
        datasets: [{
          data: [aumByGender.MALE, aumByGender.FEMALE],
          backgroundColor: [COLOR.gender.MALE, COLOR.gender.FEMALE],
          borderColor: 'rgba(255,255,255,0.04)', borderWidth: 2, cutout: '64%'
        }]
      },
      options: {
        maintainAspectRatio: false,
        plugins: {
          legend: { display: true, position: 'bottom', labels: { boxWidth: 10, padding: 14 } },
          tooltip: { callbacks: { label: ctx => `${ctx.label}: ${B.fmtBDT(ctx.raw)}` } }
        }
      }
    });

    /* Source / Referrer */
    const srcAgg = {};
    INVESTORS.forEach(i => {
      const k = i.source || '—';
      if (!srcAgg[k]) srcAgg[k] = { source: k, investors: 0, aum: 0, tx: 0 };
      srcAgg[k].investors += 1;
      srcAgg[k].aum += i.totalInvested;
      srcAgg[k].tx += i.txCount;
    });
    const sources = Object.values(srcAgg).sort((a, b) => b.aum - a.aum);
    document.getElementById('demoSourceTbl').querySelector('tbody').innerHTML = sources.map(s => `
      <tr>
        <td class="cell-strong">${s.source}</td>
        <td class="num">${s.investors}</td>
        <td class="num">${s.tx}</td>
        <td class="num cell-strong">${B.fmtBDT(s.aum)}</td>
        <td class="num">${B.fmtBDT(s.aum/s.tx, { compact: true })}</td>
        <td class="num">${(s.aum/totalAUM*100).toFixed(1)}%</td>
      </tr>`).join('');
  }

  /* =================================================================
     BEHAVIOR & SENTIMENT
     ================================================================= */
  function renderBehavior() {
    const lumpOnly = INVESTORS.filter(i => i.lumpsumCount && !i.sipCount).length;
    const sipOnly = INVESTORS.filter(i => i.sipCount && !i.lumpsumCount).length;
    const mixed = INVESTORS.filter(i => i.sipCount && i.lumpsumCount).length;
    const repeaters = INVESTORS.filter(i => i.txCount > 1).length;
    const diversified = INVESTORS.filter(i => i.funds.length >= 3).length;
    const fbCount = TX.filter(t => t.feedback).length;
    const fbCoverage = fbCount / TX.length * 100;

    /* sentiment score: VVery Satisfy=2, Satisfy=1, Normal=0, Bad=-1, Very Bad=-2 */
    const sentMap = { 'Very Satisfy': 2, 'Satisfy': 1, 'Normal': 0, 'Bad': -1, 'Very Bad': -2 };
    const sentVals = TX.filter(t => t.feedback).map(t => sentMap[t.feedback] ?? 0);
    const netSent = sentVals.length ? (sentVals.reduce((a, b) => a + b, 0) / sentVals.length).toFixed(2) : '—';

    document.getElementById('behKpis').innerHTML = [
      kpiCard({ label: 'SIP commitment rate', value: ((sipOnly + mixed)/INVESTORS.length*100).toFixed(0) + '%', sub: `${sipOnly + mixed} of ${INVESTORS.length} run a SIP`, delta: 'STRONG', deltaType: 'up', icon: ICON.pulse }),
      kpiCard({ label: 'Repeat investors', value: repeaters, sub: `${(repeaters/INVESTORS.length*100).toFixed(0)}% returned to add capital`, icon: ICON.arrowUp }),
      kpiCard({ label: 'Diversified holders', value: diversified, sub: '3+ funds in portfolio', icon: ICON.layers }),
      kpiCard({ label: 'Net sentiment score', value: netSent, sub: `From ${fbCount} feedback (${fbCoverage.toFixed(0)}% capture)`, delta: fbCoverage < 30 ? 'LOW COVERAGE' : 'OK', deltaType: fbCoverage < 30 ? 'down' : 'up', icon: ICON.star })
    ].join('');

    /* Style segments stacked bar */
    mountChart('chBehStyle', {
      type: 'bar',
      data: {
        labels: ['Contribution style'],
        datasets: [
          { label: 'LUMPSUM only', data: [lumpOnly], backgroundColor: COLOR.blue,    borderRadius: 8, barThickness: 60, stack: 's' },
          { label: 'Mixed',        data: [mixed],    backgroundColor: COLOR.gold,    borderRadius: 8, barThickness: 60, stack: 's' },
          { label: 'SIP only',     data: [sipOnly],  backgroundColor: COLOR.teal,    borderRadius: 8, barThickness: 60, stack: 's' }
        ]
      },
      options: {
        maintainAspectRatio: false,
        indexAxis: 'y',
        scales: {
          x: { stacked: true, beginAtZero: true, ticks: { stepSize: 2 }, grid: { color: 'rgba(255,255,255,0.04)' } },
          y: { stacked: true, grid: { display: false } }
        },
        plugins: { legend: { display: true, position: 'bottom', labels: { boxWidth: 10, padding: 14 } } }
      }
    });

    /* Diversification histogram */
    const buckets = { '1': 0, '2': 0, '3-4': 0, '5+': 0 };
    INVESTORS.forEach(i => {
      const n = i.funds.length;
      if (n === 1) buckets['1']++;
      else if (n === 2) buckets['2']++;
      else if (n <= 4) buckets['3-4']++;
      else buckets['5+']++;
    });
    mountChart('chBehDiv', {
      type: 'bar',
      data: {
        labels: Object.keys(buckets),
        datasets: [{
          label: 'Investors',
          data: Object.values(buckets),
          backgroundColor: [COLOR.rose, COLOR.gold, COLOR.teal, COLOR.brand],
          borderRadius: 8,
          barThickness: 36
        }]
      },
      options: {
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: 'rgba(255,255,255,0.04)' } }, x: { grid: { display: false }, title: { display: true, text: 'Funds held', color: '#6B7395', font: { size: 11 } } } }
      }
    });

    /* Sentiment chart */
    const sentBuckets = { 'Very Satisfy': 0, 'Satisfy': 0, 'Normal': 0, 'Bad': 0, 'Very Bad': 0 };
    TX.forEach(t => { if (t.feedback && sentBuckets[t.feedback] != null) sentBuckets[t.feedback] += 1; });
    document.getElementById('behSentCoverage').textContent = `${fbCount} of ${TX.length} captured (${fbCoverage.toFixed(0)}%)`;
    mountChart('chBehSent', {
      type: 'bar',
      data: {
        labels: Object.keys(sentBuckets),
        datasets: [{
          label: 'Feedback',
          data: Object.values(sentBuckets),
          backgroundColor: [COLOR.brand, COLOR.teal, COLOR.gold, '#FF9AA4', COLOR.rose],
          borderRadius: 6,
          barThickness: 24
        }]
      },
      options: {
        maintainAspectRatio: false,
        scales: { y: { beginAtZero: true, ticks: { stepSize: 1 }, grid: { color: 'rgba(255,255,255,0.04)' } }, x: { grid: { display: false } } }
      }
    });
    document.getElementById('behSentLegend').innerHTML = Object.entries(sentBuckets).map(([k, v]) => `
      <div class="bar-row" style="grid-template-columns: 110px 1fr 50px">
        <div>${k}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${fbCount?(v/fbCount*100).toFixed(0):0}%"></div></div>
        <div class="bar-value">${v}</div>
      </div>`).join('');

    /* Repeat behavior table */
    const repeatRows = INVESTORS.filter(i => i.txCount > 1).map(i => {
      const span = Math.round(i.lastInvest - i.firstInvest);
      const cadence = span / (i.txCount - 1);
      return { ...i, span, cadence };
    }).sort((a, b) => b.txCount - a.txCount).slice(0, 12);
    document.getElementById('behRepeatTbl').querySelector('tbody').innerHTML = repeatRows.map(i => `
      <tr class="clickable" data-cid="${i.customerId}">
        <td><div class="investor-cell">
          <div class="row-avatar" style="background:${avatarBg(i.customerId)}">${initials(i.name)}</div>
          <div class="investor-meta"><div class="name">${i.name}</div><div class="id">${i.customerId}</div></div>
        </div></td>
        <td class="num cell-strong">${i.txCount}</td>
        <td class="num">${i.span}</td>
        <td class="num">${i.cadence.toFixed(0)}d</td>
      </tr>`).join('');

    /* Behavioral signals */
    const top = INVESTORS[0];
    const sipFunds = new Set(TX.filter(t => t.type === 'SIP').map(t => t.fund));
    const lumpFunds = new Set(TX.filter(t => t.type === 'LUMPSUM').map(t => t.fund));
    const onlyLump = [...lumpFunds].filter(f => !sipFunds.has(f));

    document.getElementById('behSignals').innerHTML = [
      signal('🏆', 'Capital is concentrated', `${top.name} (${top.customerId}) alone represents ${(top.totalInvested/TX.reduce((s,t)=>s+t.amount,0)*100).toFixed(0)}% of total AUM with ${top.txCount} contributions across ${top.funds.length} funds. Anchor account — protect with white-glove service.`),
      signal('🌱', 'SIP funnel is healthy', `${sipOnly + mixed} of ${INVESTORS.length} investors (${((sipOnly+mixed)/INVESTORS.length*100).toFixed(0)}%) run a SIP. Continue converting LUMPSUM-only customers into SIPs to lock in long-term commitments.`),
      signal('🧭', 'Diversification opportunity', `${INVESTORS.filter(i=>i.funds.length===1).length} investors are concentrated in a single fund. Recommend a "Stable Return Fund" cross-sell for HIGH-only holders to reduce risk.`),
      signal('📍', 'Geographic data is sparse', `Only ${INVESTORS.filter(i=>i.postalCode).length} investors have a postal code on file. Mandating capture at onboarding will unlock geographic targeting.`),
      signal('💬', 'Sentiment capture is low', `Only ${fbCoverage.toFixed(0)}% of contributions have feedback recorded. A post-contribution NPS prompt would raise this to >70%.`),
      onlyLump.length ? signal('🎯', 'SIP gap in funds', `${onlyLump.length} funds (${onlyLump.slice(0,2).join(', ')}${onlyLump.length>2?'…':''}) only receive LUMPSUM contributions. Position these as SIP-eligible to build recurring inflows.`) : ''
    ].filter(Boolean).join('');
  }

  function signal(emoji, title, body) {
    return `
      <div class="bar-row" style="grid-template-columns: 36px 1fr; padding: 12px 0; border-bottom: 1px solid var(--border-1)">
        <div style="font-size:22px">${emoji}</div>
        <div><div class="cell-strong" style="margin-bottom:2px">${title}</div><div class="f-sm text-mute">${body}</div></div>
      </div>`;
  }

  /* =================================================================
     PIPELINE
     ================================================================= */
  function renderPipeline() {
    const today = 46175; /* approx 2026-05-23 in Excel serial */
    const totalLeads = LEADS.length;
    const stageAgg = {};
    LEADS.forEach(l => { stageAgg[l.stage] = (stageAgg[l.stage] || 0) + 1; });
    const stages = Object.entries(stageAgg).sort((a, b) => b[1] - a[1]);
    const boDone = LEADS.filter(l => l.stage === 'BO Account Done').length;
    const interested = LEADS.filter(l => l.stage === 'Interested').length;
    const stalled = LEADS.filter(l => (today - l.since) > 60).length;

    document.getElementById('pipeKpis').innerHTML = [
      kpiCard({ label: 'Open leads', value: totalLeads, sub: 'Not yet invested', icon: ICON.people }),
      kpiCard({ label: 'BO accounts ready', value: boDone, sub: 'Conversion-ready', delta: 'PRIORITY', deltaType: 'up', icon: ICON.target }),
      kpiCard({ label: 'Hot leads', value: interested, sub: 'Awaiting documents', icon: ICON.spark }),
      kpiCard({ label: 'Stalled (>60 days)', value: stalled, sub: 'Needs re-engagement', delta: stalled ? 'ACTION' : 'OK', deltaType: stalled ? 'down' : 'up', icon: ICON.clock })
    ].join('');

    const maxStage = Math.max(...stages.map(s => s[1]));
    document.getElementById('pipeStageBars').innerHTML = stages.map(([stage, n], i) => `
      <div class="bar-row" style="grid-template-columns: 200px 1fr 60px">
        <div class="cell-strong">${stage}</div>
        <div class="bar-track"><div class="bar-fill ${['','blue','gold','rose','indigo'][i] || ''}" style="width:${(n/maxStage*100).toFixed(0)}%"></div></div>
        <div class="bar-value">${n}</div>
      </div>`).join('');

    document.getElementById('pipeCountLabel').textContent = `${totalLeads} leads in pipeline`;
    document.getElementById('pipeTbl').querySelector('tbody').innerHTML = LEADS.sort((a, b) => b.since - a.since).map(l => {
      const days = today - l.since;
      const isStalled = days > 60;
      return `
        <tr>
          <td><div class="investor-cell">
            <div class="row-avatar" style="background:${avatarBg(l.name)}">${initials(l.name)}</div>
            <div class="investor-meta"><div class="name">${l.name}</div><div class="id">Lead</div></div>
          </div></td>
          <td class="cell-mute num-tab">${l.phone}</td>
          <td class="cell-mute">${l.source}</td>
          <td><span class="chip ${l.stage === 'BO Account Done' ? 'brand' : l.stage === 'Interested' ? 'gold' : ''}">${l.stage}</span></td>
          <td class="cell-mute">${B.fmtDate(l.since)}</td>
          <td class="num ${isStalled?'text-down':'text-mute'}">${days}d</td>
        </tr>`;
    }).join('');
  }

  /* =================================================================
     KYC & DOCUMENTS
     ================================================================= */
  let kycFilter = 'all';
  function renderKYC() {
    /* Build unified roster of investors + leads with doc folder data */
    const roster = [
      ...INVESTORS.map(i => ({
        kind: 'investor',
        id: i.customerId,
        name: i.name,
        meta: `${i.gender || '—'}${i.age ? ' · ' + i.age + 'y' : ''} · ${i.region.city}`,
        docs: B.getInvestorDocs(i.customerId),
        ref: i
      })),
      ...LEADS.filter(l => l.folder).map(l => ({
        kind: 'lead',
        id: l.name,
        name: l.name,
        meta: `Lead · ${l.stage}`,
        docs: B.getLeadDocs(l),
        ref: l
      }))
    ];

    const haveDocs = roster.filter(r => r.docs);
    const totalFiles = haveDocs.reduce((s, r) => s + r.docs.files.length, 0);
    const fullyComplete = haveDocs.filter(r => r.docs.completion === 1).length;
    const avgCompletion = haveDocs.length ? haveDocs.reduce((s, r) => s + r.docs.completion, 0) / haveDocs.length : 0;
    const noFolder = roster.filter(r => !r.docs).length;

    document.getElementById('kycKpis').innerHTML = [
      kpiCard({ label: 'Document vaults', value: haveDocs.length, sub: `${roster.length} total customers`, icon: ICON.layers }),
      kpiCard({ label: 'Files on file', value: totalFiles, sub: 'Across all vaults', icon: ICON.fund }),
      kpiCard({ label: 'Fully KYC-complete', value: fullyComplete + ' / ' + haveDocs.length, sub: `${(fullyComplete/Math.max(haveDocs.length,1)*100).toFixed(0)}% of vaults`, delta: fullyComplete/haveDocs.length >= 0.6 ? 'OK' : 'WORK', deltaType: fullyComplete/haveDocs.length >= 0.6 ? 'up' : 'down', icon: ICON.target }),
      kpiCard({ label: 'No vault on file', value: noFolder, sub: 'Folder not created', delta: noFolder ? 'GAP' : 'OK', deltaType: noFolder ? 'down' : 'up', icon: ICON.clock })
    ].join('');

    if (!renderKYC._bound) {
      document.getElementById('kycFilter').addEventListener('change', e => { kycFilter = e.target.value; drawKycTable(roster); });
      renderKYC._bound = true;
    }
    drawKycTable(roster);
  }

  function drawKycTable(roster) {
    let rows = roster.slice();
    if (kycFilter === 'investor') rows = rows.filter(r => r.kind === 'investor');
    if (kycFilter === 'lead') rows = rows.filter(r => r.kind === 'lead');
    if (kycFilter === 'complete') rows = rows.filter(r => r.docs && r.docs.completion === 1);
    if (kycFilter === 'incomplete') rows = rows.filter(r => r.docs && r.docs.completion < 1);
    rows.sort((a, b) => (b.docs?.completion || 0) - (a.docs?.completion || 0) || (b.docs?.files.length || 0) - (a.docs?.files.length || 0));

    const tick = (has, required) => has
      ? '<span style="color:var(--brand-1);font-weight:700">●</span>'
      : (required ? '<span style="color:var(--rose);font-weight:700">○</span>' : '<span style="color:var(--text-mute)">—</span>');

    document.getElementById('kycTbl').querySelector('tbody').innerHTML = rows.map(r => {
      const d = r.docs;
      const has = k => d?.tally[k]?.length > 0;
      const required = k => B.KYC_CATEGORIES.find(c => c.key === k).required;
      const pct = d ? Math.round(d.completion * 100) : 0;
      const statusChip = !d
        ? '<span class="chip">No vault</span>'
        : d.completion === 1
          ? '<span class="chip brand">Complete</span>'
          : d.completion >= 0.6
            ? '<span class="chip gold">Partial</span>'
            : '<span class="chip" style="color:var(--rose);border-color:rgba(255,107,122,0.30);background:rgba(255,107,122,0.06)">Action needed</span>';
      const clickAttr = r.kind === 'investor' ? `data-cid="${r.id}"` : '';
      const clickClass = r.kind === 'investor' ? 'clickable' : '';
      return `
        <tr class="${clickClass}" ${clickAttr}>
          <td>
            <div class="investor-cell">
              <div class="row-avatar" style="background:${avatarBg(r.id)}">${initials(r.name)}</div>
              <div class="investor-meta">
                <div class="name">${r.name}</div>
                <div class="id">${r.kind === 'investor' ? r.ref.customerId + ' · ' : ''}${r.meta}</div>
              </div>
            </div>
          </td>
          <td>${statusChip}</td>
          <td class="num">${d ? d.files.length : 0}</td>
          <td>${tick(has('photo'), required('photo'))}</td>
          <td>${tick(has('nid'), required('nid'))}</td>
          <td>${tick(has('signature'), required('signature'))}</td>
          <td>${tick(has('bo'), required('bo'))}</td>
          <td>${tick(has('bank'), required('bank'))}</td>
          <td>${tick(has('tin'), required('tin'))}</td>
          <td>${tick(has('nominee'), required('nominee'))}</td>
          <td>${tick(has('receipt'), required('receipt'))}</td>
          <td class="num" style="min-width:120px">
            <div class="bar-track" style="margin-bottom:4px"><div class="bar-fill ${pct === 100 ? '' : pct >= 60 ? 'gold' : 'rose'}" style="width:${pct}%"></div></div>
            <span class="cell-strong">${pct}%</span>
          </td>
        </tr>`;
    }).join('') || `<tr><td colspan="12" class="empty">No customers match.</td></tr>`;
  }

  /* =================================================================
     INVESTOR DETAIL MODAL
     ================================================================= */
  function openInvestorModal(cid) {
    const inv = INVESTORS.find(i => i.customerId === cid);
    if (!inv) return;
    const head = document.getElementById('modalHead');
    const body = document.getElementById('modalBody');

    head.innerHTML = `
      <div class="investor-cell">
        <div class="row-avatar" style="width:44px;height:44px;font-size:14px;background:${avatarBg(inv.customerId)}">${initials(inv.name)}</div>
        <div class="investor-meta">
          <div class="name" style="font-size:17px">${inv.name}</div>
          <div class="id">${inv.customerId} · ${inv.gender || '—'}${inv.age ? ' · ' + inv.age + 'y' : ''} · ${inv.region.city}</div>
        </div>
      </div>`;

    const txByFund = {};
    inv.transactions.forEach(t => {
      if (!txByFund[t.fund]) txByFund[t.fund] = { amount: 0, count: 0 };
      txByFund[t.fund].amount += t.amount;
      txByFund[t.fund].count += 1;
    });
    const fundRows = Object.entries(txByFund).sort((a, b) => b[1].amount - a[1].amount);

    const docs = B.getInvestorDocs(inv.customerId);

    body.innerHTML = `
      <div class="kpi-grid" style="grid-template-columns: repeat(4,1fr); margin-bottom:18px">
        ${kpiCard({ label: 'AUM', value: B.fmtBDT(inv.totalInvested, { compact: true }), sub: 'Total contributed', icon: ICON.aum })}
        ${kpiCard({ label: 'Transactions', value: inv.txCount, sub: `Across ${inv.funds.length} funds`, icon: ICON.pulse })}
        ${kpiCard({ label: 'Avg ticket', value: B.fmtBDT(inv.avgTicket, { compact: true }), sub: 'Per contribution', icon: ICON.ticket })}
        ${kpiCard({ label: 'SIP / LUMPSUM', value: `${inv.sipCount} / ${inv.lumpsumCount}`, sub: 'Count of each', icon: ICON.layers })}
      </div>

      <div class="section-row"><h4>Contact</h4></div>
      <div class="row c-3" style="margin-bottom:18px">
        <div><div class="f-sm text-mute">Phone</div><div class="cell-strong num-tab">${inv.phone}</div></div>
        <div><div class="f-sm text-mute">Source / Referrer</div><div class="cell-strong">${inv.source}</div></div>
        <div><div class="f-sm text-mute">Region</div><div class="cell-strong">${inv.region.area || '—'}, ${inv.region.city}</div></div>
      </div>

      <div class="section-row">
        <h4>NID profile</h4>
        <button class="btn" id="peToggle" data-cid="${inv.customerId}">
          <svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M3 17.25V21h3.75L18 9.75 14.25 6 3 17.25z M14.25 6L18 2.25 21.75 6 18 9.75 14.25 6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
          Edit
        </button>
      </div>
      <div id="peReadout">${renderProfileReadout(inv)}</div>
      <div id="peForm" style="display:none">${renderProfileForm(inv)}</div>

      <div class="section-row"><h4>Holdings by fund</h4></div>
      <table class="tbl"><thead><tr><th>Fund</th><th>AMC</th><th>Risk</th><th class="num">Amount</th><th class="num">% of AUM</th><th class="num">Tx</th></tr></thead><tbody>
        ${fundRows.map(([f, x]) => {
          const meta = B.getFund(f);
          return `<tr>
            <td><div class="amc-cell">${amcLogo(meta?.amc, 'sm')}<span class="cell-strong" style="margin-left:2px">${f}</span></div></td>
            <td><span class="cell-mute f-sm">${meta ? B.getAMC(meta.amc)?.short || '—' : '—'}</span></td>
            <td>${meta ? `<span class="risk-pill ${meta.risk}">${meta.risk}</span>` : '—'}</td>
            <td class="num cell-strong">${B.fmtBDT(x.amount)}</td>
            <td class="num">${(x.amount/inv.totalInvested*100).toFixed(1)}%</td>
            <td class="num">${x.count}</td>
          </tr>`;
        }).join('')}
      </tbody></table>

      <div class="section-row"><h4>Contribution history</h4></div>
      <table class="tbl">
        <thead><tr><th>Date</th><th>Fund</th><th>Type</th><th class="num">Amount</th><th class="num">NAV</th><th class="num">Units</th><th>Feedback</th></tr></thead>
        <tbody>
          ${inv.transactions.sort((a, b) => b.date - a.date).map(t => {
            const units = (t.nav && t.nav > 0) ? (t.amount / t.nav) : null;
            const tmeta = B.getFund(t.fund);
            return `
            <tr>
              <td class="cell-mute">${B.fmtDate(t.date)}</td>
              <td><div class="amc-cell">${amcLogo(tmeta?.amc, 'sm')}<span style="margin-left:2px">${t.fund}</span></div></td>
              <td><span class="type-tag ${t.type}">${t.type}</span>${t.subType ? ` <span class="chip gold" style="margin-left:4px;padding:1px 6px;font-size:10px">${t.subType}</span>` : ''}</td>
              <td class="num cell-strong">${B.fmtBDT(t.amount)}</td>
              <td class="num">${t.nav ? t.nav.toFixed(3) : '<span class="cell-mute">—</span>'}</td>
              <td class="num">${units != null ? units.toLocaleString('en-IN', {maximumFractionDigits: 2}) : '<span class="cell-mute">—</span>'}</td>
              <td class="cell-mute">${t.feedback || '—'}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>

      ${renderDocsSection(docs)}
    `;

    document.getElementById('modalOverlay').classList.add('open');
    /* Motion: stagger the KPI cards and tick the numbers */
    const modalKpiGrid = document.querySelector('#modalBody .kpi-grid');
    if (modalKpiGrid) {
      modalKpiGrid.classList.add('mg-stagger');
      [...modalKpiGrid.children].forEach((c, i) => c.style.setProperty('--i', i));
    }
    animateBars('#modalBody');
    tickerizeAll(document.getElementById('modalBody'));
    /* NID profile editor wiring */
    wireProfileEditor(inv);
  }

  /* ---------- NID profile editor in modal ----------------------- */
  function renderProfileReadout(inv) {
    const p = B.getInvestorProfile(inv.customerId);
    const f = (label, val) => `
      <div class="field">
        <div class="label">${label}</div>
        <div class="val ${val ? '' : 'empty'}">${val || 'Not on file'}</div>
      </div>`;
    const dobStr = p.dob ? new Date(p.dob).toLocaleDateString('en-GB', {day:'2-digit', month:'short', year:'numeric'}) : null;
    const ageStr = p.dob ? (B.ageFromDob(p.dob) + ' yrs') : (inv.age ? inv.age + ' yrs (manual)' : null);
    return `
      <div class="profile-readout">
        ${f('Date of birth', dobStr)}
        ${f('Computed age', ageStr)}
        ${f('District', p.district)}
        ${f('Division', p.division || B.divisionForDistrict(p.district))}
        ${f('Permanent address', p.permanentAddress)}
        ${f('Phone', inv.phone)}
      </div>`;
  }

  function renderProfileForm(inv) {
    const p = B.getInvestorProfile(inv.customerId);
    const districtOpts = B.BD_DISTRICTS_LIST.map(d => `<option value="${d}">`).join('');
    const divisionOpts = B.BD_DIVISIONS_LIST.map(d => `<option value="${d}" ${p.division === d ? 'selected' : ''}>${d}</option>`).join('');
    return `
      <div class="profile-editor">
        <div class="pe-row">
          <div>
            <label>Date of birth</label>
            <input type="date" id="peDob" value="${p.dob || ''}" max="2026-05-23"/>
          </div>
          <div>
            <label>Age (computed from DOB)</label>
            <input type="text" id="peAgeOut" readonly value="${p.dob ? B.ageFromDob(p.dob) + ' yrs' : '—'}"/>
          </div>
        </div>
        <div class="pe-row full">
          <div>
            <label>Permanent address (NID)</label>
            <input type="text" id="pePerm" placeholder="House 12, Road 5, Dhanmondi" value="${p.permanentAddress || ''}"/>
          </div>
        </div>
        <div class="pe-row">
          <div>
            <label>District</label>
            <input type="text" id="peDistrict" list="bdDistricts" placeholder="e.g. Dhaka" value="${p.district || ''}"/>
            <datalist id="bdDistricts">${districtOpts}</datalist>
          </div>
          <div>
            <label>Division</label>
            <select id="peDivision">
              <option value="">(Auto-detect from district)</option>
              ${divisionOpts}
            </select>
          </div>
        </div>
        <div class="pe-actions">
          <span class="pe-status" id="peStatus"></span>
          <div style="display:flex;gap:8px">
            <button class="btn" id="peCancel">Cancel</button>
            <button class="btn btn-primary" id="peSave">Save profile</button>
          </div>
        </div>
      </div>`;
  }

  function wireProfileEditor(inv) {
    const toggle = document.getElementById('peToggle');
    const readout = document.getElementById('peReadout');
    const form    = document.getElementById('peForm');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
      const editing = form.style.display === 'block';
      if (editing) {
        form.style.display = 'none';
        readout.style.display = 'block';
        toggle.innerHTML = `<svg viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M3 17.25V21h3.75L18 9.75 14.25 6 3 17.25z M14.25 6L18 2.25 21.75 6 18 9.75 14.25 6z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg> Edit`;
      } else {
        form.style.display = 'block';
        readout.style.display = 'none';
        toggle.innerHTML = `Close`;
        bindFormHandlers(inv);
      }
    });
  }

  function bindFormHandlers(inv) {
    const dobInput      = document.getElementById('peDob');
    const ageOut        = document.getElementById('peAgeOut');
    const districtInput = document.getElementById('peDistrict');
    const divisionSel   = document.getElementById('peDivision');
    const permInput     = document.getElementById('pePerm');
    const saveBtn       = document.getElementById('peSave');
    const cancelBtn     = document.getElementById('peCancel');
    const status        = document.getElementById('peStatus');

    /* Live age calc as user types DOB */
    dobInput.addEventListener('input', () => {
      const age = B.ageFromDob(dobInput.value);
      ageOut.value = age != null ? age + ' yrs' : '—';
    });

    /* Auto-fill division when district changes */
    districtInput.addEventListener('change', () => {
      const div = B.divisionForDistrict(districtInput.value);
      if (div) divisionSel.value = div;
    });

    cancelBtn.addEventListener('click', () => {
      document.getElementById('peToggle').click();
    });

    saveBtn.addEventListener('click', () => {
      const profile = {
        dob: dobInput.value || null,
        district: districtInput.value.trim() || null,
        division: divisionSel.value || B.divisionForDistrict(districtInput.value) || null,
        permanentAddress: permInput.value.trim() || null
      };
      B.saveProfileOverride(inv.customerId, profile);
      status.textContent = '✓ Saved locally';
      status.className = 'pe-status saved';
      /* Rebuild the investor list and refresh visible UI */
      INVESTORS.length = 0;
      B.buildInvestors().forEach(i => INVESTORS.push(i));
      const updated = INVESTORS.find(i => i.customerId === inv.customerId);
      document.getElementById('peReadout').innerHTML = renderProfileReadout(updated);
      setTimeout(() => { status.textContent = ''; status.className = 'pe-status'; }, 2400);
      /* If user navigates away the map / demographics will already see fresh data */
    });
  }

  function renderDocsSection(docs) {
    if (!docs) return `
      <div class="section-row"><h4>Documents</h4></div>
      <div class="empty" style="text-align:left">No document folder linked for this customer. Place files under <code style="color:var(--brand-1)">/Customer/&lt;Name&gt;/</code> to attach.</div>`;

    const catRows = B.KYC_CATEGORIES.map(c => {
      const files = docs.tally[c.key];
      const has = files.length > 0;
      const links = files.map(f => `<a href="${B.docUrl(docs.folder, f)}" target="_blank" class="chip" style="text-decoration:none;margin:2px">${c.icon} ${f.split('/').pop()}</a>`).join(' ');
      return `
        <div class="bar-row" style="grid-template-columns: 22px 140px 1fr 70px">
          <div style="font-size:16px">${c.icon}</div>
          <div><div class="cell-strong">${c.label}</div>${c.required ? '<div class="f-sm text-mute">Required</div>' : '<div class="f-sm text-mute">Optional</div>'}</div>
          <div>${has ? links : '<span class="cell-mute f-sm">— not on file</span>'}</div>
          <div class="bar-value">${has ? `<span class="kpi-delta up">✓ ${files.length}</span>` : `<span class="kpi-delta ${c.required ? 'down' : 'neutral'}">${c.required ? 'MISSING' : '—'}</span>`}</div>
        </div>`;
    }).join('');

    const pct = Math.round(docs.completion * 100);
    return `
      <div class="section-row">
        <h4>Documents <span style="color:var(--text-3);margin-left:6px">· ${docs.files.length} files in vault</span></h4>
        <span class="chip ${pct === 100 ? 'brand' : pct >= 60 ? 'gold' : ''}">${pct}% KYC complete · ${docs.requiredPresent}/${docs.requiredTotal} required</span>
      </div>
      ${catRows}
      <div class="f-sm text-mute mt-12">Click any chip to open the file in a new tab.</div>
    `;
  }
  function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

  /* =================================================================
     EVENT BINDINGS / INIT
     ================================================================= */
  document.querySelectorAll('.nav-item').forEach(n => {
    n.addEventListener('click', () => setRoute(n.dataset.route));
  });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  document.getElementById('modalOverlay').addEventListener('click', e => {
    if (e.target.id === 'modalOverlay') closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* Delegate clicks on any [data-cid] row → open modal */
  document.getElementById('main').addEventListener('click', e => {
    const tr = e.target.closest('[data-cid]');
    if (tr) openInvestorModal(tr.dataset.cid);
  });

  /* Global search → routes to investors with filter */
  document.getElementById('globalSearch').addEventListener('input', e => {
    invFilters.search = e.target.value;
    if (currentRoute !== 'investors') setRoute('investors');
    else drawInvestorTable();
  });

  /* Set nav badges */
  document.getElementById('navInvCount').textContent = INVESTORS.length;
  document.getElementById('navPipeCount').textContent = LEADS.length;
  document.getElementById('navKycCount').textContent = Object.keys(B.FOLDER_DOCS).length;

  /* Boot */
  initTheme();
  setRoute('overview');
})();
