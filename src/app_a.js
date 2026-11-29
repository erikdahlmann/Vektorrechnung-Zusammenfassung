        // --- Globale Hilfsfunktionen Canvas ---
        // Reihenfolge: Jedes Kapitel nutzt nur, was vorher erklärt wurde.
        const TEILE = {
            1: { name: 'Grundlagen', bild: 't1-grundlagen' },
            2: { name: 'Geraden', bild: 't2-geraden' },
            3: { name: 'Ebenen', bild: 't3-ebenen' },
            4: { name: 'Winkel', bild: 't4-winkel' },
            5: { name: 'Abstände', bild: 't5-abstaende' },
            6: { name: 'Training', bild: 't6-training' }
        };
        const topics = [
            { id: '3d-koord', teil: 1, title: 'Das 3D-Koordinatensystem', text: 'Punkte im Raum mit drei Koordinaten beschreiben und einzeichnen.' },
            { id: 'abstand', teil: 1, title: 'Abstand zwischen Punkten', text: 'Wie weit zwei Punkte auseinanderliegen: der Satz des Pythagoras im Raum.' },
            { id: 'vektorbegriff', teil: 1, title: 'Der Vektorbegriff', text: 'Ein Vektor ist eine Verschiebung. Er hat eine Richtung und eine Länge, aber keinen festen Ort.' },
            { id: 'rechnen-vektoren', teil: 1, title: 'Rechnen mit Vektoren', text: 'Vektoren addieren, vervielfachen und Wege im Raum zusammensetzen.' },
            { id: 'kollinear', teil: 1, title: 'Kollinearität / Lineare Abhängigkeit', text: 'Wann Vektoren in dieselbe Richtung zeigen und wann sie eine Ebene aufspannen.' },
            { id: 'gerade-param', teil: 2, title: 'Die Gerade in Parameterform', text: 'Eine Gerade aus Stützpunkt und Richtung beschreiben.' },
            { id: 'gleichungssysteme', teil: 2, title: 'Lineare Gleichungssysteme', text: 'Gleichungssysteme lösen und das Ergebnis geometrisch deuten.' },
            { id: 'lage-geraden', teil: 2, title: 'Lagebeziehungen zwischen Geraden', text: 'Parallel, identisch, schneidend oder windschief: die Lage zweier Geraden bestimmen.' },
            { id: 'ebene-param', teil: 3, title: 'Die Ebene in Parameterform', text: 'Eine Ebene aus Stützpunkt und zwei Spannvektoren aufbauen.' },
            { id: 'skalarprodukt', teil: 3, title: 'Das Skalarprodukt', text: 'Das Skalarprodukt erkennt rechte Winkel und misst, wie sehr zwei Vektoren in dieselbe Richtung zeigen.' },
            { id: 'ebene-normalen', teil: 3, title: 'Ebenen in Normalenform', text: 'Eine Ebene über einen Vektor beschreiben, der senkrecht auf ihr steht.' },
            { id: 'ebene-koordinaten', teil: 3, title: 'Ebenen in Koordinatenform', text: 'Die kürzeste Form einer Ebenengleichung, ideal für Punktproben und Schnitte.' },
            { id: 'spurpunkte', teil: 3, title: 'Spurpunkte von Ebenen', text: 'Wo eine Ebene die Achsen trifft und wie man sie damit zeichnet.' },
            { id: 'lage-gerade-ebene', teil: 3, title: 'Lage Gerade und Ebene', text: 'Durchstoßen, parallel oder enthalten: die Lage einer Geraden zu einer Ebene.' },
            { id: 'lage-ebenen', teil: 3, title: 'Lage zweier Ebenen', text: 'Parallel, identisch oder mit Schnittgerade. Dazu der Winkel zwischen zwei Ebenen.' },
            { id: 'winkel-geraden', teil: 4, title: 'Winkel zwischen Geraden', text: 'Den Schnittwinkel zweier Geraden mit dem Skalarprodukt berechnen.' },
            { id: 'winkel-gerade-ebene', teil: 4, title: 'Winkel Gerade und Ebene', text: 'Unter welchem Winkel eine Gerade auf eine Ebene trifft.' },
            { id: 'abstandsprobleme', teil: 5, title: 'Abstandsprobleme', text: 'Abstände zwischen Punkten, Geraden und Ebenen, jeweils mit mehreren Lösungswegen.' },
            { id: 'abi-training', teil: 6, title: 'Abitur-Training', text: 'Zwei Aufgaben im Stil des Abiturs: ein Sachkontext, mehrere Teile, alles aus diesem Kurs.' }
        ];

        let activeTopicId = '3d-koord';

        // --- Adressierbare Kapitel ---
        // Jedes Thema bekommt eine eigene Adresse, z. B. .../#abstandsprobleme.
        // Damit lassen sich einzelne Kapitel verlinken, und Zurück und Vorwärts im Browser
        // funktionieren wie erwartet.
        function topicFromHash() {
            let id = location.hash.replace(/^#/, '');
            try { id = decodeURIComponent(id); } catch (e) { /* fehlerhafte Prozentzeichen ignorieren */ }
            return topics.some(t => t.id === id) ? id : null;
        }

        function showTopic(id, updateHash = true) {
            if (!topics.some(t => t.id === id)) return;
            activeTopicId = id;
            besucht.add(id);
            renderNav();
            renderContent();
            const main = document.getElementById('main-content');
            if (main) main.scrollTop = 0;
            setNavOpen(false);
            if (updateHash && location.hash.replace(/^#/, '') !== id) {
                history.pushState(null, '', '#' + id);
            }
        }

        // --- Gestaltung: Kapitelkopf, Fortschritt, Weiter-Knöpfe ---
        // Besuchte Kapitel merkt sich nur dieser Browser.
        const BESUCHT_KEY = 'vektor-besucht';
        const besucht = new Set();
        try { JSON.parse(localStorage.getItem(BESUCHT_KEY) || '[]').forEach(id => besucht.add(id)); } catch (e) {}
        function besuchtSpeichern() { try { localStorage.setItem(BESUCHT_KEY, JSON.stringify([...besucht])); } catch (e) {} }

        const esc = t => t.replace(/[&<>"]/g, z => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[z]));

        let zuletztGezeichnet = null;
        function kapitelGestalten() {
            const main = document.getElementById('main-content');
            const idx = topics.findIndex(t => t.id === activeTopicId);
            const neu = zuletztGezeichnet !== activeTopicId;
            zuletztGezeichnet = activeTopicId;
            besucht.add(activeTopicId); besuchtSpeichern();

            const head = main.querySelector('.topic-head');
            const thema = topics[idx], teil = TEILE[thema.teil];
            if (head) {
                const titel = esc(head.querySelector('h2').textContent.trim());
                head.style.backgroundImage = `url('bilder/${teil.bild}.webp')`;
                head.innerHTML = `<div class="kopf-zeile"><span class="kopf-nummer">${idx + 1}</span><span class="kopf-teil t${thema.teil}">${teil.name}</span></div>
                    <h2>${titel}</h2><p>${esc(thema.text)}</p>`;
                head.classList.toggle('neu', neu);
            }
            if (neu && main.firstElementChild) main.firstElementChild.classList.add('kapitel-ein');

            const pfeilL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
            const pfeilR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
            const vor = topics[idx - 1], nach = topics[idx + 1];
            let knoepfe = '';
            if (vor) knoepfe += `<button type="button" class="voriges" onclick="showTopic('${vor.id}')"><span class="richtung">${pfeilL} Voriges Kapitel</span><span class="ziel">${esc(vor.title)}</span></button>`;
            if (nach) knoepfe += `<button type="button" class="naechstes" onclick="showTopic('${nach.id}')"><span class="richtung">Nächstes Kapitel ${pfeilR}</span><span class="ziel">${esc(nach.title)}</span></button>`;
            main.insertAdjacentHTML('beforeend', `<nav class="kapitel-weiter max-w-5xl mx-auto" aria-label="Kapitel wechseln">${knoepfe}</nav>`);
            lesefortschritt();
        }

        // Blätter unterhalb der ersten Ansicht kommen beim Scrollen herein (einmal je Kapitel)
        let blattBeobachter = null;
        function blaetterBeobachten(main, neu) {
            if (blattBeobachter) blattBeobachter.disconnect();
            if (!neu || !('IntersectionObserver' in window)) return;
            const unten = main.getBoundingClientRect().bottom;
            const blaetter = [...main.querySelectorAll('.bg-mocha-800.rounded-2xl, .kapitel-weiter')]
                .filter(el => !el.parentElement.closest('.bg-mocha-800') && el.getBoundingClientRect().top > unten);
            blattBeobachter = new IntersectionObserver(eintraege => {
                eintraege.forEach(e => {
                    if (!e.isIntersecting) return;
                    e.target.classList.add('blatt-da');
                    e.target.classList.remove('blatt-wartet');
                    blattBeobachter.unobserve(e.target);
                });
            }, { root: main, rootMargin: '0px 0px -8% 0px' });
            blaetter.forEach(el => { el.classList.add('blatt-wartet'); blattBeobachter.observe(el); });
        }

        function lesefortschritt() {
            const main = document.getElementById('main-content');
            const bar = document.querySelector('#lesefortschritt i');
            if (!main || !bar) return;
            const max = main.scrollHeight - main.clientHeight;
            bar.style.transform = `scaleX(${max > 0 ? Math.min(1, main.scrollTop / max) : 0})`;
        }

        // --- UI Hilfsfunktionen ---
        function renderNav() {
            const container = document.getElementById('nav-container');
            container.innerHTML = '';
            const anzahl = topics.filter(t => besucht.has(t.id) || t.id === activeTopicId).length;
            container.insertAdjacentHTML('beforeend', `<div class="nav-fortschritt">${anzahl} von ${topics.length} Kapiteln angesehen<div class="balken"><i style="transform:scaleX(${anzahl / topics.length})"></i></div></div>`);
            topics.forEach((topic, index) => {
                if (index === 0 || topics[index - 1].teil !== topic.teil) {
                    container.insertAdjacentHTML('beforeend', `<div class="nav-teil"><b class="t${topic.teil}">${topic.teil}</b>${TEILE[topic.teil].name}</div>`);
                }
                const btn = document.createElement('button');
                const isActive = topic.id === activeTopicId;
                btn.className = `nav-item ${isActive ? 'active' : ''} ${besucht.has(topic.id) ? 'besucht' : ''}`;
                btn.innerHTML = `<span class="nav-num">${index + 1}</span><span class="nav-t">${topic.title}</span>`
                    + (isActive ? '<svg class="nav-pfeil" viewBox="0 0 22 10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path pathLength="1" d="M1 5h19M15 1l5 4-5 4"/></svg>' : '');
                btn.setAttribute('aria-current', isActive ? 'true' : 'false');
                btn.onclick = () => showTopic(topic.id);
                container.appendChild(btn);
            });
            const label = document.getElementById('navToggleLabel');
            if (label) {
                const nr = topics.findIndex(t => t.id === activeTopicId) + 1;
                label.textContent = 'Kapitel ' + nr;
            }
        }

        // Kapitelliste auf schmalen Displays auf- und zuklappen
        function setNavOpen(open) {
            const container = document.getElementById('nav-container');
            const toggle = document.getElementById('navToggle');
            const icon = document.getElementById('navToggleIcon');
            if (!container || !toggle) return;
            container.classList.toggle('hidden', !open);
            container.classList.toggle('flex', open);
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            if (icon) icon.style.transform = open ? 'rotate(180deg)' : '';
        }

        // --- Übungsaufgaben Renderer ---
        function renderExercises(exList) {
            let html = `<div class="max-w-5xl mx-auto"><div class="blatt mt-16 bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                <h3 class="text-2xl font-bold text-creme-100 mb-1">Übungsaufgaben</h3><p class="text-creme-300 text-base mb-2">Erst selbst auf Papier lösen, dann den Lösungsweg aufklappen.</p>
                <div class="aufgaben-liste">`;
            exList.forEach((ex, i) => {
                html += `
                    <div class="aufgabe-abschnitt">
                        <h4 class="font-bold text-creme-100 mb-3">Aufgabe ${i+1}</h4>
                        <div class="text-creme-200 mb-4 text-sm md:text-base">${ex.q}</div>
                        <details class="group">
                            <summary class="cursor-pointer font-bold text-gold-400 hover:text-[#8a5a12] list-none flex items-center gap-2 select-none bg-mocha-800/50 p-3 rounded-lg border border-mocha-700/50">
                                <svg class="w-5 h-5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                                Lösungsweg anzeigen
                            </summary>
                            <div class="mt-4 pt-4 border-t border-mocha-700 text-creme-200 text-sm md:text-base space-y-3">
                                ${ex.a}
                            </div>
                        </details>
                    </div>`;
            });
            html += `</div></div></div>`;
            return html;
        }

        // Sprungnavigation innerhalb eines Themas (Haupt-Container scrollt, nicht das Fenster)
        function jumpTo17(id) {
            const el = document.getElementById(id);
            const main = document.getElementById('main-content');
            if (!el || !main) return;
            const target = main.scrollTop + el.getBoundingClientRect().top - main.getBoundingClientRect().top - 16;
            main.scrollTo({ top: target, behavior: 'smooth' });
            // Fallback, falls der Browser kein sanftes Scrollen animiert
            setTimeout(() => { if (Math.abs(main.scrollTop - target) > 4) main.scrollTop = target; }, 450);
        }

        // --- Interaktive Aufgaben (mit Auto-Korrektur) ---
        const INT_STORE = {};

        function renderInteractive(list, key) {
            INT_STORE[key] = list;
            let html = `<div class="max-w-5xl mx-auto"><div class="blatt mt-10 bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                <h3 class="text-2xl font-bold text-creme-100 mb-2">Interaktive Aufgaben</h3>
                <p class="text-creme-300 text-base mb-4">Trage deine Lösung ein und klicke auf <strong class="text-creme-100">Prüfen</strong>. Die Farbe zeigt das Niveau: <span class="stufe s1">Basis</span> <span class="stufe s2">Standard</span> <span class="stufe s3">Abiturniveau</span></p>
                <div class="aufgaben-liste">`;
            list.forEach((ex, i) => {
                const STUFEN = { 1: 'Basis', 2: 'Standard', 3: 'Abiturniveau' };
                html += `<div class="int-card aufgabe-abschnitt">
                    <div class="aufgabe-kopf"><h4 class="text-creme-100">Aufgabe ${i + 1}</h4>${ex.stufe ? `<span class="stufe s${ex.stufe}">${STUFEN[ex.stufe]}</span>` : ''}${ex.titel ? `<span class="text-creme-300 text-base font-semibold">${ex.titel}</span>` : ''}</div>
                    <div class="text-creme-200 mb-4 text-base">${ex.q}</div>
                    ${ex.szene && !ex.szeneNach ? `<div class="aufgabe-szene" id="sz_${key}_${i}"><canvas></canvas></div>` : ''}
                    <div class="mb-1">${renderIntInputs(ex, key, i)}</div>
                    <div class="flex flex-wrap items-center gap-3 mt-4">
                        <button class="btn-check" onclick="checkInteractive('${key}',${i})">Prüfen</button>
                        <button class="text-sm text-creme-300 hover:text-creme-100 underline underline-offset-2" onclick="resetInteractive('${key}',${i})">Zurücksetzen</button>
                    </div>
                    <div id="fb_${key}_${i}" class="feedback"></div>
                    ${ex.szene && ex.szeneNach ? `<div class="aufgabe-szene" id="sz_${key}_${i}" hidden><canvas></canvas></div>` : ''}`;
                if (ex.a) {
                    html += `<details class="group mt-4">
                        <summary class="cursor-pointer font-bold text-gold-400 hover:text-[#8a5a12] list-none flex items-center gap-2 select-none bg-mocha-800/50 p-3 rounded-lg border border-mocha-700/50">
                            <svg class="w-5 h-5 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
                            Lösungsweg anzeigen
                        </summary>
                        <div class="mt-4 pt-4 border-t border-mocha-700 text-creme-200 text-base space-y-3">${ex.a}</div>
                    </details>`;
                }
                html += `</div>`;
            });
            html += `</div></div></div>`;
            return html;
        }

        function renderIntInputs(ex, key, i) {
            if (ex.type === 'vec') {
                const labels = ['x₁', 'x₂', 'x₃'];
                let cells = '';
                for (let j = 0; j < 3; j++) {
                    cells += `<input type="text" inputmode="decimal" id="in_${key}_${i}_${j}" class="int-input" placeholder="${labels[j]}" onkeydown="if(event.key==='Enter')checkInteractive('${key}',${i})">`;
                }
                return `<div class="flex items-center gap-3"><span class="text-gold-400 font-bold text-lg">${ex.label || '\\(\\vec{x}=\\)'}</span><div class="vec-input">${cells}</div></div>`;
            }
            if (ex.type === 'num') {
                return `<div class="flex items-center gap-3 flex-wrap">
                    <span class="text-creme-100 font-semibold">${ex.label || 'Ergebnis ='}</span>
                    <input type="text" inputmode="decimal" id="in_${key}_${i}_0" class="int-input" style="max-width:9rem" placeholder="?" onkeydown="if(event.key==='Enter')checkInteractive('${key}',${i})">
                    ${ex.unit ? `<span class="text-creme-300">${ex.unit}</span>` : ''}
                </div>`;
            }
            if (ex.type === 'multi') {
                let cells = '';
                ex.fields.forEach((f, j) => {
                    cells += `<div class="flex items-center gap-2">
                        <span class="text-gold-400 font-semibold">${f}</span>
                        <input type="text" inputmode="decimal" id="in_${key}_${i}_${j}" class="int-input" style="max-width:6.5rem" placeholder="?" onkeydown="if(event.key==='Enter')checkInteractive('${key}',${i})">
                    </div>`;
                });
                return `<div class="flex flex-wrap items-center gap-4">${cells}</div>`;
            }
            if (ex.type === 'choice') {
                let opts = '';
                ex.options.forEach((opt, j) => {
                    opts += `<button type="button" class="choice-opt" id="opt_${key}_${i}_${j}" onclick="selectChoice('${key}',${i},${j})">
                        <span class="dot"></span><span>${opt}</span>
                    </button>`;
                });
                return `<div class="flex flex-col gap-2 max-w-xl">${opts}</div>`;
            }
            return '';
        }

        const CHOICE_SEL = {};
        function selectChoice(key, i, j) {
            CHOICE_SEL[`${key}_${i}`] = j;
            const ex = INT_STORE[key][i];
            ex.options.forEach((_, k) => {
                const el = document.getElementById(`opt_${key}_${i}_${k}`);
                if (el) el.classList.toggle('selected', k === j);
            });
        }

        function setFeedback(key, i, cls, msg) {
            const fb = document.getElementById(`fb_${key}_${i}`);
            if (!fb) return;
            fb.className = 'feedback ' + cls;
            fb.innerHTML = msg;
            if (typeof MathJax !== 'undefined' && MathJax.typesetPromise) {
                MathJax.typesetPromise([fb]).catch(() => {});
            }
        }

        function resetInteractive(key, i) {
            const ex = INT_STORE[key][i];
            if (ex.type === 'choice') {
                delete CHOICE_SEL[`${key}_${i}`];
                ex.options.forEach((_, k) => {
                    const el = document.getElementById(`opt_${key}_${i}_${k}`);
                    if (el) el.classList.remove('selected');
                });
            } else {
                const n = ex.type === 'vec' ? 3 : (ex.type === 'multi' ? ex.fields.length : 1);
                for (let j = 0; j < n; j++) {
                    const el = document.getElementById(`in_${key}_${i}_${j}`);
                    if (el) el.value = '';
                }
            }
            setFeedback(key, i, '', '');
        }

        function checkInteractive(key, i) {
            const ex = INT_STORE[key][i];
            const tol = ex.tol != null ? ex.tol : 1e-6;
            const okMsg = ex.okMsg || 'Richtig!';
            const badMsg = ex.badMsg || 'Noch nicht ganz – rechne nochmal nach oder schau dir den Lösungsweg an.';

            if (ex.type === 'choice') {
                const sel = CHOICE_SEL[`${key}_${i}`];
                if (sel == null) { setFeedback(key, i, 'info', 'Bitte zuerst eine Antwort auswählen.'); return; }
                if (sel === ex.correct) setFeedback(key, i, 'ok', okMsg);
                else setFeedback(key, i, 'bad', badMsg);
                szeneAufdecken(key, i);
                return;
            }

            const n = ex.type === 'vec' ? 3 : (ex.type === 'multi' ? ex.fields.length : 1);
            const vals = [];
            for (let j = 0; j < n; j++) {
                const el = document.getElementById(`in_${key}_${i}_${j}`);
                const raw = el ? el.value.trim().replace(',', '.') : '';
                if (raw === '') { setFeedback(key, i, 'info', 'Bitte alle Felder ausfüllen.'); return; }
                vals.push(parseFloat(raw));
            }
            if (vals.some(isNaN)) { setFeedback(key, i, 'info', 'Bitte nur Zahlen eingeben.'); return; }

            const answer = Array.isArray(ex.answer) ? ex.answer : [ex.answer];
            const correct = vals.every((v, j) => Math.abs(v - answer[j]) <= tol);
            setFeedback(key, i, correct ? 'ok' : 'bad', correct ? okMsg : badMsg);
            szeneAufdecken(key, i);
        }

        // Zeichnung einer Aufgabe: sofort sichtbar oder erst nach dem Prüfen (szeneNach)
        function aufgabenSzenen(key) {
            (INT_STORE[key] || []).forEach((ex, i) => {
                if (!ex.szene || ex.szeneNach) return;
                const box = document.getElementById(`sz_${key}_${i}`);
                if (box) new Raum(box.querySelector('canvas'), ex.szene());
            });
        }
        function szeneAufdecken(key, i) {
            const ex = INT_STORE[key][i];
            if (!ex.szene || !ex.szeneNach) return;
            const box = document.getElementById(`sz_${key}_${i}`);
            if (!box || !box.hidden) return;
            box.hidden = false;
            new Raum(box.querySelector('canvas'), ex.szene());
        }

        function renderContent() {
            const mainDiv = document.getElementById('main-content');
            
            const SEITEN = {
                '3d-koord': getTopic1HTML, 'abstand': getTopic2HTML, 'vektorbegriff': getTopic3HTML, 'rechnen-vektoren': getTopic4HTML,
                'kollinear': getTopic5HTML, 'gerade-param': getTopic6HTML, 'lage-geraden': getTopic7HTML, 'ebene-param': getTopic8HTML,
                'gleichungssysteme': getTopic9HTML, 'lage-gerade-ebene': getTopic10HTML, 'skalarprodukt': getTopic11HTML,
                'winkel-geraden': getTopic12HTML, 'winkel-gerade-ebene': getTopic13HTML, 'ebene-normalen': getTopic14HTML,
                'ebene-koordinaten': getTopic15HTML, 'spurpunkte': getTopic16HTML, 'abstandsprobleme': getTopic17HTML,
                'lage-ebenen': getTopicLageEbenenHTML, 'abi-training': getTopicAbiHTML
            };
            mainDiv.innerHTML = SEITEN[activeTopicId]();

            // Interaktive Aufgaben unten anhängen (nach den Übungsaufgaben)
            if (INTERACTIVE[activeTopicId]) {
                mainDiv.insertAdjacentHTML('beforeend', renderInteractive(INTERACTIVE[activeTopicId], activeTopicId));
            }
            kapitelGestalten();

            const initActiveCanvas = () => {
                try {
                    szenenStarten();
                    aufgabenSzenen(activeTopicId);
                    if (activeTopicId === 'abstand' && typeof initPractice2 === 'function') initPractice2();
                } catch (e) { console.warn('Zeichnungen:', e); }
            };

            // Warten bis MathJax komplett gerendert hat (verhindert das Löschen der Canvas-Bilder)
            if (typeof MathJax !== 'undefined' && typeof MathJax.typesetPromise === 'function') {
                MathJax.typesetPromise([mainDiv]).then(() => {
                    initActiveCanvas();
                }).catch(err => {
                    console.error("MathJax Fehler:", err);
                    initActiveCanvas();
                });
            } else {
                initActiveCanvas();
            }
        }

        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            // Zeichnungen an die neue Größe anpassen, ohne den Schritt zu verlieren
            resizeTimer = setTimeout(() => { RAEUME.forEach(r => { r.w = 0; r.zeichnen(); }); }, 200);
        });
