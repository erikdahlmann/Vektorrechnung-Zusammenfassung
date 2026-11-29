        // ================= Raum: drehbare 3D-Zeichnungen (Canvas, Parallelprojektion) =================
        // Eine Szene beschreibt, was gezeichnet wird. bau(z) liefert eine Liste von Objekten.
        // Jedes Objekt kann mit "ab: k" erst in Schritt k erscheinen; im aktuellen Schritt wird es gezeichnet (animiert).
        const RF = {
            x1: '#c4452f', x2: '#3d8f6f', x3: '#3f6fae',
            tinte: '#2b2b33', grau: '#6f6b78', linie: '#e6e1d6',
            rot: '#e2653f', blau: '#3f6fae', gruen: '#3d8f6f', gelb: '#e0a21b', lila: '#8a4f9e', sand: '#b07a2a'
        };
        const RAEUME = new Set();
        const sanft = t => 1 - Math.pow(1 - t, 3);
        const v3 = {
            add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
            sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
            mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
            dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
            kreuz: (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]],
            len: a => Math.hypot(a[0], a[1], a[2]),
            ein: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
            lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
        };

        class Raum {
            constructor(canvas, szene) {
                this.c = canvas; this.s = szene; this.ctx = canvas.getContext('2d');
                const a = szene.ansicht || {};
                this.az0 = (a.az ?? -38) * Math.PI / 180; this.el0 = (a.el ?? 22) * Math.PI / 180;
                this.az = this.az0; this.el = this.el0;
                this.schritt = szene.schritte ? (szene.start ?? 0) + 1 : 99;
                this.t = 1; this.tStart = 0; this.werte = {};
                (szene.regler || []).forEach(r => this.werte[r.id] = r.wert);
                const b = szene.bereich || [-1, 5];
                this.box = Array.isArray(b[0]) ? b : [b, b, b];
                this.raf = 0; this.lebt = true;
                RAEUME.add(this);
                this.aufbauen();
            }
            aufbauen() {
                const huelle = this.c.parentElement;
                huelle.classList.add('raum-huelle');
                if (!this.s.zweiD) {
                    huelle.insertAdjacentHTML('beforeend',
                        `<button type="button" class="raum-knopf" aria-label="Ansicht zurücksetzen" title="Ansicht zurücksetzen"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg></button>
`);
                    huelle.insertAdjacentHTML('afterend', '<p class="raum-hinweis">Zum Drehen ziehen</p>');
                    huelle.querySelector('.raum-knopf').onclick = () => this.drehen(this.az0, this.el0);
                    this.zieheinrichten();
                }
                if (this.s.regler && this.s.regler.length) {
                    const box = document.createElement('div'); box.className = 'raum-regler';
                    box.innerHTML = this.s.regler.map(r => `<label><span>${r.label}</span><input type="range" min="${r.min}" max="${r.max}" step="${r.schritt || 0.1}" value="${r.wert}" data-id="${r.id}"><output>${this.zahl(r.wert)}</output></label>`).join('');
                    huelle.after(box);
                    this.reglerBox = box;
                    box.querySelectorAll('input').forEach(inp => inp.addEventListener('input', () => {
                        this.werte[inp.dataset.id] = parseFloat(inp.value);
                        inp.nextElementSibling.textContent = this.zahl(parseFloat(inp.value));
                        this.zeichnen();
                    }));
                }
                this.knoepfe();
                this.groesse();
                // Neu messen, sobald sich die Größe ändert (Layout, Schriften, Drehen des Tablets)
                if ('ResizeObserver' in window) {
                    this.ro = new ResizeObserver(() => { const r = this.c.getBoundingClientRect(); if (Math.abs(r.width - this.w) > 1 || Math.abs(r.height - this.h) > 1) { this.w = 0; this.zeichnen(); } });
                    this.ro.observe(this.c);
                }
                // Kurze Einschwenk-Bewegung, sobald die Zeichnung sichtbar wird
                if (!this.s.zweiD && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
                    this.az = this.az0 + 0.5;
                    this.io = new IntersectionObserver(e => { if (e[0].isIntersecting) { this.io.disconnect(); this.drehen(this.az0, this.el0, 1300); } }, { threshold: 0.35 });
                    this.io.observe(this.c);
                }
                this.zeichnen();
            }
            zahl(x) { return (Math.round(x * 100) / 100).toLocaleString('de-DE'); }
            knoepfe() {
                const k = this.s.knoepfe; if (!k) return;
                const alt = document.getElementById(k.weiter);
                if (alt) {
                    // Alte Knopfreihe aus dem Kapiteltext durch die einheitliche Leiste ersetzen
                    const reihe = alt.parentElement;
                    [k.zurueck, k.weiter, k.anzeige].forEach(id => { const el = id && document.getElementById(id); if (el) el.removeAttribute('id'); });
                    reihe.style.display = 'none';
                }
                {
                    // Keine Knöpfe im Kapiteltext: eigene Schrittleiste unter die Zeichnung setzen
                    const leiste = document.createElement('div'); leiste.className = 'raum-schritte';
                    k.anzeige = k.anzeige || k.weiter + '_anz';
                    leiste.innerHTML = `<button type="button" id="${k.zurueck}" class="btn-ghost">Zurück</button><span id="${k.anzeige}"></span><button type="button" id="${k.weiter}" class="btn-accent">Weiter</button>`;
                    this.c.parentElement.after(leiste);
                }
                const zur = document.getElementById(k.zurueck), wei = document.getElementById(k.weiter), anz = k.anzeige && document.getElementById(k.anzeige);
                const min = this.s.start ?? 0, max = this.s.schritte;
                const ui = () => {
                    if (zur) zur.disabled = this.schritt <= min;
                    if (wei) wei.disabled = this.schritt >= max;
                    if (anz) anz.textContent = `Schritt ${this.schritt}/${max}`;
                    if (this.s.beiSchritt) this.s.beiSchritt(this.schritt);
                    if (this.reglerBox) this.reglerBox.classList.toggle('aus', this.s.reglerAb != null && this.schritt < this.s.reglerAb);
                };
                if (zur) zur.onclick = () => { if (this.schritt > min) { this.schritt--; this.t = 1; ui(); this.zeichnen(); } };
                if (wei) wei.onclick = () => { if (this.schritt < max) { this.schritt++; this.animieren(); ui(); } };
                this.weiterKnopf = wei;
                ui();
            }
            ersterSchritt() {
                const min = this.s.start ?? 0;
                if (this.s.schritte && this.schritt === min && this.weiterKnopf) setTimeout(() => { if (this.lebt && this.schritt === min) this.weiterKnopf.click(); }, 700);
            }
            animieren() {
                if (matchMedia('(prefers-reduced-motion: reduce)').matches) { this.t = 1; this.zeichnen(); return; }
                this.t = 0; this.tStart = performance.now(); this.schleife();
            }
            drehen(az, el, dauer = 450) {
                const a0 = this.az, e0 = this.el, t0 = performance.now();
                this.dreh = { a0, e0, az, el, t0, dauer }; this.schleife();
            }
            schleife() {
                if (this.raf || !this.lebt) return;
                const tick = now => {
                    this.raf = 0; let weiter = false;
                    if (this.t < 1) { this.t = Math.min(1, (now - this.tStart) / (this.s.dauer || 900)); weiter = weiter || this.t < 1; }
                    if (this.dreh) {
                        const d = this.dreh, q = Math.min(1, (now - d.t0) / d.dauer), e = sanft(q);
                        this.az = d.a0 + (d.az - d.a0) * e; this.el = d.e0 + (d.el - d.e0) * e;
                        if (q >= 1) this.dreh = null; else weiter = true;
                    }
                    this.zeichnen();
                    if (weiter && this.lebt) this.raf = requestAnimationFrame(tick);
                };
                this.raf = requestAnimationFrame(tick);
            }
            zieheinrichten() {
                const c = this.c; let start = null;
                c.style.touchAction = 'pan-y';
                c.addEventListener('pointerdown', e => {
                    start = { x: e.clientX, y: e.clientY, az: this.az, el: this.el, maus: e.pointerType === 'mouse' };
                    c.setPointerCapture(e.pointerId); this.dreh = null;
                    c.parentElement.classList.add('gedreht');
                });
                c.addEventListener('pointermove', e => {
                    if (!start) return;
                    this.az = start.az - (e.clientX - start.x) * 0.009;
                    if (start.maus) this.el = Math.max(-0.15, Math.min(1.5, start.el + (e.clientY - start.y) * 0.009));
                    this.zeichnen();
                });
                const ende = () => { start = null; };
                c.addEventListener('pointerup', ende); c.addEventListener('pointercancel', ende);
            }
            groesse() {
                const r = this.c.getBoundingClientRect(); if (!r.width) return false;
                const dpr = window.devicePixelRatio || 1;
                this.w = r.width; this.h = r.height;
                this.c.width = Math.round(r.width * dpr); this.c.height = Math.round(r.height * dpr);
                this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
                // Maßstab: Würfel des Bereichs passt in jeder Drehung hinein
                const [b1, b2, b3] = this.box;
                const m = [(b1[0] + b1[1]) / 2, (b2[0] + b2[1]) / 2, (b3[0] + b3[1]) / 2];
                this.mitte = m;
                // Maßstab aus der Startansicht: alle Ecken des Bereichs (plus Achsenspitzen) sollen hineinpassen
                const az = this.az, el = this.el; this.az = this.az0; this.el = this.el0; this.mass = 1; this.w = 0; this.h = 0;
                let mx = 0.5, my = 0.5;
                for (let i = 0; i < 8; i++) {
                    const e = [[b1[0], b1[1] + 0.7][i & 1], [b2[0], b2[1] + 0.7][(i >> 1) & 1], [b3[0], b3[1] + 0.7][(i >> 2) & 1]];
                    const q = this.p(e); mx = Math.max(mx, Math.abs(q.x)); my = Math.max(my, Math.abs(q.y));
                }
                this.az = az; this.el = el; this.w = r.width; this.h = r.height;
                const rand = 26;
                this.mass = Math.min((this.w / 2 - rand) / mx, (this.h / 2 - rand) / my) * (this.s.zoom || 1);
                return true;
            }
            p(q) {
                const ca = Math.cos(this.az), sa = Math.sin(this.az), ce = Math.cos(this.el), se = Math.sin(this.el);
                const x = q[0] - this.mitte[0], y = q[1] - this.mitte[1], z = q[2] - this.mitte[2];
                const xp = x * ca - y * sa, yp = x * sa + y * ca;
                return { x: this.w / 2 + this.mass * yp, y: this.h / 2 - this.mass * (z * ce - xp * se), z: xp * ce + z * se };
            }
            // Sichtbarkeit und Fortschritt eines Objekts im aktuellen Schritt
            stand(o) {
                const ab = o.ab ?? 0;
                if (ab > this.schritt) return 0;
                if (ab < this.schritt || !this.s.schritte) return 1;
                return sanft(this.t);
            }
            zeichnen() {
                if (!this.lebt) return;
                if (!this.w && !this.groesse()) return;
                const ctx = this.ctx; ctx.clearRect(0, 0, this.w, this.h);
                this.schriften = []; this.zahlenListe = [];
                const z = { schritt: this.schritt, werte: this.werte, v: v3 };
                const objekte = this.s.bau(z).filter(Boolean);
                if (!this.s.zweiD) { if (this.s.boden !== false) this.boden(); }
                const rang = { flaeche: 0, ebene: 0, quader: 1, gerade: 2, strecke: 3, winkel: 3, rechter: 3, pfeil: 4, punkt: 5, text: 6 };
                const flaechen = objekte.filter(o => o.typ === 'flaeche' || o.typ === 'ebene');
                flaechen.forEach(o => o._tiefe = this.tiefe(o));
                flaechen.sort((a, b) => a._tiefe - b._tiefe).forEach(o => this.ding(o));
                if (!this.s.zweiD && this.s.achsen !== false) this.achsen();
                objekte.filter(o => !flaechen.includes(o)).sort((a, b) => (rang[a.typ] ?? 3) - (rang[b.typ] ?? 3)).forEach(o => this.ding(o));
                this.schriftenSetzen();
            }
            tiefe(o) {
                const ecken = o.typ === 'ebene' ? this.ebenenEcken(o) : o.ecken;
                if (!ecken || !ecken.length) return 0;
                return ecken.reduce((s, e) => s + this.p(e).z, 0) / ecken.length;
            }
            boden() {
                const ctx = this.ctx, [b1, b2] = this.box;
                ctx.save(); ctx.strokeStyle = 'rgba(111,107,120,.13)'; ctx.lineWidth = 1;
                for (let i = Math.ceil(b1[0]); i <= b1[1]; i++) this.linie([i, b2[0], 0], [i, b2[1], 0]);
                for (let j = Math.ceil(b2[0]); j <= b2[1]; j++) this.linie([b1[0], j, 0], [b1[1], j, 0]);
                ctx.restore();
            }
            linie(a, b) { const p = this.p(a), q = this.p(b); this.ctx.beginPath(); this.ctx.moveTo(p.x, p.y); this.ctx.lineTo(q.x, q.y); this.ctx.stroke(); }
            achsen() {
                const ctx = this.ctx, B = this.box, farben = [RF.x1, RF.x2, RF.x3];
                for (let k = 0; k < 3; k++) {
                    const a = [0, 0, 0], b = [0, 0, 0];
                    a[k] = Math.min(B[k][0], 0); b[k] = B[k][1] + 0.7;
                    ctx.save(); ctx.strokeStyle = farben[k]; ctx.globalAlpha = 0.85; ctx.lineWidth = 1.6;
                    this.linie(a, b);
                    this.spitze(a, b, farben[k], 9);
                    ctx.globalAlpha = 0.75; ctx.lineWidth = 1.2;
                    const n = [0, 0, 0]; n[(k + 1) % 3] = 0.08; n[(k + 2) % 3] = 0.08;
                    ctx.fillStyle = farben[k]; ctx.font = '600 10.5px "Avenir Next", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                    for (let i = Math.ceil(B[k][0]); i <= B[k][1]; i++) {
                        if (i === 0) continue;
                        const m = [0, 0, 0]; m[k] = i;
                        const pm = this.p(m), d = this.p(v3.add(m, n)), d2 = this.p(v3.sub(m, n));
                        ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(d2.x, d2.y); ctx.stroke();
                        const schrittZ = (this.s.zahlSchritt || 1) * (this.w < 360 ? 2 : 1);
                        if (this.s.zahlen !== false && (i % schrittZ === 0)) {
                            const off = k === 2 ? [-13, 0] : [0, 12];
                            this.zahlenListe.push({ x: pm.x + off[0], y: pm.y + off[1], t: String(i), farbe: farben[k] });
                        }
                    }
                    ctx.restore();
                    const ende = this.p(b);
                    const richt = { x: ende.x - this.p(a).x, y: ende.y - this.p(a).y }, l = Math.hypot(richt.x, richt.y) || 1;
                    this.schrift(['x', '_' + (k + 1)], ende.x + richt.x / l * 14, ende.y + richt.y / l * 14, farben[k], 15);
                }
            }
            spitze(a, b, farbe, gr = 11) {
                const p = this.p(a), q = this.p(b), w = Math.atan2(q.y - p.y, q.x - p.x), ctx = this.ctx;
                ctx.save(); ctx.fillStyle = farbe; ctx.globalAlpha = 1; ctx.beginPath();
                ctx.moveTo(q.x, q.y);
                ctx.lineTo(q.x - gr * Math.cos(w - 0.38), q.y - gr * Math.sin(w - 0.38));
                ctx.lineTo(q.x - gr * 0.72 * Math.cos(w), q.y - gr * 0.72 * Math.sin(w));
                ctx.lineTo(q.x - gr * Math.cos(w + 0.38), q.y - gr * Math.sin(w + 0.38));
                ctx.closePath(); ctx.fill(); ctx.restore();
            }
            // Beschriftung: "\v{u}" = Vektorpfeil, "_1" = tiefgestellt, "'" bleibt Strich
            zerlegen(t) {
                if (Array.isArray(t)) return t;
                const teile = []; let i = 0;
                while (i < t.length) {
                    if (t.startsWith('\\v{', i)) { const e = t.indexOf('}', i); teile.push('→' + t.slice(i + 3, e)); i = e + 1; }
                    else if (t[i] === '_') { let j = i + 1; while (j < t.length && /[0-9a-zA-Z]/.test(t[j])) j++; teile.push('_' + t.slice(i + 1, j)); i = j; }
                    else if (/[α-ω]/.test(t[i])) { teile.push('§' + t[i]); i++; }
                    else { let j = i; while (j < t.length && t[j] !== '_' && !t.startsWith('\\v{', j) && !/[α-ω]/.test(t[j])) j++; teile.push(t.slice(i, j)); i = j; }
                }
                return teile;
            }
            schrift(text, x, y, farbe, gr = 16, ausr = 'center') {
                this.schriften.push({ teile: this.zerlegen(text), x, y, farbe, gr, ausr });
            }
            schriftFont(g, kursiv) { return `${kursiv ? 'italic ' : ''}600 ${g}px "Iowan Old Style", "Palatino Linotype", Georgia, serif`; }
            schriftBreite(e) {
                const ctx = this.ctx;
                return e.teile.reduce((s, t) => { ctx.font = this.schriftFont(t[0] === '_' ? e.gr * 0.68 : e.gr, true); return s + ctx.measureText('_→§'.includes(t[0]) ? t.slice(1) : t).width + (t[0] === '_' ? 1 : 0); }, 0);
            }
            // Beschriftungen ohne Überlappung setzen: Kandidaten um die Wunschstelle prüfen, Zahlen an den Achsen weichen
            schriftenSetzen() {
                const kasten = [], stellen = [[0, 0], [0, -14], [0, 14], [16, 0], [-16, 0], [14, -12], [-14, -12], [14, 12], [-14, 12], [0, -26], [0, 26], [28, 0], [-28, 0]];
                const ueber = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0;
                for (const e of this.schriften) {
                    const w = this.schriftBreite(e), h = e.gr * 1.15;
                    let wahl = null;
                    for (const [dx, dy] of stellen) {
                        const x0 = (e.ausr === 'left' ? e.x : e.x - w / 2) + dx, y0 = e.y + dy - h / 2;
                        const k = { x0: x0 - 2, x1: x0 + w + 2, y0, y1: y0 + h, dx, dy };
                        const drin = k.x0 >= 2 && k.x1 <= this.w - 2 && k.y0 >= 2 && k.y1 <= this.h - 2;
                        if (drin && !kasten.some(b => ueber(k, b))) { wahl = k; break; }
                        if (!wahl && drin) wahl = wahl || null;
                    }
                    if (!wahl) { const x0 = Math.max(2, Math.min(this.w - w - 2, e.ausr === 'left' ? e.x : e.x - w / 2)); wahl = { x0, x1: x0 + w, y0: e.y - h / 2, y1: e.y + h / 2, dx: x0 - (e.ausr === 'left' ? e.x : e.x - w / 2), dy: 0 }; }
                    kasten.push(wahl); e.kx = wahl.x0 + 2; e.ky = e.y + wahl.dy;
                }
                // Zahlen an den Achsen: nur dort, wo keine Beschriftung steht
                const ctx = this.ctx;
                ctx.save(); ctx.font = '600 10.5px "Avenir Next", system-ui, sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = 0.75;
                for (const z of this.zahlenListe) {
                    const k = { x0: z.x - 7, x1: z.x + 7, y0: z.y - 7, y1: z.y + 7 };
                    if (kasten.some(b => ueber(k, b))) continue;
                    ctx.fillStyle = z.farbe; ctx.fillText(z.t, z.x, z.y);
                }
                ctx.restore();
                for (const e of this.schriften) this.schriftMalen(e, e.kx, e.ky);
            }
            schriftMalen(e, x, y) {
                const ctx = this.ctx, gr = e.gr, farbe = e.farbe, f = (g, k) => this.schriftFont(g, k);
                let cx = x;
                ctx.save(); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
                ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(253,252,249,.95)'; ctx.lineWidth = 5;
                for (const t of e.teile) {
                    if (t[0] === '§') { const st = t.slice(1); ctx.font = `600 ${gr * 1.05}px "Avenir Next", system-ui, sans-serif`; ctx.strokeText(st, cx, y); ctx.fillStyle = farbe; ctx.fillText(st, cx, y); cx += ctx.measureText(st).width; continue; }
                    if (t[0] === '_') { const st = t.slice(1); ctx.font = f(gr * 0.68, false); ctx.strokeText(st, cx + 0.5, y + gr * 0.3); ctx.fillStyle = farbe; ctx.fillText(st, cx + 0.5, y + gr * 0.3); cx += ctx.measureText(st).width + 1; }
                    else if (t[0] === '→') {
                        const st = t.slice(1); ctx.font = f(gr, true); const w = ctx.measureText(st).width;
                        ctx.strokeText(st, cx, y); ctx.fillStyle = farbe; ctx.fillText(st, cx, y);
                        const yy = y - gr * 0.72; ctx.strokeStyle = farbe; ctx.lineWidth = 1.3;
                        ctx.beginPath(); ctx.moveTo(cx + 1, yy); ctx.lineTo(cx + w + 1, yy); ctx.moveTo(cx + w - 2.5, yy - 2.5); ctx.lineTo(cx + w + 1, yy); ctx.lineTo(cx + w - 2.5, yy + 2.5); ctx.stroke();
                        ctx.strokeStyle = 'rgba(253,252,249,.95)'; ctx.lineWidth = 5; cx += w;
                    } else { ctx.font = f(gr, /[A-Za-zα-ω]/.test(t) && !/[·=()|0-9]/.test(t.trim()[0] || '')); ctx.strokeText(t, cx, y); ctx.fillStyle = farbe; ctx.fillText(t, cx, y); cx += ctx.measureText(t).width; }
                }
                ctx.restore();
            }
            beschrifte(o, punkt, versatz) {
                if (!o.name) return;
                const p = this.p(punkt), [dx, dy] = versatz || o.versatz || [12, -12];
                this.schrift(o.name, p.x + dx, p.y + dy, o.schriftfarbe || o.farbe || RF.tinte, o.gr || 16);
            }
            // Ebene als Schnittfläche mit dem Bereichswürfel (leicht vergrößert)
            ebenenEcken(o) {
                const n = o.n || v3.kreuz(o.u, o.v), d = v3.dot(n, o.p), B = (o.bereich || this.box).map(([a, b]) => [a - (o.rand ?? 0.4), b + (o.rand ?? 0.4)]);
                const ecken = [], kanten = [];
                for (let i = 0; i < 8; i++) ecken.push([B[0][i & 1], B[1][(i >> 1) & 1], B[2][(i >> 2) & 1]]);
                for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) { const j = i ^ (1 << k); if (j > i) kanten.push([ecken[i], ecken[j]]); }
                const pts = [];
                for (const [a, b] of kanten) {
                    const fa = v3.dot(n, a) - d, fb = v3.dot(n, b) - d;
                    if (fa === 0) pts.push(a);
                    if (fa * fb < 0) pts.push(v3.lerp(a, b, fa / (fa - fb)));
                }
                if (pts.length < 3) return [];
                const m = pts.reduce((s, q) => v3.add(s, q), [0, 0, 0]).map(x => x / pts.length);
                const e1 = v3.ein(v3.sub(pts[0], m)), e2 = v3.ein(v3.kreuz(n, e1));
                return pts.map(q => [q, Math.atan2(v3.dot(v3.sub(q, m), e2), v3.dot(v3.sub(q, m), e1))]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
            }
            ding(o) {
                const ctx = this.ctx, st = this.stand(o); if (st <= 0) return;
                const farbe = o.farbe || RF.tinte;
                ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
                switch (o.typ) {
                    case 'ebene': case 'flaeche': {
                        const ecken = o.typ === 'ebene' ? this.ebenenEcken(o) : o.ecken;
                        if (ecken.length < 3) break;
                        ctx.globalAlpha = st; ctx.beginPath();
                        ecken.forEach((e, i) => { const q = this.p(e); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); });
                        ctx.closePath(); ctx.fillStyle = farbe; ctx.globalAlpha = st * (o.alpha ?? 0.16); ctx.fill();
                        ctx.globalAlpha = st * 0.7; ctx.strokeStyle = farbe; ctx.lineWidth = o.breite || 1.4; ctx.stroke();
                        if (o.name) { const m = o.namePunkt || ecken.reduce((s, q) => v3.add(s, q), [0, 0, 0]).map(x => x / ecken.length); this.beschrifte(o, m, o.versatz || [0, 0]); }
                        break;
                    }
                    case 'gerade': {
                        const [a, b] = this.geradeImBereich(o.p, o.u, o.weite ?? 1.2);
                        if (!a) break;
                        const m = v3.lerp(a, b, 0.5), aa = v3.lerp(m, a, st), bb = v3.lerp(m, b, st);
                        ctx.strokeStyle = farbe; ctx.lineWidth = o.breite || 2.2; if (o.strich) ctx.setLineDash([7, 6]);
                        this.linie(aa, bb);
                        if (o.name && st > 0.6) this.beschrifte(o, v3.lerp(m, b, o.namePos ?? 0.82));
                        break;
                    }
                    case 'strecke': case 'pfeil': {
                        const ende = v3.lerp(o.von, o.nach, st);
                        ctx.strokeStyle = farbe; ctx.lineWidth = o.breite || (o.typ === 'pfeil' ? 3 : 2);
                        if (o.strich) ctx.setLineDash([6, 5]);
                        if (o.typ === 'pfeil') {
                            const p = this.p(o.von), q = this.p(ende), l = Math.hypot(q.x - p.x, q.y - p.y);
                            const kurz = l > 14 ? v3.lerp(o.von, ende, (l - 8) / l) : ende;
                            this.linie(o.von, kurz); ctx.setLineDash([]);
                            if (l > 6) this.spitze(o.von, ende, farbe, o.spitze || 13);
                        } else this.linie(o.von, ende);
                        if (o.name && st > 0.6) this.beschrifte(o, v3.lerp(o.von, o.nach, o.namePos ?? (o.typ === 'pfeil' ? 0.62 : 0.5)));
                        break;
                    }
                    case 'punkt': {
                        const q = this.p(o.p), r = (o.r || 4.5) * (st < 1 ? (st < 0.7 ? st / 0.7 * 1.3 : 1.3 - (st - 0.7) / 0.3 * 0.3) : 1);
                        ctx.fillStyle = '#fff'; ctx.strokeStyle = farbe; ctx.lineWidth = 2.4;
                        ctx.beginPath(); ctx.arc(q.x, q.y, r, 0, Math.PI * 2);
                        if (o.voll) { ctx.fillStyle = farbe; ctx.fill(); } else { ctx.fill(); ctx.stroke(); }
                        if (o.name && st > 0.5) this.beschrifte(o, o.p);
                        break;
                    }
                    case 'quader': {
                        const [a, b] = [o.von || [0, 0, 0], o.nach];
                        const E = []; for (let i = 0; i < 8; i++) E.push([[a[0], b[0]][i & 1], [a[1], b[1]][(i >> 1) & 1], [a[2], b[2]][(i >> 2) & 1]]);
                        ctx.strokeStyle = o.farbe || 'rgba(111,107,120,.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]); ctx.globalAlpha = st;
                        for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) { const j = i ^ (1 << k); if (j > i) this.linie(E[i], E[j]); }
                        break;
                    }
                    case 'winkel': {
                        const a = v3.ein(o.a), b0 = v3.ein(o.b), r = o.r || 0.9;
                        const winkel = Math.acos(Math.max(-1, Math.min(1, v3.dot(a, b0))));
                        const senk = v3.ein(v3.sub(b0, v3.mul(a, v3.dot(a, b0))));
                        const pts = []; const n = 28;
                        for (let i = 0; i <= n; i++) { const w = winkel * i / n * st; pts.push(v3.add(o.s, v3.add(v3.mul(a, r * Math.cos(w)), v3.mul(senk, r * Math.sin(w))))); }
                        ctx.beginPath(); const s0 = this.p(o.s); ctx.moveTo(s0.x, s0.y);
                        pts.forEach(q => { const pp = this.p(q); ctx.lineTo(pp.x, pp.y); }); ctx.closePath();
                        ctx.fillStyle = farbe; ctx.globalAlpha = 0.18; ctx.fill(); ctx.globalAlpha = 1;
                        ctx.beginPath(); pts.forEach((q, i) => { const pp = this.p(q); i ? ctx.lineTo(pp.x, pp.y) : ctx.moveTo(pp.x, pp.y); });
                        ctx.strokeStyle = farbe; ctx.lineWidth = 2; ctx.stroke();
                        if (o.name && st > 0.6) { const w = winkel / 2; const m = v3.add(o.s, v3.add(v3.mul(a, r * 1.45 * Math.cos(w)), v3.mul(senk, r * 1.45 * Math.sin(w)))); this.beschrifte(o, m, [0, 0]); }
                        break;
                    }
                    case 'rechter': {
                        const a = v3.mul(v3.ein(o.a), o.g || 0.35), b = v3.mul(v3.ein(o.b), o.g || 0.35);
                        ctx.strokeStyle = farbe; ctx.lineWidth = 1.5; ctx.globalAlpha = st;
                        const p1 = this.p(v3.add(o.s, a)), p2 = this.p(v3.add(o.s, v3.add(a, b))), p3 = this.p(v3.add(o.s, b));
                        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(p3.x, p3.y); ctx.stroke();
                        const pm = this.p(v3.add(o.s, v3.mul(v3.add(a, b), 0.5))); ctx.fillStyle = farbe; ctx.beginPath(); ctx.arc(pm.x, pm.y, 1.6, 0, 7); ctx.fill();
                        break;
                    }
                    case 'text': {
                        if (st > 0.5) { const q = this.p(o.p); this.schrift(o.text, q.x + (o.versatz?.[0] || 0), q.y + (o.versatz?.[1] || 0), farbe, o.gr || 15, o.ausr || 'center'); }
                        break;
                    }
                }
                ctx.restore();
            }
            geradeImBereich(p, u, extra) {
                const B = this.box.map(([a, b]) => [a - extra, b + extra]);
                let t0 = -Infinity, t1 = Infinity;
                for (let k = 0; k < 3; k++) {
                    if (Math.abs(u[k]) < 1e-9) { if (p[k] < B[k][0] || p[k] > B[k][1]) return []; continue; }
                    let a = (B[k][0] - p[k]) / u[k], b = (B[k][1] - p[k]) / u[k]; if (a > b) [a, b] = [b, a];
                    t0 = Math.max(t0, a); t1 = Math.min(t1, b);
                }
                if (t0 > t1) return [];
                return [v3.add(p, v3.mul(u, t0)), v3.add(p, v3.mul(u, t1))];
            }
            weg() { this.lebt = false; cancelAnimationFrame(this.raf); this.io?.disconnect(); this.ro?.disconnect(); RAEUME.delete(this); }
        }

        function raeumeAufraeumen() { [...RAEUME].forEach(r => r.weg()); }
        function szenenStarten() {
            raeumeAufraeumen();
            for (const [id, szene] of Object.entries(SZENEN)) {
                const c = document.getElementById(id);
                if (c) new Raum(c, typeof szene === 'function' ? szene() : szene);
            }
        }
