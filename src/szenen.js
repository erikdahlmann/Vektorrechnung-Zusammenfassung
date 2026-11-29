        // ================= Szenen: was in jeder Zeichnung zu sehen ist =================
        // Bereiche [[x1min,x1max],[x2min,x2max],[x3min,x3max]]; Schritte passen zu den Knöpfen im Kapiteltext.
        const O = [0, 0, 0];
        function schrittKarten(klasse, n) {
            document.querySelectorAll('.' + klasse).forEach(el => {
                const k = parseInt(el.dataset.step, 10);
                el.classList.toggle('karte-jetzt', k === n);
                el.classList.toggle('karte-spaeter', k > n);
            });
        }
        const d2 = (x, y) => [-y, x, 0];   // 2D-Zeichnungen in der x1x2-Ebene, von oben gesehen

        const SZENEN = {
            // Kapitel 1: Punkt P(3|4|5) schrittweise einzeichnen
            coordCanvas: {
                bereich: [[0, 4], [0, 5], [0, 5]], schritte: 4,
                knoepfe: { zurueck: 'btnPrev', weiter: 'btnNext', anzeige: 'stepIndicator' },
                bau: () => [
                    { typ: 'strecke', ab: 1, von: O, nach: [3, 0, 0], farbe: RF.x1, breite: 4.5, name: '3', versatz: [-10, 12] },
                    { typ: 'strecke', ab: 2, von: [3, 0, 0], nach: [3, 4, 0], farbe: RF.x2, breite: 4.5, name: '4', versatz: [0, 14] },
                    { typ: 'strecke', ab: 3, von: [3, 4, 0], nach: [3, 4, 5], farbe: RF.x3, breite: 4.5, name: '5', versatz: [14, 0] },
                    { typ: 'quader', ab: 4, nach: [3, 4, 5] },
                    { typ: 'pfeil', ab: 4, von: O, nach: [3, 4, 5], farbe: RF.lila, breite: 2.6, name: '\\v{p}', versatz: [-14, -6] },
                    { typ: 'punkt', ab: 4, p: [3, 4, 5], farbe: RF.tinte, name: 'P(3|4|5)', versatz: [8, -16] }
                ]
            },

            // Kapitel 2: Abstand als Raumdiagonale eines Quaders
            distanceCanvas: {
                bereich: [[0, 4], [0, 4], [0, 3]],
                bau: () => {
                    const A = [1, 0, 1], C1 = [4, 0, 1], C2 = [4, 4, 1], B = [4, 4, 3];
                    return [
                        { typ: 'quader', von: A, nach: B },
                        { typ: 'flaeche', ecken: [A, C2, B], farbe: RF.rot, alpha: 0.1 },
                        { typ: 'strecke', von: A, nach: C1, farbe: RF.x1, breite: 3.5, name: 'Δx_1', versatz: [-6, 16] },
                        { typ: 'strecke', von: C1, nach: C2, farbe: RF.x2, breite: 3.5, name: 'Δx_2', versatz: [4, 16] },
                        { typ: 'strecke', von: C2, nach: B, farbe: RF.x3, breite: 3.5, name: 'Δx_3', versatz: [22, 0] },
                        { typ: 'strecke', von: A, nach: C2, farbe: RF.grau, strich: true, breite: 1.6 },
                        { typ: 'rechter', s: C1, a: v3.sub(A, C1), b: v3.sub(C2, C1), farbe: RF.grau },
                        { typ: 'rechter', s: C2, a: v3.sub(A, C2), b: v3.sub(B, C2), farbe: RF.grau },
                        { typ: 'strecke', von: A, nach: B, farbe: RF.rot, breite: 4, name: 'd', versatz: [-12, -12] },
                        { typ: 'punkt', p: A, farbe: RF.tinte, name: 'A', versatz: [-14, 4] },
                        { typ: 'punkt', p: B, farbe: RF.tinte, name: 'B', versatz: [10, -12] }
                    ];
                }
            },

            // Kapitel 5: Zwei Vektoren spannen eine Ebene auf, c ist Linearkombination
            collinearCanvas: {
                bereich: [[0, 4], [0, 4], [0, 3]], start: 1, schritte: 3,
                knoepfe: { zurueck: 'btnPrev3', weiter: 'btnNext3' },
                beiSchritt: n => schrittKarten('step-card3', n),
                bau: () => {
                    const P0 = [3, 0.5, 0.5], a = [-2, 2.5, 0], b = [-0.5, -0.5, 1.8], ra = v3.add(P0, v3.mul(a, 0.8)), rb = v3.add(P0, v3.mul(b, 0.8)), c = v3.add(P0, v3.add(v3.mul(a, 0.8), v3.mul(b, 0.8))), A = v3.add(P0, a), B = v3.add(P0, b);
                    return [
                        { typ: 'flaeche', ab: 2, ecken: [v3.add(P0, v3.mul(v3.add(a, b), -0.15)), v3.add(P0, v3.add(v3.mul(a, 1.25), v3.mul(b, -0.15))), v3.add(P0, v3.mul(v3.add(a, b), 1.25)), v3.add(P0, v3.add(v3.mul(b, 1.25), v3.mul(a, -0.15)))], farbe: RF.sand, alpha: 0.14 },
                        { typ: 'pfeil', ab: 1, von: P0, nach: A, farbe: RF.blau, name: '\\v{a}', versatz: [6, 16] },
                        { typ: 'pfeil', ab: 1, von: P0, nach: B, farbe: RF.gruen, name: '\\v{b}', versatz: [-14, -6] },
                        { typ: 'strecke', ab: 3, von: ra, nach: c, farbe: RF.rot, strich: true, breite: 1.6 },
                        { typ: 'strecke', ab: 3, von: rb, nach: c, farbe: RF.rot, strich: true, breite: 1.6 },
                        { typ: 'pfeil', ab: 3, von: P0, nach: c, farbe: RF.rot, name: '\\v{c}', versatz: [14, -8] },
                        { typ: 'text', ab: 3, p: v3.add(c, [0, 0, 0.6]), text: '\\v{c} = 0,8·\\v{a} + 0,8·\\v{b}', farbe: RF.rot, gr: 14 }
                    ];
                }
            },

            // Kapitel 6: Gerade in Parameterform, danach mit Regler für r
            lineCanvas: {
                bereich: [[-1, 4], [-2, 5], [0, 4]], schritte: 5, reglerAb: 5,
                regler: [{ id: 'r', label: 'r', min: -1.5, max: 2.5, schritt: 0.1, wert: 1.5 }],
                knoepfe: { zurueck: 'btnPrev4', weiter: 'btnNext4', anzeige: 'stepIndicator4' },
                bau: z => {
                    const p = [2, 0, 1], u = [-1, 2, 1], P = (r) => v3.add(p, v3.mul(u, r));
                    const liste = [{ typ: 'pfeil', ab: 1, von: O, nach: p, farbe: RF.sand, name: '\\v{p}', versatz: [-6, -14], namePos: 0.4 }];
                    if (z.schritt < 5) {
                        liste.push(
                            { typ: 'pfeil', ab: 2, von: p, nach: P(1), farbe: RF.gruen, name: '1·\\v{u}', versatz: [16, -4] },
                            { typ: 'pfeil', ab: 2, von: O, nach: P(1), farbe: RF.rot, breite: 2.2, name: '\\v{x}', versatz: [-10, -12], namePos: 0.8 },
                            { typ: 'pfeil', ab: 3, von: P(1), nach: P(2), farbe: RF.gruen, name: '1·\\v{u}', versatz: [16, -4] },
                            { typ: 'pfeil', ab: 3, von: O, nach: P(2), farbe: RF.rot, breite: 2.2 },
                            { typ: 'pfeil', ab: 4, von: p, nach: P(-1), farbe: RF.gruen, strich: true, name: '−1·\\v{u}', versatz: [0, 16] },
                            { typ: 'pfeil', ab: 4, von: O, nach: P(-1), farbe: RF.rot, breite: 2.2 }
                        );
                    } else {
                        const r = z.werte.r, X = P(r);
                        liste.push(
                            { typ: 'gerade', ab: 5, p, u, farbe: RF.tinte, breite: 2, name: 'g', versatz: [12, -10] },
                            { typ: 'pfeil', von: p, nach: X, farbe: RF.gruen, name: `${String(Math.round(r * 10) / 10).replace('.', ',')}·\\v{u}`, versatz: [16, 10] },
                            { typ: 'pfeil', von: O, nach: X, farbe: RF.rot, breite: 2.4, name: '\\v{x}', namePos: 0.7, versatz: [-12, -10] },
                            { typ: 'punkt', p: X, farbe: RF.rot, name: 'X', versatz: [10, -12] }
                        );
                    }
                    liste.push({ typ: 'punkt', ab: 1, p, farbe: RF.sand, name: 'P', versatz: [-14, 16] });
                    return liste;
                }
            },

            // Kapitel 6: Gerade durch zwei Punkte
            lineTwoPointsCanvas: {
                bereich: [[0, 3], [-1, 4], [0, 4]], schritte: 4,
                knoepfe: { zurueck: 'btnPrev4b', weiter: 'btnNext4b' },
                bau: () => {
                    const P = [2, -1, 3], Q = [0, 3, 3];
                    return [
                        { typ: 'gerade', ab: 4, p: P, u: v3.sub(Q, P), farbe: RF.tinte, breite: 2, name: 'g', versatz: [10, -12] },
                        { typ: 'pfeil', ab: 1, von: O, nach: P, farbe: RF.sand, name: '\\v{p}', versatz: [-12, 6] },
                        { typ: 'pfeil', ab: 3, von: P, nach: Q, farbe: RF.gruen, name: '\\v{u} = \\v{PQ}', versatz: [0, -16] },
                        { typ: 'punkt', ab: 1, p: P, farbe: RF.tinte, name: 'P', versatz: [-14, -6] },
                        { typ: 'punkt', ab: 2, p: Q, farbe: RF.tinte, name: 'Q', versatz: [12, -10] }
                    ];
                }
            },

            // Kapitel 8: Ebene aufspannen, danach Punkt X mit Reglern r und s
            planeCanvas: {
                bereich: [[0, 4], [0, 5], [0, 4]], schritte: 5, reglerAb: 5,
                regler: [{ id: 'r', label: 'r', min: -1, max: 1.8, schritt: 0.1, wert: 0.8 }, { id: 's', label: 's', min: -0.5, max: 1.4, schritt: 0.1, wert: 0.6 }],
                knoepfe: { zurueck: 'btnPrev5', weiter: 'btnNext5' },
                bau: z => {
                    const p = [2, 0, 1], u = [-1, 3, 0], v = [1, 1, 2];
                    const liste = [
                        { typ: 'ebene', ab: 5, p, u, v, farbe: RF.sand, alpha: 0.15, name: 'E', namePunkt: v3.add(p, v3.add(v3.mul(u, 1.4), v3.mul(v, -0.3))) },
                        { typ: 'pfeil', ab: 1, von: O, nach: p, farbe: RF.sand, name: '\\v{p}', versatz: [-16, 0], namePos: 0.45 },
                        { typ: 'pfeil', ab: 2, von: p, nach: v3.add(p, u), farbe: RF.gruen, name: '\\v{u}', versatz: [6, 14] },
                        { typ: 'pfeil', ab: 3, von: p, nach: v3.add(p, v), farbe: RF.blau, name: '\\v{v}', versatz: [-14, -4] }
                    ];
                    if (z.schritt < 5) {
                        const X = v3.add(p, v3.add(u, v));
                        liste.push(
                            { typ: 'strecke', ab: 4, von: v3.add(p, u), nach: X, farbe: RF.grau, strich: true, breite: 1.5 },
                            { typ: 'strecke', ab: 4, von: v3.add(p, v), nach: X, farbe: RF.grau, strich: true, breite: 1.5 },
                            { typ: 'pfeil', ab: 4, von: O, nach: X, farbe: RF.rot, breite: 2.4, name: '\\v{x} = \\v{p} + \\v{u} + \\v{v}', versatz: [0, -16], namePos: 0.85 });
                    } else {
                        const { r, s } = z.werte, ru = v3.add(p, v3.mul(u, r)), X = v3.add(ru, v3.mul(v, s));
                        liste.push(
                            { typ: 'strecke', von: p, nach: ru, farbe: RF.gruen, breite: 3, name: 'r·\\v{u}', versatz: [0, 14] },
                            { typ: 'strecke', von: ru, nach: X, farbe: RF.blau, breite: 3, name: 's·\\v{v}', versatz: [16, 0] },
                            { typ: 'pfeil', von: O, nach: X, farbe: RF.rot, breite: 2.4, name: '\\v{x}', namePos: 0.7, versatz: [-12, -8] },
                            { typ: 'punkt', p: X, farbe: RF.rot, name: 'X', versatz: [10, -12] });
                    }
                    liste.push({ typ: 'punkt', ab: 1, p, farbe: RF.sand, name: 'P', versatz: [8, 16] });
                    return liste;
                }
            },

            // Kapitel 11: Skalarprodukt als Projektion, Winkel mit Regler
            dotProductCanvas: {
                zweiD: true, achsen: false, boden: false, ansicht: { az: 0, el: 90 }, bereich: [[-3.9, 0.4], [-3.4, 4.6], [0, 0]],
                regler: [{ id: 'w', label: 'Winkel α', min: 0, max: 180, schritt: 1, wert: 55 }],
                bau: z => {
                    const w = z.werte.w * Math.PI / 180, la = 4, lb = 3;
                    const A = d2(la, 0), B = d2(lb * Math.cos(w), lb * Math.sin(w)), F = d2(lb * Math.cos(w), 0);
                    const sp = Math.round(la * lb * Math.cos(w) * 10) / 10;   // |a| = 4, |b| = 3
                    const farbe = Math.abs(Math.cos(w)) < 0.02 ? RF.gelb : (Math.cos(w) > 0 ? RF.gruen : RF.rot);
                    const liste = [
                        { typ: 'strecke', von: O, nach: F, farbe, breite: 9, name: '|\\v{b}|·cos α', versatz: [0, 22], schriftfarbe: farbe },
                        { typ: 'strecke', von: B, nach: F, farbe: RF.grau, strich: true, breite: 1.5 },
                        { typ: 'pfeil', von: O, nach: A, farbe: RF.blau, breite: 3.2, name: '\\v{a}', namePos: 0.95, versatz: [6, -14] },
                        { typ: 'pfeil', von: O, nach: B, farbe: RF.tinte, breite: 3.2, name: '\\v{b}', namePos: 0.9, versatz: [-14, -6] },
                        { typ: 'winkel', s: O, a: [0, 1, 0], b: B, r: 1.0, farbe: RF.rot, name: 'α', gr: 19 },
                        { typ: 'text', p: d2(0.6, 3.6), text: `|\\v{a}| = 4, |\\v{b}| = 3:  \\v{a}·\\v{b} = 4·3·cos α ≈ ${sp.toLocaleString('de-DE')}`, farbe, gr: 17 },
                        { typ: 'punkt', p: O, voll: true, r: 3, farbe: RF.tinte }
                    ];
                    if (Math.abs(Math.cos(w)) > 0.02) liste.push({ typ: 'rechter', s: F, a: v3.sub(B, F), b: [0, -Math.sign(Math.cos(w)), 0], farbe: RF.grau, g: 0.28 });
                    return liste;
                }
            },

            // Kapitel 12: Schnittwinkel zweier Geraden
            angleLinesCanvas: {
                bereich: [[-1, 3], [-1, 3], [0, 4]], ansicht: { az: -68, el: 14 },
                bau: () => {
                    const u = [2, 1, 2], v = [-1, 4, 8], vk = v3.mul(v, 0.36);
                    return [
                        { typ: 'gerade', p: O, u, farbe: RF.sand, breite: 2, name: 'g', versatz: [10, 10] },
                        { typ: 'gerade', p: O, u: v, farbe: RF.blau, breite: 2, name: 'h', versatz: [12, -6] },
                        { typ: 'pfeil', von: O, nach: v3.mul(u, 0.95), farbe: RF.sand, name: '\\v{u}', versatz: [8, 16] },
                        { typ: 'pfeil', von: O, nach: vk, farbe: RF.blau, name: '\\v{v}', versatz: [-16, 0] },
                        { typ: 'winkel', s: O, a: u, b: v, r: 1.5, farbe: RF.rot, name: 'α ≈ 48,2°' },
                        { typ: 'punkt', p: O, voll: true, r: 3.5, farbe: RF.tinte, name: 'S', versatz: [-12, 10] }
                    ];
                }
            },

            // Kapitel 13: Winkel zwischen Gerade und Ebene
            anglePlaneCanvas: {
                bereich: [[0, 4], [0, 4], [0, 3]], ansicht: { az: -38, el: 20 },
                bau: () => {
                    const S = [2.6, 0.8, 0], u = [0.5, 2, 1.3], uk = v3.mul(u, 1.1), proj = [0.55, 2.2, 0], n = [0, 0, 2.4];
                    return [
                        { typ: 'flaeche', ecken: [[0, 0, 0], [4, 0, 0], [4, 4, 0], [0, 4, 0]], farbe: RF.sand, alpha: 0.13, name: 'E', namePunkt: [3.6, 0.4, 0] },
                        { typ: 'gerade', p: S, u, farbe: RF.blau, breite: 2, name: 'g', versatz: [12, -8], weite: 0.2 },
                        { typ: 'strecke', von: S, nach: v3.add(S, proj), farbe: RF.grau, strich: true, breite: 1.8 },
                        { typ: 'pfeil', von: S, nach: v3.add(S, n), farbe: RF.gruen, name: '\\v{n}', versatz: [-14, 0] },
                        { typ: 'pfeil', von: S, nach: v3.add(S, uk), farbe: RF.blau, name: '\\v{u}', versatz: [14, 4] },
                        { typ: 'winkel', s: S, a: proj, b: u, r: 1.4, farbe: RF.rot, name: 'α' },
                        { typ: 'winkel', s: S, a: n, b: u, r: 0.9, farbe: RF.gruen, name: 'β' },
                        { typ: 'rechter', s: S, a: n, b: proj, farbe: RF.grau },
                        { typ: 'punkt', p: S, voll: true, r: 3.5, farbe: RF.tinte }
                    ];
                }
            },

            // Kapitel 16: Spurpunkte und Spurdreieck von E: 2x1 + 3x2 + x3 = 6
            tracePointsCanvas: {
                bereich: [[0, 4], [0, 3], [0, 6]], schritte: 4, zahlSchritt: 1,
                knoepfe: { zurueck: 'btnPrev9', weiter: 'btnNext9', anzeige: 'stepIndicator9' },
                beiSchritt: n => schrittKarten('step-card9', n),
                bau: () => {
                    const S1 = [3, 0, 0], S2 = [0, 2, 0], S3 = [0, 0, 6];
                    return [
                        { typ: 'ebene', ab: 4, n: [2, 3, 1], p: S1, farbe: RF.sand, alpha: 0.08, rand: 0.2 },
                        { typ: 'flaeche', ab: 4, ecken: [S1, S2, S3], farbe: RF.rot, alpha: 0.16 },
                        { typ: 'strecke', ab: 4, von: S1, nach: S2, farbe: RF.rot, breite: 2.6 },
                        { typ: 'strecke', ab: 4, von: S2, nach: S3, farbe: RF.rot, breite: 2.6 },
                        { typ: 'strecke', ab: 4, von: S3, nach: S1, farbe: RF.rot, breite: 2.6 },
                        { typ: 'punkt', ab: 1, p: S1, farbe: RF.x1, voll: true, r: 5.5, name: 'S_1(3|0|0)', versatz: [-30, 14] },
                        { typ: 'punkt', ab: 2, p: S2, farbe: RF.x2, voll: true, r: 5.5, name: 'S_2(0|2|0)', versatz: [40, 10] },
                        { typ: 'punkt', ab: 3, p: S3, farbe: RF.x3, voll: true, r: 5.5, name: 'S_3(0|0|6)', versatz: [44, 0] }
                    ];
                }
            },

            // Kapitel Abstände A: Punkt P(3|6|6) und Ebene E: x1 + 2x2 + 2x3 = 9
            distPlaneCanvas: {
                bereich: [[-1, 4], [-2, 6], [-2, 6]], schritte: 4,
                knoepfe: { zurueck: 'btnPrevA', weiter: 'btnNextA', anzeige: 'stepA' },
                bau: () => {
                    const P = [3, 6, 6], F = [1, 2, 2], Ps = [-1, -2, -2], n = [1, 2, 2];
                    return [
                        { typ: 'ebene', p: F, n, farbe: RF.sand, alpha: 0.16, bereich: [[-1, 4], [-1, 5], [-1, 5]], name: 'E', namePunkt: [3.5, 1.5, 0.8] },
                        { typ: 'pfeil', von: F, nach: v3.add(F, v3.mul(v3.ein(n), 1.6)), farbe: RF.gruen, name: '\\v{n}', versatz: [-14, 0] },
                        { typ: 'gerade', ab: 1, p: P, u: n, farbe: RF.grau, strich: true, breite: 1.5, name: 'h', versatz: [12, 0], namePos: 0.95 },
                        { typ: 'punkt', p: P, farbe: RF.tinte, name: 'P(3|6|6)', versatz: [10, -14] },
                        { typ: 'punkt', ab: 2, p: F, farbe: RF.blau, voll: true, name: 'F(1|2|2)', versatz: [44, 12] },
                        { typ: 'strecke', ab: 3, von: P, nach: F, farbe: RF.rot, breite: 3.5, name: 'd = 3', versatz: [24, 0] },
                        { typ: 'rechter', ab: 3, s: F, a: v3.sub(P, F), b: [2, -1, 0], farbe: RF.grau },
                        { typ: 'strecke', ab: 4, von: F, nach: Ps, farbe: RF.rot, breite: 2, strich: true },
                        { typ: 'punkt', ab: 4, p: Ps, farbe: RF.tinte, name: 'P\'(−1|−2|−2)', versatz: [-16, 16] }
                    ];
                }
            },

            // Kapitel Abstände B: Punkt P(4|0|5) und Gerade g mit Hilfsebene
            distLineCanvas: {
                bereich: [[0, 5], [0, 4], [0, 6]], schritte: 3,
                knoepfe: { zurueck: 'btnPrevB', weiter: 'btnNextB', anzeige: 'stepB' },
                bau: () => {
                    const P = [4, 0, 5], A = [1, 0, 2], u = [2, 2, 1], F = [3, 2, 3];
                    return [
                        { typ: 'ebene', ab: 1, p: P, n: u, farbe: RF.gruen, alpha: 0.12, bereich: [[2.2, 4.8], [0.6, 3.4], [1.6, 5]], rand: 0, name: 'E_H', namePunkt: [4.6, 3.2, 1.8] },
                        { typ: 'gerade', p: A, u, farbe: RF.sand, breite: 2.2, name: 'g', versatz: [10, -10] },
                        { typ: 'pfeil', von: A, nach: v3.add(A, u), farbe: RF.sand },
                        { typ: 'punkt', p: P, farbe: RF.tinte, name: 'P', versatz: [10, -14] },
                        { typ: 'punkt', ab: 2, p: F, farbe: RF.blau, voll: true, name: 'F', versatz: [14, 10] },
                        { typ: 'strecke', ab: 3, von: P, nach: F, farbe: RF.rot, breite: 3.5, name: 'd = 3', versatz: [-26, 0] },
                        { typ: 'rechter', ab: 3, s: F, a: v3.sub(P, F), b: u, farbe: RF.grau }
                    ];
                }
            },

            // Kapitel Abstände D: windschiefe Geraden und gemeinsames Lot
            distSkewCanvas: {
                bereich: [[-1, 5], [-1, 6], [-3, 4]], schritte: 3, ansicht: { az: -30, el: 16 },
                knoepfe: { zurueck: 'btnPrevD', weiter: 'btnNextD', anzeige: 'stepD' },
                bau: () => {
                    const u = [1, 2, 2], B0 = [3, 6, -3], v = [2, -2, 1], Fg = [1, 2, 2], Fh = [5, 4, -2];
                    return [
                        { typ: 'ebene', ab: 1, p: O, n: [2, 1, -2], farbe: RF.sand, alpha: 0.1, name: 'E_H', namePunkt: [-0.5, 5.5, 2.3] },
                        { typ: 'gerade', p: O, u, farbe: RF.sand, breite: 2.2, name: 'g', versatz: [10, -10] },
                        { typ: 'gerade', p: B0, u: v, farbe: RF.blau, breite: 2.2, name: 'h', versatz: [12, 6], namePos: 0.25 },
                        { typ: 'punkt', ab: 2, p: Fg, farbe: RF.sand, voll: true, name: 'F_g(1|2|2)', versatz: [-46, -14] },
                        { typ: 'punkt', ab: 2, p: Fh, farbe: RF.blau, voll: true, name: 'F_h(5|4|−2)', versatz: [46, 8] },
                        { typ: 'strecke', ab: 3, von: Fg, nach: Fh, farbe: RF.rot, breite: 3.5, name: 'd = 6', versatz: [16, -12] },
                        { typ: 'rechter', ab: 3, s: Fg, a: u, b: v3.sub(Fh, Fg), farbe: RF.grau },
                        { typ: 'rechter', ab: 3, s: Fh, a: v, b: v3.sub(Fg, Fh), farbe: RF.grau }
                    ];
                }
            },

            // Neues Kapitel: Lage zweier Ebenen und Schnittgerade
            lageEbenenCanvas: {
                bereich: [[0, 5], [-1, 4], [-1, 4]], schritte: 3,
                knoepfe: { zurueck: 'btnPrevLE', weiter: 'btnNextLE', anzeige: 'stepLE' },
                bau: () => [
                    { typ: 'ebene', ab: 1, n: [1, 1, 1], p: [4, 0, 0], farbe: RF.sand, alpha: 0.16, name: 'E_1', namePunkt: [0.3, 0.5, 3.6] },
                    { typ: 'ebene', ab: 2, n: [1, -1, 2], p: [2, 0, 0], farbe: RF.blau, alpha: 0.14, name: 'E_2', namePunkt: [4.6, 3.4, 0.2] },
                    { typ: 'gerade', ab: 3, p: [3, 1, 0], u: [3, -1, -2], farbe: RF.rot, breite: 3.2, name: 's', versatz: [12, -10], weite: 0.4 },
                    { typ: 'punkt', ab: 3, p: [3, 1, 0], farbe: RF.rot, voll: true, r: 4, name: '(3|1|0)', versatz: [26, 12] }
                ]
            }
        };
