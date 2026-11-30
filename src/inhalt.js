        // --- HTML Generatoren (Themen 1-17) ---
        function getTopic1HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 1 von 17</div>
                            <h2>Das 3D-Koordinatensystem</h2>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <div class="space-y-6">
                            <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                                <h3 class="text-2xl font-bold text-creme-100 mb-4">Aufbau</h3>
                                <p class="text-lg text-creme-200 mb-4">Um Punkte im Raum darzustellen, erweitern wir das flache x-y-System um eine dritte Dimension. Es besteht aus drei Achsen, die alle senkrecht aufeinander stehen:</p>
                                <ul class="space-y-3 mb-6">
                                    <li class="flex items-center"><span class="w-3 h-3 rounded-full bg-[#c0392b] mr-3"></span><strong class="text-creme-100 mr-2">$x_1$-Achse</strong> (zeigt nach vorne/hinten)</li>
                                    <li class="flex items-center"><span class="w-3 h-3 rounded-full bg-[#2e8b57] mr-3"></span><strong class="text-creme-100 mr-2">$x_2$-Achse</strong> (zeigt nach rechts/links)</li>
                                    <li class="flex items-center"><span class="w-3 h-3 rounded-full bg-[#2b6ca3] mr-3"></span><strong class="text-creme-100 mr-2">$x_3$-Achse</strong> (zeigt nach oben/unten)</li>
                                </ul>
                                <p class="text-creme-200">Ein Punkt wird als $P(x_1 | x_2 | x_3)$ angegeben. Um ihn einzuzeichnen, geht man vom Ursprung $(0|0|0)$ aus nacheinander die Schritte entlang der Achsen.</p>
                            </div>
                            <div class="bg-[#fdf6e8] p-6 rounded-2xl border border-[#f0dcb4]">
                                <h4 class="font-bold text-gold-400 mb-2 flex items-center">
                                    <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                    Zeichen-Tipp fürs Heft
                                </h4>
                                <p class="text-sm text-creme-200">Auf Kästchenpapier zeichnet man die $x_2$- und $x_3$-Achse normal im 90° Winkel. Die $x_1$-Achse zeichnet man diagonal im 45° Winkel. <strong class="text-creme-100">Wichtig:</strong> Eine Längeneinheit auf der $x_1$-Achse entspricht genau einer Kästchendiagonale.</p>
                            </div>
                        </div>
                        <div class="bg-mocha-800 border border-mocha-600 rounded-2xl p-4 shadow-lg flex flex-col items-center">
                            <h3 class="w-full text-center font-bold text-creme-200 mb-2">Interaktives Konstruieren</h3>
                            <p class="text-sm text-creme-300 text-center mb-4">Schrittweise Konstruktion des Punktes P(3 | 4 | 5)</p>
                            <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-[4/3] shadow-inner">
                                <canvas id="coordCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                            <div class="mt-4 flex items-center gap-3 w-full">
                                <button id="btnPrev" class="flex-1 py-2 btn-ghost rounded-lg font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed">Zurück</button>
                                <div class="font-bold text-gold-400 w-24 text-center" id="stepIndicator">Schritt 0/4</div>
                                <button id="btnNext" class="flex-1 py-2 btn-accent text-white rounded-lg font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed">Nächster</button>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Bestimme die Koordinaten des Spiegelpunktes $P'$, wenn der Punkt $P(3|-2|4)$ an der $x_1x_2$-Koordinatenebene gespiegelt wird.",
                    a: "Bei der Spiegelung an der $x_1x_2$-Ebene (dem \"Boden\") bleiben die $x_1$- und $x_2$-Koordinaten unverändert. Nur die Höhe (die $x_3$-Koordinate) wechselt das Vorzeichen. Aus +4 wird also -4.<br><br><strong class='text-gold-300'>Ergebnis: $P'(3|-2|-4)$</strong>"
                },
                {
                    q: "Gegeben sind die Punkte $A(2|0|5)$ und $M(4|3|1)$. $M$ ist der exakte Mittelpunkt der Strecke zwischen $A$ und einem unbekannten Punkt $B$. Berechne die Koordinaten von $B$.",
                    a: "Der Mittelpunkt liegt genau auf der Hälfte. Der Weg von $A$ nach $M$ muss also nochmal von $M$ nach $B$ gegangen werden.<br>Differenz von $A$ zu $M$:<br>$x_1: 4 - 2 = +2$<br>$x_2: 3 - 0 = +3$<br>$x_3: 1 - 5 = -4$<br><br>Diese Differenz addieren wir auf $M$:<br>$B(4+2 | 3+3 | 1-4) \\Rightarrow$ <strong class='text-gold-300'>$B(6|6|-3)$</strong>"
                },
                {
                    q: "Ein Würfel hat die Eckpunkte $A(0|0|0)$ und $G(4|4|4)$. Benenne die Koordinaten der restlichen 6 Eckpunkte.",
                    a: "Da die Seitenlänge des Würfels 4 beträgt, setzen sich die restlichen Punkte aus Kombinationen von 0 und 4 zusammen:<br><br><ul class='list-disc pl-5 mt-2 space-y-1'><li>Auf den Achsen: $B(4|0|0)$, $D(0|4|0)$, $E(0|0|4)$</li><li>In den Ebenen: $C(4|4|0)$, $F(4|0|4)$, $H(0|4|4)$</li></ul>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic2HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 2 von 17</div>
                            <h2>Abstand zwischen Punkten</h2>
                        </div>
                    </div>
                    <div class="flex flex-col lg:flex-row gap-8 items-stretch mb-8">
                        <div class="flex-1 bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 flex flex-col justify-center">
                            <h3 class="text-2xl font-bold text-creme-100 mb-4">Der 3D Pythagoras</h3>
                            <p class="text-lg text-creme-200 mb-4">Den Abstand zweier Punkte $A(a_1|a_2|a_3)$ und $B(b_1|b_2|b_3)$ berechnet man mit einer einfachen Erweiterung des Satzes des Pythagoras auf drei Dimensionen.</p>
                            <div class="bg-[#fdf6e8] border border-amber-500/45 p-5 rounded-xl my-6">
                                <div class="text-xl md:text-2xl font-bold text-center text-[#22201c] math-box">
                                    $$d(A,B) = \\sqrt{(b_1 - a_1)^2 + (b_2 - a_2)^2 + (b_3 - a_3)^2}$$
                                </div>
                            </div>
                            <p class="text-creme-200">Man berechnet die Differenz der jeweiligen Koordinaten, quadriert diese, addiert alles und zieht am Ende die Wurzel.</p>
                        </div>
                        <div class="w-full lg:w-2/5 lg:shrink-0 bg-mocha-900 p-4 rounded-2xl border border-mocha-600 shadow-lg flex flex-col justify-center items-center min-h-[350px]">
                            <div class="relative w-full aspect-[4/3]">
                                <canvas id="distanceCanvas" class="absolute top-0 left-0 w-full h-full rounded-xl"></canvas>
                            </div>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                        <h3 class="text-xl font-bold text-creme-100 mb-4 flex items-center">
                            <svg class="w-6 h-6 mr-2 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
                            Interaktiver Rechner
                        </h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div class="space-y-4">
                                <div class="flex items-center gap-4 bg-mocha-900 p-3 rounded-lg border border-mocha-600">
                                    <span class="font-bold text-creme-100 w-8">A = (</span>
                                    <input type="number" id="a1" value="1" class="w-16 bg-mocha-700 border border-mocha-500 rounded p-1 text-center text-creme-100 focus:outline-none focus:border-gold-400"> <span class="text-mocha-300">|</span>
                                    <input type="number" id="a2" value="2" class="w-16 bg-mocha-700 border border-mocha-500 rounded p-1 text-center text-creme-100 focus:outline-none focus:border-gold-400"> <span class="text-mocha-300">|</span>
                                    <input type="number" id="a3" value="3" class="w-16 bg-mocha-700 border border-mocha-500 rounded p-1 text-center text-creme-100 focus:outline-none focus:border-gold-400">
                                    <span class="font-bold text-creme-100">)</span>
                                </div>
                                <div class="flex items-center gap-4 bg-mocha-900 p-3 rounded-lg border border-mocha-600">
                                    <span class="font-bold text-creme-100 w-8">B = (</span>
                                    <input type="number" id="b1" value="5" class="w-16 bg-mocha-700 border border-mocha-500 rounded p-1 text-center text-creme-100 focus:outline-none focus:border-gold-400"> <span class="text-mocha-300">|</span>
                                    <input type="number" id="b2" value="5" class="w-16 bg-mocha-700 border border-mocha-500 rounded p-1 text-center text-creme-100 focus:outline-none focus:border-gold-400"> <span class="text-mocha-300">|</span>
                                    <input type="number" id="b3" value="3" class="w-16 bg-mocha-700 border border-mocha-500 rounded p-1 text-center text-creme-100 focus:outline-none focus:border-gold-400">
                                    <span class="font-bold text-creme-100">)</span>
                                </div>
                                <button id="calcDistBtn" class="w-full py-3 btn-accent text-white rounded-lg font-bold transition-colors shadow-md">Abstand berechnen</button>
                            </div>
                            <div class="bg-mocha-900 rounded-xl border border-mocha-600 p-5 flex flex-col justify-center min-h-[160px]" id="distResult">
                                <p class="text-mocha-400 text-center italic">Gib Koordinaten ein und klicke auf Berechnen.</p>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Berechne den exakten Abstand zwischen den Punkten $A(1|0|-2)$ und $B(4|4|10)$.",
                    a: "Wir setzen in die Abstandsformel ein:<br><br>$d(A,B) = \\sqrt{(4-1)^2 + (4-0)^2 + (10 - (-2))^2}$<br>$d(A,B) = \\sqrt{3^2 + 4^2 + 12^2}$<br>$d(A,B) = \\sqrt{9 + 16 + 144}$<br>$d(A,B) = \\sqrt{169} =$ <strong class='text-gold-300'>$13$</strong>"
                },
                {
                    q: "Prüfe rechnerisch, ob das Dreieck mit den Eckpunkten $P(1|2|3), Q(5|2|0)$ und $R(1|7|3)$ gleichschenklig ist.",
                    a: "Wir berechnen die Längen aller drei Seiten:<br><br>$|PQ| = \\sqrt{16 + 0 + 9} = \\sqrt{25} = 5$<br>$|PR| = \\sqrt{0 + 25 + 0} = \\sqrt{25} = 5$<br>$|QR| = \\sqrt{16 + 25 + 9} = \\sqrt{50} \\approx 7.07$<br><br>Da $|PQ| = |PR| = 5$, haben zwei Seiten dieselbe Länge. Das Dreieck ist <strong class='text-gold-300'>gleichschenklig</strong>."
                },
                {
                    q: "Bestimme die fehlende Koordinate $x_3$ des Punktes $A(1|2|x_3)$, sodass er vom Punkt $B(1|5|4)$ genau den Abstand $d = 5$ besitzt.",
                    a: "Wir setzen in die Abstandsformel ein und setzen das Ergebnis mit 5 gleich:<br>$5 = \\sqrt{(1-1)^2 + (5-2)^2 + (4-x_3)^2}$<br>$5 = \\sqrt{9 + (4-x_3)^2}$ <em class='text-mocha-300'>| Quadrieren</em><br>$25 = 9 + (4-x_3)^2$ <em class='text-mocha-300'>| -9</em><br>$16 = (4-x_3)^2$ <em class='text-mocha-300'>| Wurzel ziehen</em><br><br>Fall 1: $4 = 4 - x_3 \\Rightarrow$ <strong class='text-gold-300'>$x_3 = 0$</strong><br>Fall 2: $-4 = 4 - x_3 \\Rightarrow$ <strong class='text-gold-300'>$x_3 = 8$</strong><br>Beide Punkte erfüllen die Bedingung."
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic3HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 3 von 17</div>
                            <h2>Der Vektorbegriff</h2>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 flex flex-col justify-center">
                            <h3 class="text-2xl font-bold text-creme-100 mb-4">Länge und Richtung</h3>
                            <p class="text-creme-200 text-lg mb-4">Im Unterschied zu gewöhnlichen Zahlen (Skalaren), die nur einen Wert besitzen, haben Vektoren immer zwei Eigenschaften: <strong class="text-creme-100">Eine Länge</strong> und <strong class="text-creme-100">eine Richtung</strong>.</p>
                            <p class="text-creme-200 text-lg">Anschaulich werden sie durch Pfeile dargestellt. Ein Vektor $\\vec{v}$ stellt die <strong class="text-creme-100">Menge aller Pfeile</strong> im Raum dar, die parallel zueinander sind, in die gleiche Richtung zeigen und gleich lang sind.</p>
                        </div>
                        <div class="bg-mocha-900 border border-mocha-600 rounded-2xl p-6 shadow-lg flex items-center justify-center">
                            <svg viewBox="0 0 300 200" class="w-full max-w-sm">
                                <defs><marker id="arrowGold" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#c9821a" /></marker></defs>
                                <line x1="40" y1="150" x2="120" y2="70" stroke="#c9821a" stroke-width="3" marker-end="url(#arrowGold)"/>
                                <line x1="120" y1="180" x2="200" y2="100" stroke="#c9821a" stroke-width="3" marker-end="url(#arrowGold)"/>
                                <line x1="180" y1="120" x2="260" y2="40" stroke="#c9821a" stroke-width="3" marker-end="url(#arrowGold)"/>
                                <g transform="translate(60, 100)"><text x="0" y="0" fill="#8a5a12" font-weight="bold">v</text><path d="M 0 -12 L 8 -12 L 5 -15 M 8 -12 L 5 -9" stroke="#8a5a12" stroke-width="1.5" fill="none"/></g>
                                <g transform="translate(140, 130)"><text x="0" y="0" fill="#8a5a12" font-weight="bold">v</text><path d="M 0 -12 L 8 -12 L 5 -15 M 8 -12 L 5 -9" stroke="#8a5a12" stroke-width="1.5" fill="none"/></g>
                                <g transform="translate(200, 70)"><text x="0" y="0" fill="#8a5a12" font-weight="bold">v</text><path d="M 0 -12 L 8 -12 L 5 -15 M 8 -12 L 5 -9" stroke="#8a5a12" stroke-width="1.5" fill="none"/></g>
                            </svg>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                        <h3 class="text-2xl font-bold text-creme-100 mb-6">Orts- und Verbindungsvektoren</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="bg-mocha-900 border border-mocha-600 rounded-xl p-5 relative overflow-hidden">
                                <div class="absolute top-0 right-0 w-24 h-24 bg-gold-500/10 rounded-bl-full -mr-4 -mt-4"></div>
                                <h4 class="font-bold text-creme-100 text-lg mb-2 relative z-10">Ortsvektor</h4>
                                <p class="text-creme-200 text-sm mb-4 relative z-10">Verbindet den Ursprung $O(0|0|0)$ mit einem Punkt $P$. Die Koordinaten des Vektors entsprechen genau den Koordinaten des Punktes.</p>
                                <div class="text-center font-bold text-[#22201c]">$$\\vec{p} = \\vec{OP} = \\begin{pmatrix} p_1 \\\\ p_2 \\\\ p_3 \\end{pmatrix}$$</div>
                            </div>
                            <div class="bg-mocha-900 border border-mocha-600 rounded-xl p-5 relative overflow-hidden">
                                <div class="absolute top-0 right-0 w-24 h-24 bg-green-500/10 rounded-bl-full -mr-4 -mt-4"></div>
                                <h4 class="font-bold text-creme-100 text-lg mb-2 relative z-10">Verbindungsvektor</h4>
                                <p class="text-creme-200 text-sm mb-4 relative z-10">Verbindet zwei Punkte $A$ und $B$. Man rechnet immer <strong class="text-creme-100">"Spitze minus Fuß"</strong>.</p>
                                <div class="text-center font-bold text-[#1f6e43]">$$\\vec{AB} = \\vec{b} - \\vec{a} = \\begin{pmatrix} b_1 - a_1 \\\\ b_2 - a_2 \\\\ b_3 - a_3 \\end{pmatrix}$$</div>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Bestimme den Verbindungsvektor $\\vec{PQ}$ und seinen Gegenvektor $\\vec{QP}$ für die Punkte $P(2|-1|4)$ und $Q(5|2|-2)$.",
                    a: "Spitze minus Fuß rechnend gilt:<br>$\\vec{PQ} = \\begin{pmatrix} 5-2 \\\\ 2-(-1) \\\\ -2-4 \\end{pmatrix} =$ <strong class='text-gold-300'>$\\begin{pmatrix} 3 \\\\ 3 \\\\ -6 \\end{pmatrix}$</strong><br><br>Der Gegenvektor hat exakt umgedrehte Vorzeichen:<br>$\\vec{QP} =$ <strong class='text-[#c0392b]'>$\\begin{pmatrix} -3 \\\\ -3 \\\\ 6 \\end{pmatrix}$</strong>"
                },
                {
                    q: "Gegeben sind die Punkte $A(1|2|3)$ und $B(4|6|2)$ sowie $C(-2|0|5)$ und $D(1|4|4)$. Zeige, dass die Vektoren $\\vec{AB}$ und $\\vec{CD}$ den gleichen Repräsentanten (also denselben Vektor) beschreiben.",
                    a: "Wir berechnen beide Verbindungsvektoren:<br>$\\vec{AB} = \\begin{pmatrix} 3 \\\\ 4 \\\\ -1 \\end{pmatrix} \\quad$ und $\\quad \\vec{CD} = \\begin{pmatrix} 3 \\\\ 4 \\\\ -1 \\end{pmatrix}$<br><br>Da $\\vec{AB} = \\vec{CD}$ gilt, beschreiben beide Punktpaare im Raum <strong class='text-gold-300'>exakt denselben Vektor</strong>."
                },
                {
                    q: "Die Punkte $A(1|1|1), B(4|2|0)$ und $C(5|6|1)$ bilden drei Ecken eines Parallelogramms. Bestimme den fehlenden Punkt $D$.",
                    a: `In einem Parallelogramm sind gegenüberliegende Seiten parallel und gleich lang. Es gilt also: $\\vec{AD} = \\vec{BC}$.<br><br>
                        <svg viewBox="0 0 200 120" class="w-full max-w-[200px] my-3 mx-auto bg-mocha-800 rounded-lg border border-mocha-600">
                            <defs><marker id="arrG" markerWidth="6" markerHeight="4" refX="5" refY="2" orient="auto"><polygon points="0 0, 6 2, 0 4" fill="#2e8b57" /></marker></defs>
                            <path d="M 40 90 L 120 90 L 160 30 L 80 30 Z" fill="rgba(251, 191, 36, 0.15)" stroke="#c9821a" stroke-width="2"/>
                            <text x="30" y="105" fill="#22201c" font-size="12">A</text>
                            <text x="125" y="105" fill="#22201c" font-size="12">B</text>
                            <text x="165" y="25" fill="#22201c" font-size="12">C</text>
                            <text x="65" y="25" fill="#22201c" font-size="12">D</text>
                            <line x1="40" y1="90" x2="80" y2="30" stroke="#2e8b57" stroke-width="2" marker-end="url(#arrG)"/>
                            <line x1="120" y1="90" x2="160" y2="30" stroke="#2e8b57" stroke-width="2" marker-end="url(#arrG)"/>
                        </svg>
                        Wir berechnen $\\vec{BC} = \\begin{pmatrix} 1 \\\\ 4 \\\\ 1 \\end{pmatrix}$.<br><br>$\\vec{OD} = \\vec{OA} + \\vec{BC} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 4 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 5 \\\\ 2 \\end{pmatrix}$<br><strong class='text-gold-300'>Ergebnis: $D(2|5|2)$</strong>`
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic4HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 4 von 17</div>
                            <h2>Rechnen mit Vektoren</h2>
                        </div>
                    </div>
                    <div class="mb-12">
                        <h3 class="text-2xl font-bold text-creme-100 mb-6 border-b border-mocha-600 pb-2">A. Addition und Subtraktion</h3>
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                            <h4 class="text-xl font-bold text-creme-100 mb-4">Rechnerische Lösung</h4>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                                <div class="bg-[#fdf6e8] border border-amber-500/45 p-6 rounded-xl">
                                    <div class="text-2xl text-center font-bold text-[#22201c]">$$\\vec{a} \\pm \\vec{b} = \\begin{pmatrix} a_1 \\pm b_1 \\\\ a_2 \\pm b_2 \\\\ a_3 \\pm b_3 \\end{pmatrix}$$</div>
                                </div>
                                <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 h-full flex flex-col justify-center">
                                    <h5 class="font-bold text-creme-100 mb-2">Beispiel:</h5>
                                    <div class="text-lg text-center font-bold text-creme-200 overflow-x-auto">$$\\begin{pmatrix} 2 \\\\ 1 \\\\ 4 \\end{pmatrix} + \\begin{pmatrix} 3 \\\\ -2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ -1 \\\\ 5 \\end{pmatrix}$$</div>
                                </div>
                            </div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div class="bg-mocha-800 border border-mocha-600 rounded-2xl p-6 shadow-lg flex flex-col items-center text-center">
                                <h4 class="text-xl font-bold text-creme-100 mb-3">Geometrische Addition</h4>
                                <p class="text-creme-200 mb-4">Man hängt den Fuß des zweiten Vektors an die Spitze des ersten Vektors (<strong class="text-creme-100">"Spitze-an-Fuß"-Regel</strong>).</p>
                                <svg viewBox="0 0 200 150" class="w-full max-w-[250px] mx-auto mt-auto">
                                    <defs>
                                        <marker id="arrAdd1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#c9821a" /></marker>
                                        <marker id="arrAdd2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#2e8b57" /></marker>
                                        <marker id="arrAdd3" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#c0392b" /></marker>
                                    </defs>
                                    <line x1="30" y1="110" x2="120" y2="110" stroke="#c9821a" stroke-width="3" marker-end="url(#arrAdd1)"/>
                                    <line x1="120" y1="110" x2="80" y2="40" stroke="#2e8b57" stroke-width="3" marker-end="url(#arrAdd2)"/>
                                    <line x1="30" y1="110" x2="80" y2="40" stroke="#c0392b" stroke-width="3" stroke-dasharray="4,4" marker-end="url(#arrAdd3)"/>
                                    <circle cx="30" cy="110" r="4" fill="#8a857c"/>
                                </svg>
                            </div>
                            <div class="bg-mocha-800 border border-mocha-600 rounded-2xl p-6 shadow-lg flex flex-col items-center text-center">
                                <h4 class="text-xl font-bold text-creme-100 mb-3">Geometrische Subtraktion</h4>
                                <p class="text-creme-200 mb-4">Um $\\vec{a} - \\vec{b}$ zu bilden, legt man die Fußpunkte beider Vektoren an denselben Startpunkt.</p>
                                <svg viewBox="0 0 200 150" class="w-full max-w-[250px] mx-auto mt-auto">
                                    <defs>
                                        <marker id="arrSub1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#c9821a" /></marker>
                                        <marker id="arrSub2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#2e8b57" /></marker>
                                        <marker id="arrSub3" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#c0392b" /></marker>
                                    </defs>
                                    <line x1="50" y1="110" x2="150" y2="110" stroke="#c9821a" stroke-width="3" marker-end="url(#arrSub1)"/>
                                    <line x1="50" y1="110" x2="90" y2="40" stroke="#2e8b57" stroke-width="3" marker-end="url(#arrSub2)"/>
                                    <line x1="90" y1="40" x2="150" y2="110" stroke="#c0392b" stroke-width="3" stroke-dasharray="4,4" marker-end="url(#arrSub3)"/>
                                    <circle cx="50" cy="110" r="4" fill="#8a857c"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                    <div>
                        <h3 class="text-2xl font-bold text-creme-100 mb-6 border-b border-mocha-600 pb-2">B. Skalare Multiplikation</h3>
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                            <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 flex flex-col">
                                <h4 class="text-xl font-bold text-creme-100 mb-4">Rechnerische Lösung</h4>
                                <div class="bg-[#fdf6e8] border border-amber-500/45 p-6 rounded-xl mb-6">
                                    <div class="text-2xl text-center font-bold text-[#22201c]">$$k \\cdot \\vec{a} = \\begin{pmatrix} k \\cdot a_1 \\\\ k \\cdot a_2 \\\\ k \\cdot a_3 \\end{pmatrix}$$</div>
                                </div>
                            </div>
                            <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                                <h4 class="text-xl font-bold text-creme-100 mb-4">Geometrische Bedeutung</h4>
                                <ul class="space-y-4 text-creme-200 mb-8">
                                    <li class="flex items-start">
                                        <span class="bg-[#eef8f1] text-[#1f6e43] px-2 py-1 rounded text-sm font-bold mr-3 border border-[#b9e0c8] w-16 text-center">|k| > 1</span>
                                        <span>Der Vektor wird <strong class="text-creme-100">gestreckt</strong>.</span>
                                    </li>
                                    <li class="flex items-start">
                                        <span class="bg-[#eef4f9] text-[#2b6ca3] px-2 py-1 rounded text-sm font-bold mr-3 border border-[#cdddea] w-16 text-center">&lt; 1</span>
                                        <span>Der Vektor wird <strong class="text-creme-100">gestaucht</strong>.</span>
                                    </li>
                                    <li class="flex items-start">
                                        <span class="bg-[#fdf3f1] text-[#c0392b] px-2 py-1 rounded text-sm font-bold mr-3 border border-[#f1c9c1] w-16 text-center">k &lt; 0</span>
                                        <span>Richtung um 180° umgedreht (<strong class="text-creme-100">Gegenrichtung</strong>).</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Gegeben sind $\\vec{a} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix}$ und $\\vec{b} = \\begin{pmatrix} 0 \\\\ 3 \\\\ 1 \\end{pmatrix}$. Berechne den Vektor $\\vec{x} = 2\\vec{a} - 3\\vec{b}$.",
                    a: "Wir setzen die Vektoren ein und multiplizieren komponentenweise:<br><br>$\\vec{x} = 2 \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} - 3 \\begin{pmatrix} 0 \\\\ 3 \\\\ 1 \\end{pmatrix}$<br><br>$\\vec{x} = \\begin{pmatrix} 4 \\\\ -2 \\\\ 8 \\end{pmatrix} - \\begin{pmatrix} 0 \\\\ 9 \\\\ 3 \\end{pmatrix} =$ <strong class='text-gold-300'>$\\begin{pmatrix} 4 \\\\ -11 \\\\ 5 \\end{pmatrix}$</strong>"
                },
                {
                    q: "Begründe mit einer Vektorkette (Pfadregel), dass für den Mittelpunkt $M$ der Strecke $\\overline{AB}$ gilt: $\\vec{OM} = \\vec{OA} + \\frac{1}{2}\\vec{AB}$",
                    a: "Geometrisch startet man im Ursprung $O$, geht zuerst zum Punkt $A$ (das entspricht dem Vektor $\\vec{OA}$) und von dort aus genau die **Hälfte** des Weges in Richtung $B$ (das entspricht $\\frac{1}{2}\\vec{AB}$). Da man durch diese aneinandergehängten Vektoren exakt den Punkt $M$ erreicht, entspricht diese Summe dem Ortsvektor $\\vec{OM}$."
                },
                {
                    q: "Drei Kräfte greifen an einem Punkt an: $\\vec{F}_1 = \\begin{pmatrix} 5 \\\\ 0 \\\\ -2 \\end{pmatrix}$, $\\vec{F}_2 = \\begin{pmatrix} -2 \\\\ 4 \\\\ 1 \\end{pmatrix}$. Bestimme die Kraft $\\vec{F}_3$, sodass sich alle Kräfte aufheben (Kräftegleichgewicht).",
                    a: "Ein Kräftegleichgewicht bedeutet, dass die Summe aller Vektoren den Nullvektor ergeben muss:<br>$\\vec{F}_1 + \\vec{F}_2 + \\vec{F}_3 = \\vec{0}$<br><br>$\\vec{F}_3 = - \\vec{F}_1 - \\vec{F}_2$<br>$\\vec{F}_3 = \\begin{pmatrix} -5 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ -4 \\\\ -1 \\end{pmatrix} =$ <strong class='text-gold-300'>$\\begin{pmatrix} -3 \\\\ -4 \\\\ 1 \\end{pmatrix}$</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic5HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 5 von 17</div>
                            <h2>Kollinearität / Lineare Abhängigkeit</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <h3 class="text-2xl font-bold text-creme-100 mb-4">Wann sind Vektoren kollinear?</h3>
                        <p class="text-lg text-creme-200 mb-6">Zwei Vektoren $\\vec{a}$ und $\\vec{b}$ heißen <strong class="text-creme-100">kollinear</strong>, wenn sie sich durch skalare Multiplikation ineinander überführen lassen. Geometrisch bedeutet das: Sie verlaufen parallel (oder anti-parallel) zueinander.</p>
                        <div class="bg-[#fdf6e8] border border-amber-500/45 p-6 rounded-xl mb-4 w-full lg:w-1/2">
                            <div class="text-2xl text-center font-bold text-[#22201c]">$$\\vec{a} = k \\cdot \\vec{b}$$</div>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
                        <div class="lg:col-span-3 flex flex-col gap-4">
                            <h4 class="text-xl font-bold text-creme-100 mb-1">Visualisierung: Linearkombination</h4>
                            <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-[5/4] shadow-inner">
                                <canvas id="collinearCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                            <div class="flex items-center gap-3 w-full bg-mocha-800 p-3 rounded-lg border border-mocha-600">
                                <button id="btnPrev3" class="flex-1 py-2 btn-ghost rounded-lg font-medium transition-colors disabled:opacity-30">Zurück</button>
                                <button id="btnNext3" class="flex-1 py-2 btn-accent text-white rounded-lg font-medium transition-colors disabled:opacity-30">Nächster</button>
                            </div>
                        </div>
                        <div class="lg:col-span-2 bg-mocha-800 p-6 rounded-2xl border border-mocha-600 h-full shadow-lg">
                            <h4 class="text-xl font-bold text-creme-100 mb-4">Was ist eine Linearkombination?</h4>
                            <p class="text-sm text-creme-200 mb-6">Wenn zwei Vektoren <strong class="text-creme-100">nicht kollinear</strong> sind, spannen sie gemeinsam eine flache Ebene im 3D-Raum auf. Jeder beliebige Vektor $\\vec{c}$, der in dieser Ebene liegt, lässt sich als Mix aus den ersten beiden zusammensetzen:</p>
                            <div class="text-center font-bold text-[#22201c] bg-mocha-900 p-3 rounded-lg mb-6 border border-mocha-600">$$\\vec{c} = r \\cdot \\vec{a} + s \\cdot \\vec{b}$$</div>
                            <div id="stepExplanations3" class="space-y-4">
                                <div class="step-card3 bg-mocha-900 p-4 rounded-xl border border-mocha-600/45 transition-all duration-300" data-step="1">
                                    <strong class="text-[#2b6ca3] block mb-1">Schritt 1: Grundlagen</strong>
                                    <span class="text-sm text-creme-200">Zwei linear unabhängige Vektoren $\\vec{a}$ und $\\vec{b}$.</span>
                                </div>
                                <div class="step-card3 bg-mocha-900 p-4 rounded-xl border border-mocha-600/45 transition-all duration-300 opacity-40" data-step="2">
                                    <strong class="text-creme-100 block mb-1">Schritt 2: Die Ebene</strong>
                                    <span class="text-sm text-creme-200">Sie spannen ein Gitter / eine Ebene auf.</span>
                                </div>
                                <div class="step-card3 bg-mocha-900 p-4 rounded-xl border border-mocha-600/45 transition-all duration-300 opacity-40" data-step="3">
                                    <strong class="text-[#c0392b] block mb-1">Schritt 3: Zusammensetzen</strong>
                                    <span class="text-sm text-creme-200">$\\vec{c}$ ist eine Linearkombination aus $\\vec{a}$ und $\\vec{b}$.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Prüfe rechnerisch, ob die Vektoren $\\vec{a} = \\begin{pmatrix} -2 \\\\ 5 \\\\ 3 \\end{pmatrix}$ und $\\vec{b} = \\begin{pmatrix} 6 \\\\ -15 \\\\ -9 \\end{pmatrix}$ kollinear sind.",
                    a: "Wir prüfen den Ansatz $\\vec{b} = k \\cdot \\vec{a}$:<br><br>I: $\\quad 6 = k \\cdot (-2) \\Rightarrow k = -3$<br>II: $\\quad -15 = k \\cdot 5 \\Rightarrow k = -3$<br>III: $\\quad -9 = k \\cdot 3 \\Rightarrow k = -3$<br><br>Da für alle Zeilen derselbe Faktor $k=-3$ herauskommt, sind die Vektoren <strong class='text-gold-300'>kollinear</strong> (sie zeigen in entgegengesetzte Richtungen, da $k$ negativ ist)."
                },
                {
                    q: "Zeige, dass die drei Punkte $A(1|1|2), B(3|5|4)$ und $C(7|13|8)$ auf einer gemeinsamen Geraden liegen.",
                    a: "Drei Punkte liegen auf einer Geraden, wenn ihre Verbindungsvektoren kollinear (parallel) sind. Wir prüfen $\\vec{AB}$ und $\\vec{AC}$:<br><br>$\\vec{AB} = \\begin{pmatrix} 2 \\\\ 4 \\\\ 2 \\end{pmatrix} \\quad$ und $\\quad \\vec{AC} = \\begin{pmatrix} 6 \\\\ 12 \\\\ 6 \\end{pmatrix}$<br><br>Ansatz: $\\vec{AC} = k \\cdot \\vec{AB}$<br>Man sieht sofort: $3 \\cdot \\begin{pmatrix} 2 \\\\ 4 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 12 \\\\ 6 \\end{pmatrix}$. Da der Faktor $k=3$ für alle Komponenten gilt, sind die Vektoren parallel. Da sie zudem den gemeinsamen Startpunkt $A$ haben, <strong class='text-gold-300'>liegen alle drei Punkte auf einer Geraden</strong>."
                },
                {
                    q: "Für welchen Wert des Parameters $t$ sind die Vektoren $\\vec{u} = \\begin{pmatrix} 4 \\\\ t \\\\ 2 \\end{pmatrix}$ und $\\vec{v} = \\begin{pmatrix} 10 \\\\ 15 \\\\ 5 \\end{pmatrix}$ linear abhängig?",
                    a: "Linear abhängig = kollinear. Wir setzen an: $\\vec{v} = k \\cdot \\vec{u}$<br><br>I: $\\quad 10 = k \\cdot 4 \\Rightarrow k = 2.5$<br>III: $\\quad 5 = k \\cdot 2 \\Rightarrow k = 2.5$<br><br>Mit diesem gesicherten $k$ gehen wir in die zweite Zeile:<br>II: $\\quad 15 = 2.5 \\cdot t$<br>$t = \\frac{15}{2.5} =$ <strong class='text-gold-300'>$6$</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic6HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 6 von 17</div>
                            <h2>Die Gerade in Parameterform</h2>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                            <h3 class="text-2xl font-bold text-creme-100 mb-4">Aufbau der Gleichung</h3>
                            <p class="text-creme-200 mb-6">Eine Gerade im Raum ist nicht mehr einfach $y = mx+b$. Sie wird durch eine Vektorgleichung beschrieben, die man wie eine Wegbeschreibung liest:</p>
                            <div class="bg-mocha-900 border border-mocha-600 p-5 rounded-xl mb-6 relative overflow-hidden text-center text-xl font-bold text-[#22201c] tracking-widest math-box">
                                $$g: \\vec{x} = \\vec{p} + r \\cdot \\vec{u}$$
                            </div>
                            <ul class="space-y-4 text-creme-200">
                                <li class="flex gap-4 items-start"><span class="text-gold-400 font-bold text-lg">$\\vec{x}$</span><span>Ortsvektor zu einem <strong class="text-creme-100">beliebigen Punkt</strong> auf der Geraden.</span></li>
                                <li class="flex gap-4 items-start"><span class="text-[#4a5aa8] font-bold text-lg">$\\vec{p}$</span><span>Der <strong class="text-creme-100">Stützvektor</strong>. Er zeigt vom Ursprung zu einem Startpunkt.</span></li>
                                <li class="flex gap-4 items-start"><span class="text-[#1f6e43] font-bold text-lg">$\\vec{u}$</span><span>Der <strong class="text-creme-100">Richtungsvektor</strong>. Er gibt an, in welche Richtung die Gerade verläuft.</span></li>
                                <li class="flex gap-4 items-start"><span class="text-[#b03a6a] font-bold text-lg">$r$</span><span>Der <strong class="text-creme-100">Parameter</strong>. Er skaliert den Richtungsvektor und lässt uns so die gesamte Gerade abfahren.</span></li>
                            </ul>
                        </div>
                        <div class="bg-mocha-800 border border-mocha-600 rounded-2xl p-4 shadow-lg flex flex-col items-center">
                            <h3 class="w-full text-center font-bold text-creme-200 mb-4">Geometrische Interpretation</h3>
                            <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-[4/3] shadow-inner">
                                <canvas id="lineCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                            <div class="mt-4 flex items-center gap-3 w-full">
                                <button id="btnPrev4" class="flex-1 py-2 btn-ghost rounded-lg font-medium transition-colors disabled:opacity-30">Zurück</button>
                                <div class="font-bold text-gold-400 w-24 text-center" id="stepIndicator4">Schritt 0/5</div>
                                <button id="btnNext4" class="flex-1 py-2 btn-accent text-white rounded-lg font-medium transition-colors disabled:opacity-30">Nächster</button>
                            </div>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mt-8">
                        <h3 class="text-2xl font-bold text-creme-100 mb-6">Gerade aus zwei Punkten bestimmen</h3>
                        <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                            <div class="lg:col-span-3">
                                <div class="bg-[#fdf6e8] p-4 rounded-xl text-center math-box">
                                    $$g: \\vec{x} = \\vec{p} + r \\cdot (\\vec{q} - \\vec{p})$$
                                </div>
                                <ol class="mt-4 space-y-2 text-creme-200 list-decimal pl-5">
                                    <li>Einen der beiden Punkte wählen, hier $P$: sein Ortsvektor $\\vec p$ ist der Stützvektor.</li>
                                    <li>Den zweiten Punkt $Q$ einzeichnen.</li>
                                    <li>Den Verbindungsvektor $\\vec u=\\vec{PQ}=\\vec q-\\vec p$ als Richtungsvektor nehmen.</li>
                                    <li>Mit dem Parameter $r$ durchläuft $\\vec x$ alle Punkte der Geraden $g$.</li>
                                </ol>
                            </div>
                            <div class="lg:col-span-2 flex flex-col items-center">
                                <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-square">
                                    <canvas id="lineTwoPointsCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Stelle eine Geradengleichung $g$ auf, die durch die Punkte $A(2|-1|4)$ und $B(5|0|2)$ verläuft.",
                    a: "Wir wählen den Ortsvektor von $A$ als Stützvektor $\\vec{p}$. Den Richtungsvektor $\\vec{u}$ berechnen wir als Verbindungsvektor $\\vec{AB}$:<br><br>$\\vec{u} = \\vec{b} - \\vec{a} = \\begin{pmatrix} 5-2 \\\\ 0-(-1) \\\\ 2-4 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 1 \\\\ -2 \\end{pmatrix}$<br><br>Die Geradengleichung lautet somit:<br><strong class='text-gold-300'>$g: \\vec{x} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} + r \\cdot \\begin{pmatrix} 3 \\\\ 1 \\\\ -2 \\end{pmatrix}$</strong>"
                },
                {
                    q: "Prüfe mit einer Punktprobe, ob der Punkt $P(8|1|0)$ auf der soeben erstellten Geraden $g$ liegt.",
                    a: "Wir setzen den Ortsvektor von $P$ für $\\vec{x}$ in die Geradengleichung ein:<br>$\\begin{pmatrix} 8 \\\\ 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} + r \\cdot \\begin{pmatrix} 3 \\\\ 1 \\\\ -2 \\end{pmatrix}$<br><br>Das führt zu einem LGS (jede Zeile einzeln betrachten):<br>I: $\\quad 8 = 2 + 3r \\Rightarrow 6 = 3r \\Rightarrow r = 2$<br>II: $\\quad 1 = -1 + 1r \\Rightarrow 2 = 1r \\Rightarrow r = 2$<br>III: $\\quad 0 = 4 - 2r \\Rightarrow -4 = -2r \\Rightarrow r = 2$<br><br>Da wir für alle drei Zeilen denselben Parameterwert $r=2$ erhalten, führt der Parameter zu einem eindeutigen Ergebnis. <strong class='text-gold-300'>Der Punkt P liegt auf der Geraden g.</strong>"
                },
                {
                    q: "Berechne den Spurpunkt der Geraden $h: \\vec{x} = \\begin{pmatrix} 0 \\\\ 3 \\\\ 8 \\end{pmatrix} + t \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ -4 \\end{pmatrix}$ mit der $x_1x_2$-Ebene (Boden).",
                    a: "Ein Punkt auf der $x_1x_2$-Ebene hat immer die Höhe null, d.h. $x_3 = 0$. Wir setzen die 3. Zeile der Gerade gleich null:<br><br>III: $\\quad 0 = 8 - 4t \\Rightarrow 4t = 8 \\Rightarrow t = 2$<br><br>Diesen Parameterwert $t=2$ setzen wir nun in die Zeilen I und II ein, um die restlichen Koordinaten zu finden:<br>I: $\\quad x_1 = 0 + 2\\cdot2 = 4$<br>II: $\\quad x_2 = 3 + 2\\cdot(-1) = 1$<br><br><strong class='text-gold-300'>Der Spurpunkt lautet $S_{12}(4|1|0)$</strong>."
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic7HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 7 von 17</div>
                            <h2>Lagebeziehungen zwischen Geraden</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <p class="text-lg text-creme-200 mb-6">Zwei Geraden im 3D-Raum können genau vier verschiedene Lagebeziehungen zueinander haben. Der systematische Prüfalgorithmus erfolgt in zwei Hauptschritten.</p>
                        <div class="bg-mocha-900 p-6 rounded-xl border border-mocha-600 overflow-x-auto">
                            <div class="min-w-[600px] flex flex-col items-center">
                                <div class="bg-mocha-700 text-creme-100 font-bold py-2 px-6 rounded-lg mb-4 border border-mocha-500">Sind die Richtungsvektoren kollinear? (k-Prüfung)</div>
                                <div class="flex w-full justify-around relative">
                                    <div class="absolute top-0 left-1/4 w-1/2 h-8 border-t-2 border-l-2 border-r-2 border-mocha-500 rounded-t-lg -mt-4"></div>
                                    <div class="flex flex-col items-center w-1/2 mt-4 px-4 border-r border-mocha-600/50">
                                        <div class="bg-[#eef8f1] text-[#1f6e43] font-bold py-1 px-4 rounded border border-[#b9e0c8] mb-4">JA (parallel)</div>
                                        <div class="text-sm text-creme-200 text-center mb-4">Liegt der Stützpunkt von h auf g? <br>(Punktprobe)</div>
                                        <div class="flex w-full justify-between mt-2 text-center text-sm gap-2">
                                            <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600 w-1/2"><strong class="text-[#1f6e43] block mb-1">JA</strong>Identisch (g = h)</div>
                                            <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600 w-1/2"><strong class="text-[#a23227] block mb-1">NEIN</strong>Echt parallel (g || h)</div>
                                        </div>
                                    </div>
                                    <div class="flex flex-col items-center w-1/2 mt-4 px-4">
                                        <div class="bg-[#fdf3f1] text-[#c0392b] font-bold py-1 px-4 rounded border border-[#f1c9c1] mb-4">NEIN (nicht parallel)</div>
                                        <div class="text-sm text-creme-200 text-center mb-4">Gleichsetzen: g = h <br>(LGS lösen)</div>
                                        <div class="flex w-full justify-between mt-2 text-center text-sm gap-2">
                                            <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600 w-1/2"><strong class="text-[#1f6e43] block mb-1">Lösbar</strong>Schnittpunkt</div>
                                            <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600 w-1/2"><strong class="text-[#a23227] block mb-1">Unlösbar</strong>Windschief</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Gegeben sind $g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + r \\begin{pmatrix} -2 \\\\ 4 \\\\ 0 \\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix} 0 \\\\ 4 \\\\ 3 \\end{pmatrix} + s \\begin{pmatrix} 1 \\\\ -2 \\\\ 0 \\end{pmatrix}$. Zeige, dass $g$ und $h$ identisch sind.",
                    a: "<strong class='text-creme-100'>1. Kollinearität prüfen:</strong><br>$\\begin{pmatrix} -2 \\\\ 4 \\\\ 0 \\end{pmatrix} = -2 \\cdot \\begin{pmatrix} 1 \\\\ -2 \\\\ 0 \\end{pmatrix}$. Die Richtungsvektoren sind kollinear. Die Geraden sind also parallel.<br><br><strong class='text-creme-100'>2. Punktprobe:</strong><br>Wir prüfen, ob der Stützpunkt von $h$ auf $g$ liegt:<br>$\\begin{pmatrix} 0 \\\\ 4 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + r \\begin{pmatrix} -2 \\\\ 4 \\\\ 0 \\end{pmatrix}$<br>I: $0 = 1 - 2r \\Rightarrow 2r = 1 \\Rightarrow r = 0.5$<br>II: $4 = 2 + 4r \\Rightarrow 2 = 4r \\Rightarrow r = 0.5$<br>III: $3 = 3 + 0 \\Rightarrow 3 = 3$ (Wahre Aussage)<br><br>Da die Punktprobe aufgeht, haben die parallelen Geraden einen gemeinsamen Punkt. Sie sind <strong class='text-gold-300'>identisch</strong>."
                },
                {
                    q: "Ermittle den Schnittpunkt der Geraden $g: \\vec{x} = \\begin{pmatrix} 4 \\\\ 1 \\\\ 2 \\end{pmatrix} + r \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix} 5 \\\\ -1 \\\\ 1 \\end{pmatrix} + s \\begin{pmatrix} 0 \\\\ 1 \\\\ 0 \\end{pmatrix}$.",
                    a: "1. Richtungsvektoren offensichtlich nicht kollinear. Wir setzen direkt gleich ($g = h$):<br><br>I: $\\quad 4 + r = 5 \\Rightarrow r = 1$<br>II: $\\quad 1 = -1 + s \\Rightarrow s = 2$<br>III: $\\quad 2 - r = 1$<br><br>Probe in Zeile III mit $r=1$: $2 - 1 = 1 \\Rightarrow 1 = 1$. Wahre Aussage! Das System ist lösbar, die Geraden schneiden sich.<br><br>Schnittpunkt berechnen (z.B. $r=1$ in $g$ einsetzen):<br>$\\vec{x}_S = \\begin{pmatrix} 4 \\\\ 1 \\\\ 2 \\end{pmatrix} + 1 \\cdot \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 1 \\\\ 1 \\end{pmatrix}$.<br><strong class='text-gold-300'>Der Schnittpunkt ist $S(5|1|1)$.</strong>"
                },
                {
                    q: "Untersuche die Lage der Geraden $g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} + r \\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 3 \\end{pmatrix} + s \\begin{pmatrix} -1 \\\\ 1 \\\\ 1 \\end{pmatrix}$.",
                    a: "1. Richtungsvektoren sind nicht kollinear (kein Faktor k möglich).<br>2. Gleichsetzen ($g=h$):<br>I: $\\quad 1 + 2r = -s$<br>II: $\\quad 1 + r = s$<br>III: $\\quad 1 = 3 + s$<br><br>Aus III folgt sofort $s = -2$.<br>Einsetzen von $s$ in II: $1 + r = -2 \\Rightarrow r = -3$.<br>Probe in I mit $r=-3$ und $s=-2$:<br>$1 + 2(-3) = -(-2) \\Rightarrow 1 - 6 = 2 \\Rightarrow -5 = 2$.<br><br>Falsche Aussage (Widerspruch). Die Geraden sind weder parallel noch schneiden sie sich. <strong class='text-gold-300'>Sie sind windschief.</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic8HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 8 von 17</div>
                            <h2>Die Ebene in Parameterform</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 class="text-2xl font-bold text-creme-100 mb-4">Das flache Blatt im Raum</h3>
                                <div class="bg-mocha-900 border border-mocha-600 p-5 rounded-xl mb-6 relative overflow-hidden text-center text-xl font-bold text-[#22201c] tracking-widest shadow-inner math-box">
                                    $$E: \\vec{x} = \\vec{p} + r \\cdot \\vec{u} + s \\cdot \\vec{v}$$
                                </div>
                                <p class="text-creme-200 text-sm mb-2"><strong class="text-creme-100">Bedingung:</strong> Die beiden <strong class="text-creme-100">Spannvektoren</strong> $\\vec{u}$ und $\\vec{v}$ dürfen <strong class="text-[#c0392b]">nicht kollinear</strong> sein! Wären sie es, würden sie nur eine Linie aufspannen, keine Fläche.</p>
                            </div>
                            <div class="bg-mocha-900 border border-mocha-600 rounded-2xl p-4 shadow-lg flex flex-col items-center h-full">
                                <h3 class="w-full text-center font-bold text-creme-200 mb-4">Ebene aufspannen</h3>
                                <div class="relative bg-mocha-800 rounded-xl overflow-hidden border border-mocha-500 w-full aspect-[4/3] shadow-inner">
                                    <canvas id="planeCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                                </div>
                                <div class="mt-4 flex items-center gap-3 w-full">
                                    <button id="btnPrev5" class="flex-1 py-1.5 btn-ghost rounded font-medium transition-colors disabled:opacity-30">Zurück</button>
                                    <button id="btnNext5" class="flex-1 py-1.5 btn-accent text-white rounded font-medium transition-colors disabled:opacity-30">Weiter</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Stelle die Parametergleichung der Ebene $E$ auf, die durch die Punkte $A(1|0|2), B(4|1|-1)$ und $C(2|3|2)$ verläuft.",
                    a: "Wir wählen den Ortsvektor von $A$ als Stützvektor. Die Spannvektoren bilden wir, indem wir von $A$ zu den anderen beiden Punkten gehen ($\\vec{AB}$ und $\\vec{AC}$).<br><br>Stützvektor: $\\vec{p} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}$<br>1. Spannvektor: $\\vec{u} = \\vec{AB} = \\begin{pmatrix} 4-1 \\\\ 1-0 \\\\ -1-2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 1 \\\\ -3 \\end{pmatrix}$<br>2. Spannvektor: $\\vec{v} = \\vec{AC} = \\begin{pmatrix} 2-1 \\\\ 3-0 \\\\ 2-2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 3 \\\\ 0 \\end{pmatrix}$<br><br><strong class='text-gold-300'>Ergebnis: $E: \\vec{x} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + r \\begin{pmatrix} 3 \\\\ 1 \\\\ -3 \\end{pmatrix} + s \\begin{pmatrix} 1 \\\\ 3 \\\\ 0 \\end{pmatrix}$</strong>"
                },
                {
                    q: "Prüfe, ob der Punkt $P(8|8|-4)$ in der soeben aufgestellten Ebene $E$ liegt.",
                    a: "Wir machen eine Punktprobe und setzen $P$ für $\\vec{x}$ ein:<br>$\\begin{pmatrix} 8 \\\\ 8 \\\\ -4 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + r \\begin{pmatrix} 3 \\\\ 1 \\\\ -3 \\end{pmatrix} + s \\begin{pmatrix} 1 \\\\ 3 \\\\ 0 \\end{pmatrix}$<br><br>Wir erhalten ein LGS:<br>I: $\\quad 8 = 1 + 3r + s \\Rightarrow 7 = 3r + s$<br>II: $\\quad 8 = 0 + 1r + 3s \\Rightarrow 8 = r + 3s$<br>III: $\\quad -4 = 2 - 3r \\Rightarrow -6 = -3r \\Rightarrow r = 2$<br><br>Wir setzen $r=2$ in Zeile II ein: $8 = 2 + 3s \\Rightarrow 6 = 3s \\Rightarrow s = 2$.<br>Wir prüfen zur Sicherheit in Zeile I: $7 = 3(2) + 2 \\Rightarrow 7 = 6 + 2 \\Rightarrow 7 = 8$.<br><br>Widerspruch! Die Gleichung geht nicht auf. <strong class='text-gold-300'>Der Punkt P liegt NICHT in der Ebene E.</strong>"
                },
                {
                    q: "Gegeben ist eine Gerade $g: \\vec{x} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix} + t \\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix}$ und ein Punkt $P(4|0|1)$, der nicht auf $g$ liegt. Stelle eine Ebenengleichung auf, die $g$ und $P$ enthält.",
                    a: "Eine Gerade und ein Punkt außerhalb definieren exakt eine Ebene. Wir können die Gerade als \"Fundament\" nutzen:<br><br>Stützvektor: Wir übernehmen den Stützvektor von $g$ (also $\\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix}$).<br>1. Spannvektor: Wir übernehmen den Richtungsvektor von $g$ (also $\\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix}$).<br>2. Spannvektor: Wir bilden den Verbindungsvektor vom Stützpunkt der Geraden zum Punkt $P$. Nennen wir den Stützpunkt $A(2|1|0)$. Dann ist $\\vec{v} = \\vec{AP} = \\begin{pmatrix} 4-2 \\\\ 0-1 \\\\ 1-0 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$.<br><br><strong class='text-gold-300'>$E: \\vec{x} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 0 \\end{pmatrix} + r \\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix} + s \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic9HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 9 von 17</div>
                            <h2>Lineare Gleichungssysteme (LGS)</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div class="bg-mocha-900 p-6 rounded-xl border border-mocha-600 shadow-inner">
                                <h4 class="font-bold text-gold-400 mb-4">Das Gauß-Verfahren (Additionsverfahren)</h4>
                                <ul class="list-disc pl-5 text-sm text-creme-200 space-y-2 mb-4">
                                    <li>Gleichungen vertauschen</li>
                                    <li>Gleichungen mit einer Zahl (≠0) multiplizieren</li>
                                    <li>Ein Vielfaches einer Gleichung zu einer anderen addieren/subtrahieren</li>
                                </ul>
                            </div>
                            <div class="flex flex-col gap-4">
                                <h4 class="font-bold text-creme-100">Lösungsmengen interpretieren</h4>
                                <div class="bg-[#eef8f1] border border-green-500/45 p-4 rounded-lg">
                                    <strong class="text-[#1f6e43] block text-sm">Genau eine Lösung</strong>
                                    <p class="text-xs text-creme-200 mt-1">Gauß geht perfekt auf (z.B. $r=1, s=2$).<br>&rarr; Geometrisch: <strong class="text-creme-100">Schnittpunkt</strong> existiert.</p>
                                </div>
                                <div class="bg-[#fdf3f1] border border-red-500/45 p-4 rounded-lg">
                                    <strong class="text-[#c0392b] block text-sm">Keine Lösung (Widerspruch)</strong>
                                    <p class="text-xs text-creme-200 mt-1">Es entsteht eine falsche Aussage (z.B. $0 = 5$).<br>&rarr; Geometrisch: <strong class="text-creme-100">Windschief / Echt parallel</strong>.</p>
                                </div>
                                <div class="bg-[#eef4f9] border border-blue-500/45 p-4 rounded-lg">
                                    <strong class="text-[#2b6ca3] block text-sm">Unendlich viele Lösungen</strong>
                                    <p class="text-xs text-creme-200 mt-1">Eine Zeile fällt weg (z.B. $0 = 0$).<br>&rarr; Geometrisch: <strong class="text-creme-100">Identisch / Liegt in Ebene</strong>.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Löse das folgende LGS und interpretiere das Ergebnis geometrisch (Schnitt von zwei Geraden):<br>I: $2r - s = 4$<br>II: $r + 2s = 7$<br>III: $3r + s = 11$",
                    a: "Wir lösen das System schrittweise. Zuerst lösen wir I und II:<br>I: $2r - s = 4$<br>II: $r + 2s = 7 \\Rightarrow r = 7 - 2s$<br><br>Setze r in I ein: $2(7 - 2s) - s = 4 \\Rightarrow 14 - 4s - s = 4 \\Rightarrow 14 - 5s = 4 \\Rightarrow -5s = -10 \\Rightarrow s = 2$.<br>Rückeinsetzen liefert $r = 7 - 2(2) = 3$.<br><br>Probe in III: $3(3) + 2 = 9 + 2 = 11$. Stimmt!<br><strong class='text-gold-300'>Ergebnis: $r=3, s=2$. Geometrisch bedeutet dies, dass sich die beiden zugrunde liegenden Geraden in genau einem Punkt schneiden.</strong>"
                },
                {
                    q: "Bei der Überprüfung der Lagebeziehung zweier Geraden entsteht folgendes LGS:<br>I: $r - s = 2$<br>II: $-2r + 2s = -4$<br>III: $3r - 3s = 6$<br>Löse es und deute das Ergebnis.",
                    a: "Wir betrachten die Gleichungen genau:<br>Zeile II ist exakt das $(-2)$-fache von Zeile I.<br>Zeile III ist exakt das $3$-fache von Zeile I.<br><br>Rechnen wir z.B. II + 2*I, erhalten wir $0 = 0$. Rechnen wir III - 3*I, erhalten wir $0 = 0$.<br><br>Es bleiben zwei Nullzeilen übrig. Das LGS hat <strong class='text-gold-300'>unendlich viele Lösungen</strong>. Geometrisch bedeutet dies: <strong class='text-creme-100'>Die beiden Geraden sind identisch.</strong>"
                },
                {
                    q: "Ein LGS aus 3 Gleichungen und 2 Variablen führt nach dem Additionsverfahren auf folgende Stufenform:<br>I: $r + s = 5$<br>II: $3s = 6$<br>III: $0 = 4$<br>Muss man noch weiterrechnen? Was ist die geometrische Bedeutung?",
                    a: "Nein, man muss nicht weiterrechnen. Zeile III ($0 = 4$) ist ein klarer mathematischer **Widerspruch**. Das LGS ist <strong class='text-[#c0392b]'>unlösbar</strong>.<br><br>Geometrisch bedeutet das (je nach Kontext):<br>- Bei zwei Geraden: Sie sind echt parallel oder windschief.<br>- Bei Gerade und Ebene: Die Gerade verläuft echt parallel über/unter der Ebene und berührt sie nie."
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic10HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 10 von 17</div>
                            <h2>Lagebeziehung: Gerade & Ebene</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <p class="text-lg text-creme-200 mb-6">Eine Gerade kann eine Ebene durchstoßen, parallel zu ihr liegen oder komplett in ihr enthalten sein. Das Prinzip zur Überprüfung ist immer das Gleiche: <strong class="text-creme-100">Gleichsetzen!</strong></p>
                        <div class="bg-[#fdf6e8] border border-amber-500/45 p-6 rounded-xl mb-8">
                            <div class="text-xl text-center font-bold text-[#22201c]">$$g = E$$</div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 flex flex-col h-full shadow-inner">
                                <h4 class="font-bold text-creme-100 mb-2 text-[#1f6e43]">1. Durchstoßpunkt</h4>
                                <p class="text-sm text-creme-200 flex-1">Das LGS hat <strong class="text-[#1f6e43]">genau eine Lösung</strong>.</p>
                            </div>
                            <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 flex flex-col h-full shadow-inner">
                                <h4 class="font-bold text-creme-100 mb-2 text-[#2b6ca3]">2. Echt parallel</h4>
                                <p class="text-sm text-creme-200 flex-1">Das LGS führt zu einem <strong class="text-[#2b6ca3]">Widerspruch</strong> (z.B. $0 = 5$).</p>
                            </div>
                            <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 flex flex-col h-full shadow-inner">
                                <h4 class="font-bold text-creme-100 mb-2 text-[#4a5aa8]">3. g liegt in E</h4>
                                <p class="text-sm text-creme-200 flex-1">Das LGS liefert <strong class="text-[#4a5aa8]">unendlich viele Lösungen</strong> (z.B. Nullzeile $0 = 0$).</p>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Berechne den Durchstoßpunkt der Geraden $g: \\vec{x} = \\begin{pmatrix} 2 \\\\ 1 \\\\ 3 \\end{pmatrix} + r \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix}$ mit der Ebene $E: 2x_1 + x_2 + 2x_3 = 17$.",
                    a: "Da die Ebene bereits in Koordinatenform vorliegt, können wir den \"schnellen Weg\" nutzen. Wir wandeln die Gerade in zeilenweise Koordinaten um:<br>$x_1 = 2 + r$<br>$x_2 = 1$<br>$x_3 = 3 - r$<br><br>Diese setzen wir für $x_1, x_2, x_3$ in die Ebenengleichung ein:<br>$2(2+r) + 1 + 2(3-r) = 17$<br>$4 + 2r + 1 + 6 - 2r = 17$<br>$11 = 17$<br><br>Halt! Das r hebt sich auf und es entsteht ein **Widerspruch ($11 = 17$)**. Es gibt keinen Durchstoßpunkt! Die Gerade verläuft <strong class='text-gold-300'>echt parallel</strong> zur Ebene."
                },
                {
                    q: "Zweiter Versuch: Berechne den Durchstoßpunkt von $g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix} + r \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix}$ mit der Ebene $E: x_1 - x_2 + 3x_3 = 6$.",
                    a: "Wieder zeilenweise in die Ebene einsetzen:<br>$(1 + 2r) - (0 + r) + 3(-1 + r) = 6$<br>$1 + 2r - r - 3 + 3r = 6$<br>$4r - 2 = 6 \\quad | +2$<br>$4r = 8 \\quad | :4$<br>$r = 2$<br><br>Nun setzen wir $r=2$ in die Gerade $g$ ein, um den Punkt zu berechnen:<br>$\\vec{x}_S = \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix} + 2 \\begin{pmatrix} 2 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1+4 \\\\ 0+2 \\\\ -1+2 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 2 \\\\ 1 \\end{pmatrix}$<br><strong class='text-gold-300'>Der Durchstoßpunkt ist $S(5|2|1)$.</strong>"
                },
                {
                    q: "Zeige, dass die $x_1$-Achse in der Ebene $E: x_2 - 4x_3 = 0$ liegt.",
                    a: "Die $x_1$-Achse besteht aus allen Punkten, bei denen $x_2 = 0$ und $x_3 = 0$ ist. Sie lässt sich als Gerade schreiben: $g: \\vec{x} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 0 \\end{pmatrix} + r \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}$.<br><br>Setzen wir $x_2=0$ und $x_3=0$ in die Ebenengleichung $E$ ein, erhalten wir:<br>$0 - 4(0) = 0 \\Rightarrow 0 = 0$<br><br>Dies ist eine allgemein wahre Aussage, unabhängig davon, welchen Wert $x_1$ annimmt. <strong class='text-gold-300'>Die $x_1$-Achse liegt komplett in der Ebene.</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic11HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 11 von 17</div>
                            <h2>Das Skalarprodukt</h2>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                            <h3 class="text-2xl font-bold text-creme-100 mb-4">Ein Skalar als Ergebnis</h3>
                            <div class="bg-[#fdf6e8] border border-amber-500/45 p-5 rounded-xl mb-6 text-center text-lg font-bold text-[#22201c]">
                                $$\\vec{a} \\cdot \\vec{b} = a_1 \\cdot b_1 + a_2 \\cdot b_2 + a_3 \\cdot b_3$$
                            </div>
                            <div class="bg-mocha-900 p-4 rounded-xl border border-mocha-600">
                                <h4 class="font-bold text-creme-100 mb-2 text-sm uppercase tracking-wider">Orthogonalität prüfen</h4>
                                <div class="text-center font-bold text-[#c0392b] mt-2 bg-[#fdf3f1] py-2 rounded">
                                    $$\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0$$
                                </div>
                            </div>
                        </div>
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 flex flex-col">
                            <h3 class="text-2xl font-bold text-creme-100 mb-4">Was bedeutet der Wert?</h3>
                            <p class="text-creme-200 text-sm mb-6">Geometrisch berechnet das Skalarprodukt: "Wie viel von Vektor $\\vec{b}$ zeigt in die gleiche Richtung wie Vektor $\\vec{a}$, multipliziert mit der Länge von $\\vec{a}$."</p>
                            <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-video shadow-inner mb-4">
                                <canvas id="dotProductCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Prüfe, ob die Vektoren $\\vec{a} = \\begin{pmatrix} 2 \\\\ -3 \\\\ 1 \\end{pmatrix}$ und $\\vec{b} = \\begin{pmatrix} 4 \\\\ 3 \\\\ 1 \\end{pmatrix}$ senkrecht aufeinander stehen.",
                    a: "Wir berechnen das Skalarprodukt:<br>$\\vec{a} \\cdot \\vec{b} = 2 \\cdot 4 + (-3) \\cdot 3 + 1 \\cdot 1$<br>$\\vec{a} \\cdot \\vec{b} = 8 - 9 + 1$<br>$\\vec{a} \\cdot \\vec{b} = 0$<br><br>Da das Skalarprodukt exakt null ist, stehen die Vektoren <strong class='text-gold-300'>senkrecht (orthogonal) aufeinander</strong>."
                },
                {
                    q: "Bestimme den Parameter $k$ so, dass die Vektoren $\\vec{u} = \\begin{pmatrix} k \\\\ 4 \\\\ -2 \\end{pmatrix}$ und $\\vec{v} = \\begin{pmatrix} 3 \\\\ k \\\\ 7 \\end{pmatrix}$ orthogonal sind.",
                    a: "Damit sie orthogonal sind, muss das Skalarprodukt 0 sein. Wir stellen die Gleichung auf:<br>$\\vec{u} \\cdot \\vec{v} = 0$<br>$k \\cdot 3 + 4 \\cdot k + (-2) \\cdot 7 = 0$<br>$3k + 4k - 14 = 0$<br>$7k = 14 \\quad | :7$<br>$k = 2$<br><br><strong class='text-gold-300'>Für $k=2$ sind die Vektoren senkrecht.</strong>"
                },
                {
                    q: "Zeige, dass das Dreieck $A(1|2|1), B(4|6|1)$ und $C(1|6|1)$ rechtwinklig ist.",
                    a: "Ein Dreieck ist rechtwinklig, wenn zwei seiner Seiten (Vektoren) senkrecht aufeinander stehen.<br>Wir prüfen den Winkel bei C ($\\vec{CA} \\cdot \\vec{CB}$):<br>$\\vec{CA} = \\begin{pmatrix} 0 \\\\ -4 \\\\ 0 \\end{pmatrix}$<br>$\\vec{CB} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 0 \\end{pmatrix}$<br><br>$\\vec{CA} \\cdot \\vec{CB} = 0(3) + (-4)0 + 0(0) = 0$.<br>Das Skalarprodukt ist null. <strong class='text-gold-300'>Das Dreieck hat bei C einen rechten Winkel.</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic12HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 12 von 17</div>
                            <h2>Winkel zwischen Geraden</h2>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
                        <div class="lg:col-span-3 bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                            <p class="text-lg text-creme-200 mb-6">Schneiden sich zwei Geraden, so schließen sie einen Winkel $\\alpha$ ein. Da sie zwei Winkel bilden (spitz und stumpf), ist in der Mathematik <strong class="text-creme-100">immer der kleinere Winkel</strong> (also $\\alpha \\le 90^\\circ$) gesucht.</p>
                            <div class="bg-[#fdf6e8] border border-amber-500/45 p-6 rounded-xl mb-6">
                                <div class="text-xl md:text-2xl text-center font-bold text-[#22201c] math-box">
                                    $$\\cos(\\alpha) = \\frac{|\\vec{u} \\cdot \\vec{v}|}{|\\vec{u}| \\cdot |\\vec{v}|}$$
                                </div>
                            </div>
                        </div>
                        <div class="lg:col-span-2 bg-mocha-800 border border-mocha-600 rounded-2xl p-4 shadow-lg flex flex-col justify-center h-full">
                             <div class="relative w-full aspect-square bg-mocha-900 rounded-xl overflow-hidden border border-mocha-500 shadow-inner">
                                 <canvas id="angleLinesCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                             </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Berechne den Schnittwinkel der Geraden $g: \\vec{x} = r \\begin{pmatrix} 2 \\\\ 1 \\\\ 2 \\end{pmatrix}$ und $h: \\vec{x} = s \\begin{pmatrix} -1 \\\\ 4 \\\\ 8 \\end{pmatrix}$.",
                    a: "1. Skalarprodukt der Richtungsvektoren:<br>$\\vec{u} \\cdot \\vec{v} = 2(-1) + 1(4) + 2(8) = 18$<br><br>2. Längen der Vektoren:<br>$|\\vec{u}| = \\sqrt{2^2 + 1^2 + 2^2} = \\sqrt{9} = 3$<br>$|\\vec{v}| = \\sqrt{(-1)^2 + 4^2 + 8^2} = \\sqrt{81} = 9$<br><br>3. In die Formel einsetzen:<br>$\\cos(\\alpha) = \\frac{|18|}{3 \\cdot 9} = \\frac{18}{27} = \\frac{2}{3}$<br><br>4. Winkel berechnen:<br>$\\alpha = \\cos^{-1}(2/3) \\approx$ <strong class='text-gold-300'>$48.19^\\circ$</strong>"
                },
                {
                    q: "Warum benötigt man für die Schnittwinkelberechnung zweier Geraden nicht deren Stützvektoren?",
                    a: "Der Stützvektor gibt nur an, *wo* die Gerade im Raum liegt (Verschiebung). Die Ausrichtung im Raum und damit die Neigung der Geraden wird ausschließlich durch den Richtungsvektor bestimmt. Winkel sind invariant gegenüber Verschiebungen."
                },
                {
                    q: "Die Diagonalen eines Rechtecks schneiden sich. Die Richtungsvektoren der Diagonalen sind $\\vec{u} = \\begin{pmatrix} 4 \\\\ 3 \\\\ 0 \\end{pmatrix}$ und $\\vec{v} = \\begin{pmatrix} 4 \\\\ -3 \\\\ 0 \\end{pmatrix}$. Unter welchem Winkel schneiden sie sich?",
                    a: "Skalarprodukt: $\\vec{u} \\cdot \\vec{v} = 4(4) + 3(-3) + 0 = 7$<br>Längen: $|\\vec{u}| = \\sqrt{16+9} = 5$ und $|\\vec{v}| = \\sqrt{16+9} = 5$<br><br>$\\cos(\\alpha) = \\frac{|7|}{5 \\cdot 5} = \\frac{7}{25} = 0.28$<br>$\\alpha = \\cos^{-1}(0.28) \\approx$ <strong class='text-gold-300'>$73.74^\\circ$</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic13HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 13 von 17</div>
                            <h2>Winkel: Gerade und Ebene</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div>
                                <h3 class="text-2xl font-bold text-creme-100 mb-4">Besonderheit: Der Sinus!</h3>
                                <p class="text-creme-200 mb-4">Sucht man den Schnittwinkel zwischen einer Geraden und einer Ebene, rechnet man normalerweise mit dem Richtungsvektor $\\vec{u}$ der Gerade und dem <strong class="text-creme-100">Normalenvektor $\\vec{n}$</strong> der Ebene.</p>
                                <p class="text-creme-200 mb-6"><strong>Aber Achtung:</strong> Der Normalenvektor steht bereits 90° senkrecht auf der Ebene! Um direkt den richtigen Winkel $\\alpha$ zur Ebene zu bekommen, tauschen wir in der Formel einfach $\\cos$ gegen $\\sin$ aus:</p>
                                <div class="bg-[#fdf6e8] border border-amber-500/45 p-5 rounded-xl">
                                    <div class="text-xl md:text-2xl text-center font-bold text-[#22201c] math-box">
                                        $$\\sin(\\alpha) = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| \\cdot |\\vec{n}|}$$
                                    </div>
                                </div>
                            </div>
                            <div class="bg-mocha-900 border border-mocha-600 rounded-2xl p-4 shadow-inner flex flex-col items-center h-full min-h-[300px] relative">
                                <canvas id="anglePlaneCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Unter welchem Winkel trifft die Gerade $g: \\vec{x} = r \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$ auf die $x_1x_2$-Ebene (den Boden)?",
                    a: "Der Normalenvektor des Bodens zeigt senkrecht nach oben, also $\\vec{n} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$.<br><br>Wir berechnen:<br>$\\vec{u} \\cdot \\vec{n} = 1$<br>$|\\vec{u}| = \\sqrt{3}$<br>$|\\vec{n}| = 1$<br><br>Formel mit Sinus:<br>$\\sin(\\alpha) = \\frac{|1|}{\\sqrt{3} \\cdot 1} \\approx 0.577$<br>$\\alpha = \\sin^{-1}(0.577) \\approx$ <strong class='text-gold-300'>$35.26^\\circ$</strong>"
                },
                {
                    q: "Ein Sonnenstrahl fällt entlang der Geraden $s: \\vec{x} = r \\begin{pmatrix} 2 \\\\ -3 \\\\ -6 \\end{pmatrix}$ auf das Dachfeld $E: 4x_1 + 4x_2 + 7x_3 = 20$. Berechne den Einfallswinkel auf dem Dach.",
                    a: "Der Normalenvektor des Daches lässt sich ablesen: $\\vec{n} = \\begin{pmatrix} 4 \\\\ 4 \\\\ 7 \\end{pmatrix}$.<br>Richtungsvektor Strahl: $\\vec{u} = \\begin{pmatrix} 2 \\\\ -3 \\\\ -6 \\end{pmatrix}$.<br><br>$\\vec{u} \\cdot \\vec{n} = 8 - 12 - 42 = -46$<br>$|\\vec{u}| = \\sqrt{49} = 7$<br>$|\\vec{n}| = \\sqrt{81} = 9$<br><br>$\\sin(\\alpha) = \\frac{|-46|}{7 \\cdot 9} = \\frac{46}{63} \\approx 0.730$<br>$\\alpha = \\sin^{-1}(46/63) \\approx$ <strong class='text-gold-300'>$46.9^\\circ$</strong>"
                },
                {
                    q: "Erkläre anschaulich, was passiert, wenn bei der Winkelberechnung zwischen Gerade und Ebene der Zähler (also $\\vec{u} \\cdot \\vec{n}$) den Wert Null ergibt.",
                    a: "Wenn $\\vec{u} \\cdot \\vec{n} = 0$ ist, steht der Richtungsvektor der Geraden senkrecht auf dem Normalenvektor der Ebene. Da der Normalenvektor bereits senkrecht auf der Ebene steht, bedeutet das, dass die Gerade **parallel zur Ebene** verläuft (oder in ihr liegt). Der Schnittwinkel zur Ebene ist dann logischerweise $0^\\circ$ (da $\\sin(0) = 0$)."
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic14HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 14 von 17</div>
                            <h2>Ebenen in Normalenform</h2>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                            <h3 class="text-2xl font-bold text-creme-100 mb-4">Ein neuer Blickwinkel</h3>
                            <div class="bg-mocha-900 border border-mocha-600 p-5 rounded-xl mb-6 shadow-inner text-center">
                                <strong class="text-creme-100 block mb-2 text-lg">Der Normalenvektor $\\vec{n}$</strong>
                                <p class="text-sm text-creme-200">Ein Vektor, der genau 90° (orthogonal) auf der gesamten Ebene steht.</p>
                            </div>
                            <div class="bg-[#fdf6e8] border border-amber-500/45 p-5 rounded-xl mt-6">
                                <div class="text-xl text-center font-bold text-[#22201c]">
                                    $$E: (\\vec{x} - \\vec{p}) \\cdot \\vec{n} = 0$$
                                </div>
                            </div>
                        </div>
                        <div class="flex flex-col gap-6">
                            <div class="bg-mocha-800 p-6 rounded-2xl shadow-lg border border-mocha-600">
                                <h4 class="font-bold text-creme-100 mb-3">Wie findet man $\\vec{n}$?</h4>
                                <p class="text-sm text-creme-200 mb-4">$\\vec{n}$ muss senkrecht zu $\\vec{u}$ UND senkrecht zu $\\vec{v}$ stehen. Man berechnet ihn mit dem <strong class="text-[#22201c]">Kreuzprodukt</strong>:</p>
                                <div class="text-center font-bold text-creme-100 bg-mocha-900 p-3 rounded-lg border border-mocha-600">
                                    $$\\vec{n} = \\vec{u} \\times \\vec{v}$$
                                </div>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Bestimme mit Hilfe des Kreuzprodukts einen Normalenvektor $\\vec{n}$ für die Ebene $E: \\vec{x} = \\vec{p} + r\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + s\\begin{pmatrix} 0 \\\\ -1 \\\\ 4 \\end{pmatrix}$.",
                    a: "Wir berechnen das Kreuzprodukt der Spannvektoren:<br>$\\vec{n} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} \\times \\begin{pmatrix} 0 \\\\ -1 \\\\ 4 \\end{pmatrix}$<br><br>Rezept (mittlere minus untere/obere überkreuz):<br>$n_1 = 2(4) - 3(-1) = 8 + 3 = 11$<br>$n_2 = 3(0) - 1(4) = 0 - 4 = -4$<br>$n_3 = 1(-1) - 2(0) = -1 - 0 = -1$<br><br><strong class='text-gold-300'>Ergebnis: $\\vec{n} = \\begin{pmatrix} 11 \\\\ -4 \\\\ -1 \\end{pmatrix}$</strong>"
                },
                {
                    q: "Wandle die Parameterform aus Aufgabe 1 in die Normalenform um. Der Stützvektor sei $\\vec{p} = \\begin{pmatrix} 5 \\\\ 0 \\\\ 0 \\end{pmatrix}$.",
                    a: "Da wir den Normalenvektor $\\vec{n} = \\begin{pmatrix} 11 \\\\ -4 \\\\ -1 \\end{pmatrix}$ in Aufgabe 1 schon berechnet haben, müssen wir $\\vec{n}$ und $\\vec{p}$ nur noch in die Schablone der Normalenform einsetzen:<br><br><strong class='text-gold-300'>$E: \\left( \\vec{x} - \\begin{pmatrix} 5 \\\\ 0 \\\\ 0 \\end{pmatrix} \\right) \\cdot \\begin{pmatrix} 11 \\\\ -4 \\\\ -1 \\end{pmatrix} = 0$</strong>"
                },
                {
                    q: "Prüfe mit einer Punktprobe in der Normalenform, ob der Punkt $Q(6|2|3)$ in der Ebene aus Aufgabe 2 liegt.",
                    a: "Wir setzen den Ortsvektor von $Q$ für $\\vec{x}$ in die Normalenform ein und rechnen es aus:<br>$\\left( \\begin{pmatrix} 6 \\\\ 2 \\\\ 3 \\end{pmatrix} - \\begin{pmatrix} 5 \\\\ 0 \\\\ 0 \\end{pmatrix} \\right) \\cdot \\begin{pmatrix} 11 \\\\ -4 \\\\ -1 \\end{pmatrix} = 0$<br><br>Zuerst die innere Klammer (Differenzvektor):<br>$\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 11 \\\\ -4 \\\\ -1 \\end{pmatrix} = 0$<br><br>Dann das Skalarprodukt:<br>$1(11) + 2(-4) + 3(-1) = 11 - 8 - 3 = 0$.<br>Da $0 = 0$ herauskommt, steht der Differenzvektor exakt senkrecht auf $\\vec{n}$. <strong class='text-gold-300'>Der Punkt Q liegt in der Ebene.</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic15HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 15 von 17</div>
                            <h2>Ebenen in Koordinatenform</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <p class="text-lg text-creme-200 mb-6">Multipliziert man die Normalenform $(\\vec{x} - \\vec{p}) \\cdot \\vec{n} = 0$ mithilfe des Skalarprodukts komplett aus, verschwinden die Vektoren. Übrig bleibt eine einfache lineare Gleichung mit $x_1, x_2, x_3$.</p>
                        <div class="bg-[#fdf6e8] border border-amber-500/45 p-6 rounded-xl mb-8 w-full max-w-2xl mx-auto">
                            <div class="text-2xl text-center font-bold text-[#22201c]">
                                $$E: n_1 \\cdot x_1 + n_2 \\cdot x_2 + n_3 \\cdot x_3 = d$$
                            </div>
                        </div>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="p-5 border border-mocha-600 rounded-xl bg-mocha-900">
                                <h4 class="font-bold text-creme-100 mb-2 text-[#c0392b]">Der Normalenvektor ist direkt ablesbar!</h4>
                                <p class="text-sm text-creme-200">Die Vorfaktoren vor den $x$-Variablen bilden exakt den Normalenvektor der Ebene. <br>Beispiel: $E: 2x_1 - 4x_2 + 3x_3 = 8$ &rarr; $\\vec{n} = \\begin{pmatrix} 2 \\\\ -4 \\\\ 3 \\end{pmatrix}$</p>
                            </div>
                            <div class="p-5 border border-mocha-600 rounded-xl bg-mocha-900">
                                <h4 class="font-bold text-creme-100 mb-2">Wie bestimmt man das "d"?</h4>
                                <p class="text-sm text-creme-200">Setze einfach den Aufpunkt (Stützvektor) $\\vec{p}$ der Ebene in die linke Seite der Gleichung ein. Das Ergebnis ist dein $d$.</p>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Wandle die Normalenform $E: \\left( \\vec{x} - \\begin{pmatrix} 3 \\\\ -1 \\\\ 2 \\end{pmatrix} \\right) \\cdot \\begin{pmatrix} 4 \\\\ 5 \\\\ -2 \\end{pmatrix} = 0$ in die Koordinatenform um.",
                    a: "Wir multiplizieren das Skalarprodukt aus (Distributivgesetz):<br>$\\vec{x} \\cdot \\vec{n} = \\vec{p} \\cdot \\vec{n}$<br><br>Linke Seite: $4x_1 + 5x_2 - 2x_3$<br>Rechte Seite: $3(4) + (-1)(5) + 2(-2) = 12 - 5 - 4 = 3$<br><br><strong class='text-gold-300'>Koordinatenform: $E: 4x_1 + 5x_2 - 2x_3 = 3$</strong>"
                },
                {
                    q: "Liegen die Punkte $A(1|1|3)$ und $B(0|2|0)$ in der Ebene $E: 2x_1 - x_2 + 3x_3 = 10$?",
                    a: "Punktproben in Koordinatenform sind sehr einfach – wir setzen die Punktkoordinaten direkt für $x_1, x_2, x_3$ ein:<br><br>Test $A(1|1|3)$:<br>$2(1) - (1) + 3(3) = 2 - 1 + 9 = 10$. ($10=10$ -> <strong class='text-gold-300'>A liegt in E</strong>).<br><br>Test $B(0|2|0)$:<br>$2(0) - (2) + 3(0) = -2$. ($-2 \\neq 10$ -> <strong class='text-[#c0392b]'>B liegt NICHT in E</strong>)."
                },
                {
                    q: "Ermittle die Koordinatenform der Ebene, die als Aufpunkt $P(0|0|5)$ besitzt und parallel zur $x_1x_2$-Ebene (dem Boden) liegt.",
                    a: "Da die Ebene parallel zum Boden ist, ist ihr Normalenvektor identisch mit dem Normalenvektor des Bodens (er zeigt senkrecht nach oben). Also $\\vec{n} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix}$.<br><br>Linke Seite der Koordinatenform: $0x_1 + 0x_2 + 1x_3$<br>Wir berechnen $d$, indem wir $P$ einsetzen: $0(0) + 0(0) + 1(5) = 5$<br><br><strong class='text-gold-300'>Die Gleichung lautet einfach: $E: x_3 = 5$</strong>."
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic16HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 16 von 17</div>
                            <h2>Spurpunkte von Ebenen</h2>
                        </div>
                    </div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                        <p class="text-lg text-creme-200 mb-6">Wenn ein Spurpunkt auf einer Achse liegt, müssen die Werte der beiden anderen Achsen automatisch Null sein!</p>
                        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                            <div class="bg-[#fdf3f1] border border-[#f1c9c1] rounded-xl p-5">
                                <h4 class="text-[#a23227] font-bold mb-2">Spurpunkt X-Achse ($S_1$)</h4>
                                <p class="text-sm text-creme-200 mb-2">Um den Schnittpunkt mit der $x_1$-Achse zu finden, setze die <strong class="text-creme-100">$x_2$- und $x_3$-Koordinate auf Null</strong>.</p>
                            </div>
                            <div class="bg-[#eef8f1] border border-[#b9e0c8] rounded-xl p-5">
                                <h4 class="text-[#1f6e43] font-bold mb-2">Spurpunkt Y-Achse ($S_2$)</h4>
                                <p class="text-sm text-creme-200 mb-2">Um den Schnittpunkt mit der $x_2$-Achse zu finden, setze die <strong class="text-creme-100">$x_1$- und $x_3$-Koordinate auf Null</strong>.</p>
                            </div>
                            <div class="bg-[#eef4f9] border border-[#cdddea] rounded-xl p-5 md:col-span-2 lg:col-span-1">
                                <h4 class="text-[#2b6ca3] font-bold mb-2">Spurpunkt Z-Achse ($S_3$)</h4>
                                <p class="text-sm text-creme-200 mb-2">Um den Schnittpunkt mit der $x_3$-Achse zu finden, setze die <strong class="text-creme-100">$x_1$- und $x_2$-Koordinate auf Null</strong>.</p>
                            </div>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 xl:grid-cols-5 gap-8 items-start">
                        <div class="xl:col-span-2 space-y-4">
                            <div class="bg-mocha-800 p-6 rounded-2xl border border-mocha-600 h-full shadow-lg">
                                <h4 class="text-xl font-bold text-creme-100 mb-4">Beispielrechnung</h4>
                                <p class="text-creme-200 text-sm mb-4">Ebene <strong class="text-creme-100">E: 2$x_1$ + 3$x_2$ + $x_3$ = 6</strong></p>
                                <div id="stepExplanations9" class="space-y-3">
                                    <div class="step-card9 bg-mocha-900 p-3 rounded-xl border border-mocha-600/45 transition-all duration-300 opacity-40" data-step="1">
                                        <strong class="text-[#c4452f] block mb-1">1. Schnittpunkt $x_1$-Achse</strong>
                                        <span class="text-xs text-creme-200 block mb-1">Wir setzen $x_2 = 0$ und $x_3 = 0$:</span>
                                        <div class="font-mono text-sm bg-mocha-800 p-2 rounded border border-mocha-600 text-creme-100">2x₁ = 6 &rArr; x₁ = 3 <br><strong class="text-[#22201c]">S₁(3 | 0 | 0)</strong></div>
                                    </div>
                                    <div class="step-card9 bg-mocha-900 p-3 rounded-xl border border-mocha-600/45 transition-all duration-300 opacity-40" data-step="2">
                                        <strong class="text-[#1f6e43] block mb-1">2. Schnittpunkt $x_2$-Achse</strong>
                                        <span class="text-xs text-creme-200 block mb-1">Wir setzen $x_1 = 0$ und $x_3 = 0$:</span>
                                        <div class="font-mono text-sm bg-mocha-800 p-2 rounded border border-mocha-600 text-creme-100">3x₂ = 6 &rArr; x₂ = 2 <br><strong class="text-[#22201c]">S₂(0 | 2 | 0)</strong></div>
                                    </div>
                                    <div class="step-card9 bg-mocha-900 p-3 rounded-xl border border-mocha-600/45 transition-all duration-300 opacity-40" data-step="3">
                                        <strong class="text-[#3f6fae] block mb-1">3. Schnittpunkt $x_3$-Achse</strong>
                                        <span class="text-xs text-creme-200 block mb-1">Wir setzen $x_1 = 0$ und $x_2 = 0$:</span>
                                        <div class="font-mono text-sm bg-mocha-800 p-2 rounded border border-mocha-600 text-creme-100">1x₃ = 6 &rArr; x₃ = 6 <br><strong class="text-[#22201c]">S₃(0 | 0 | 6)</strong></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div class="xl:col-span-3 bg-mocha-800 border border-mocha-600 rounded-2xl p-4 shadow-lg flex flex-col items-center">
                            <h3 class="w-full text-center font-bold text-creme-200 mb-4">Das Spurdreieck der Ebene</h3>
                            <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full max-w-[600px] aspect-[5/4] mx-auto">
                                <canvas id="tracePointsCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                            <div class="mt-6 flex items-center gap-4 w-full justify-center bg-mocha-900 p-3 rounded-lg border border-mocha-600 max-w-[600px]">
                                <button id="btnPrev9" class="px-4 py-2 btn-ghost rounded-lg font-medium transition-colors disabled:opacity-30">Zurück</button>
                                <div class="font-bold text-gold-400 w-24 text-center bg-mocha-800 border border-mocha-500 py-1.5 rounded-lg text-sm" id="stepIndicator9">Schritt 0/4</div>
                                <button id="btnNext9" class="px-4 py-2 btn-accent text-white rounded-lg font-medium transition-colors disabled:opacity-30">Nächster</button>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Berechne die Spurpunkte der Ebene $E: 4x_1 - 2x_2 + 5x_3 = 20$.",
                    a: "Wir setzen jeweils zwei Variablen null:<br><br>$S_1$: ($x_2=0, x_3=0$)<br>$4x_1 = 20 \\Rightarrow x_1 = 5 \\Rightarrow$ <strong class='text-[#2b6ca3]'>$S_1(5|0|0)$</strong><br><br>$S_2$: ($x_1=0, x_3=0$)<br>$-2x_2 = 20 \\Rightarrow x_2 = -10 \\Rightarrow$ <strong class='text-[#1f6e43]'>$S_2(0|-10|0)$</strong><br><br>$S_3$: ($x_1=0, x_2=0$)<br>$5x_3 = 20 \\Rightarrow x_3 = 4 \\Rightarrow$ <strong class='text-[#c0392b]'>$S_3(0|0|4)$</strong>"
                },
                {
                    q: "Was fällt an der Gleichung $E: 3x_1 + 6x_3 = 18$ auf? Berechne die Spurpunkte und interpretiere das Ergebnis geometrisch.",
                    a: "Die $x_2$-Koordinate fehlt! Wir berechnen die Spurpunkte:<br>$S_1(6|0|0)$ und $S_3(0|0|3)$.<br><br>Versuchen wir $S_2$ zu berechnen, setzen wir $x_1=0, x_3=0$ ein und erhalten $0 = 18$. Ein Widerspruch! Es gibt keinen Schnittpunkt mit der $x_2$-Achse.<br>Geometrisch bedeutet das: <strong class='text-gold-300'>Die Ebene verläuft parallel zur $x_2$-Achse</strong> (wie eine senkrechte Wand)."
                },
                {
                    q: "Die Ebene $E$ schneidet die Achsen in $S_1(2|0|0), S_2(0|4|0)$ und $S_3(0|0|5)$. Berechne das Volumen der Pyramide, die vom Koordinatenursprung und dem Spurdreieck gebildet wird. Formel: $V = \\frac{1}{6} \\cdot a \\cdot b \\cdot c$.",
                    a: "Die Werte $a, b, c$ entsprechen den Achsenabschnitten der Spurpunkte, da die Pyramide in der Ecke des Koordinatensystems liegt und somit rechtwinklig ist.<br><br>$a = 2$<br>$b = 4$<br>$c = 5$<br><br>$V = \\frac{1}{6} \\cdot 2 \\cdot 4 \\cdot 5 = \\frac{40}{6} =$ <strong class='text-gold-300'>$\\frac{20}{3} \\approx 6.67 \\text{ VE}$</strong>"
                }
            ];
            return html + renderExercises(exercises);
        }

        function getTopic17HTML() {
            let html = `
                <div class="max-w-5xl mx-auto animation-fade-in">
                    <div class="topic-head">
                        <div class="inner">
                            <div class="crumb">Thema 17 von 17</div>
                            <h2>Abstandsprobleme</h2>
                        </div>
                    </div>

                    <p class="text-lg text-creme-200 mb-6">Der Abstand ist immer der kürzeste Weg, und der kürzeste Weg steht immer <strong class="text-creme-100">senkrecht</strong>. Die Verfahren in diesem Kapitel unterscheiden sich nur darin, wie sie diese Senkrechte finden.</p>

                    <div class="bg-mocha-800 border border-mocha-600 rounded-2xl p-5 mb-10 shadow-lg">
                        <h4 class="font-bold text-gold-400 mb-3 text-sm uppercase tracking-wider">Die vier Fälle – direkt springen</h4>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                            <button onclick="jumpTo17('sec17A')" class="text-left bg-mocha-900 hover:bg-mocha-700 border border-mocha-600 hover:border-gold-500/50 rounded-xl p-3 transition-all">
                                <span class="text-gold-400 font-bold block">A</span>
                                <span class="text-sm text-creme-200">Punkt &ndash; Ebene</span>
                            </button>
                            <button onclick="jumpTo17('sec17B')" class="text-left bg-mocha-900 hover:bg-mocha-700 border border-mocha-600 hover:border-gold-500/50 rounded-xl p-3 transition-all">
                                <span class="text-gold-400 font-bold block">B</span>
                                <span class="text-sm text-creme-200">Punkt &ndash; Gerade</span>
                            </button>
                            <button onclick="jumpTo17('sec17C')" class="text-left bg-mocha-900 hover:bg-mocha-700 border border-mocha-600 hover:border-gold-500/50 rounded-xl p-3 transition-all">
                                <span class="text-gold-400 font-bold block">C</span>
                                <span class="text-sm text-creme-200">Parallele Geraden</span>
                            </button>
                            <button onclick="jumpTo17('sec17D')" class="text-left bg-mocha-900 hover:bg-mocha-700 border border-mocha-600 hover:border-gold-500/50 rounded-xl p-3 transition-all">
                                <span class="text-gold-400 font-bold block">D</span>
                                <span class="text-sm text-creme-200">Windschiefe Geraden</span>
                            </button>
                        </div>
                    </div>

                    <!-- ================= A: Punkt - Ebene ================= -->
                    <div class="mb-16" id="sec17A">
                        <h3 class="text-2xl font-bold text-creme-100 mb-2 border-b border-mocha-600 pb-2">A. Abstand Punkt &ndash; Ebene</h3>
                        <p class="text-creme-300 text-sm mb-6">Zwei Wege: das Lotfußpunktverfahren liefert zusätzlich den Fußpunkt, die Hesse'sche Normalenform nur den Abstand, dafür in einer Zeile.</p>

                        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mb-8">
                            <div class="bg-mocha-800 p-6 rounded-2xl shadow-lg border border-mocha-600 flex flex-col justify-center">
                                <h4 class="text-xl font-bold text-gold-400 mb-3">A1 &ndash; Das Lotfußpunktverfahren</h4>
                                <div class="bg-mocha-900 p-4 rounded-xl border border-gold-500/45 mb-4 shadow-inner">
                                    <strong class="text-creme-100 block mb-1">Die Kernidee:</strong>
                                    <p class="text-sm text-creme-200">Wir schicken vom Punkt $P$ aus eine Gerade <strong class="text-creme-100">senkrecht</strong> auf die Ebene zu. Senkrecht zur Ebene heißt: in Richtung des Normalenvektors $\\vec{n}$. Wo diese Lotgerade die Ebene durchstößt, liegt der Lotfußpunkt $F$.</p>
                                </div>
                                <ol class="space-y-3 text-sm text-creme-200 list-decimal pl-5">
                                    <li><strong class="text-creme-100">Lotgerade $h$ aufstellen:</strong> Stützvektor ist $\\vec{p}$, Richtungsvektor ist der Normalenvektor $\\vec{n}$ der Ebene: $h: \\vec{x} = \\vec{p} + t \\cdot \\vec{n}$</li>
                                    <li><strong class="text-creme-100">$h$ mit $E$ schneiden:</strong> Zeilen von $h$ in die Koordinatenform von $E$ einsetzen und nach $t$ auflösen.</li>
                                    <li><strong class="text-creme-100">Lotfußpunkt $F$ berechnen:</strong> Das gefundene $t$ in $h$ einsetzen.</li>
                                    <li><strong class="text-creme-100">Abstand berechnen:</strong> $d = |\\vec{PF}|$</li>
                                </ol>
                                <div class="mt-4 bg-[#fdf6e8] border border-[#f0dcb4] rounded-lg p-3">
                                    <p class="text-xs text-creme-200"><strong class="text-[#22201c]">Bonus:</strong> Nur dieser Weg liefert $F$ &ndash; und damit auch den <strong class="text-creme-100">Spiegelpunkt</strong> $P' = \\vec{p} + 2\\cdot\\vec{PF}$.</p>
                                </div>
                            </div>

                            <div class="bg-mocha-800 border border-mocha-600 rounded-2xl p-4 shadow-lg flex flex-col items-center">
                                <h4 class="font-bold text-creme-200 mb-2">Die anschauliche Idee</h4>
                                <div class="relative w-full flex-1 min-h-[300px] bg-mocha-900 rounded-xl overflow-hidden border border-mocha-500 shadow-inner">
                                    <canvas id="distPlaneCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                                </div>
                            </div>
                        </div>

                        <!-- Durchgerechnetes Beispiel A -->
                        <div class="bg-mocha-900 border-2 border-gold-500/30 rounded-2xl p-6 md:p-8 mb-8 shadow-lg">
                            <div class="flex items-center gap-2 mb-4">
                                <span class="bg-gold-500 text-mocha-900 font-bold px-3 py-1 rounded-lg text-sm">Beispiel A</span>
                                <span class="text-creme-200 text-sm">Schritt für Schritt</span>
                            </div>
                            <p class="text-creme-100 mb-5">Gesucht ist der Abstand des Punktes $P(5|-3|5)$ von der Ebene $E: 2x_1 - 2x_2 + x_3 = 3$.</p>

                            <div class="space-y-4">
                                <div class="bg-mocha-800 p-4 rounded-xl border border-blue-500/45">
                                    <strong class="text-[#2b6ca3] block mb-2">Schritt 1: Lotgerade aufstellen</strong>
                                    <p class="text-sm text-creme-200 mb-2">Den Normalenvektor lesen wir aus der Koordinatenform ab: $\\vec{n} = \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$</p>
                                    <div class="math-box text-center text-[#22201c]">$$h: \\vec{x} = \\begin{pmatrix} 5 \\\\ -3 \\\\ 5 \\end{pmatrix} + t \\cdot \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$$</div>
                                </div>

                                <div class="bg-mocha-800 p-4 rounded-xl border border-green-500/45">
                                    <strong class="text-[#1f6e43] block mb-2">Schritt 2: Schnitt mit der Ebene</strong>
                                    <p class="text-sm text-creme-200 mb-2">Die Zeilen $x_1 = 5+2t$, $x_2 = -3-2t$, $x_3 = 5+t$ setzen wir in $E$ ein:</p>
                                    <div class="text-sm text-creme-200 space-y-1 font-mono bg-mocha-900 p-3 rounded-lg border border-mocha-600">
                                        <div>$2(5+2t) - 2(-3-2t) + (5+t) = 3$</div>
                                        <div>$10 + 4t + 6 + 4t + 5 + t = 3$</div>
                                        <div>$21 + 9t = 3 \\quad \\Rightarrow \\quad 9t = -18 \\quad \\Rightarrow \\quad t = -2$</div>
                                    </div>
                                </div>

                                <div class="bg-mocha-800 p-4 rounded-xl border border-purple-500/45">
                                    <strong class="text-[#6b4c9a] block mb-2">Schritt 3: Lotfußpunkt bestimmen</strong>
                                    <p class="text-sm text-creme-200 mb-2">$t = -2$ zurück in die Lotgerade $h$:</p>
                                    <div class="math-box text-center text-creme-100">$$\\vec{f} = \\begin{pmatrix} 5 \\\\ -3 \\\\ 5 \\end{pmatrix} - 2 \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 3 \\end{pmatrix} \\quad \\Rightarrow \\quad F(1|1|3)$$</div>
                                    <p class="text-xs text-creme-300 mt-1">Probe: $2(1) - 2(1) + 3 = 3$. $F$ liegt also wirklich in $E$.</p>
                                </div>

                                <div class="bg-mocha-800 p-4 rounded-xl border border-gold-500/45">
                                    <strong class="text-gold-400 block mb-2">Schritt 4: Abstand berechnen</strong>
                                    <div class="math-box text-center text-creme-100">$$\\vec{PF} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 3 \\end{pmatrix} - \\begin{pmatrix} 5 \\\\ -3 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} -4 \\\\ 4 \\\\ -2 \\end{pmatrix}$$</div>
                                    <div class="math-box text-center text-[#22201c] font-bold mt-2">$$d = \\sqrt{16 + 16 + 4} = \\sqrt{36} = 6$$</div>
                                </div>

                                <div class="bg-[#fdf6e8] p-4 rounded-xl border border-[#f0dcb4]">
                                    <strong class="text-[#8a5a12] block mb-1">Zugabe: der Spiegelpunkt</strong>
                                    <p class="text-sm text-creme-200">Gehen wir von $P$ aus die doppelte Strecke, landen wir auf der anderen Seite der Ebene:</p>
                                    <div class="math-box text-center text-creme-100 mt-2">$$\\vec{p'} = \\vec{p} + 2 \\cdot \\vec{PF} = \\begin{pmatrix} 5 \\\\ -3 \\\\ 5 \\end{pmatrix} + \\begin{pmatrix} -8 \\\\ 8 \\\\ -4 \\end{pmatrix} = \\begin{pmatrix} -3 \\\\ 5 \\\\ 1 \\end{pmatrix}$$</div>
                                </div>
                            </div>
                        </div>

                        <!-- HNF -->
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                            <h4 class="text-xl font-bold text-gold-400 mb-4">A2 &ndash; Die Hesse'sche Normalenform (HNF)</h4>

                            <div class="bg-mocha-900 p-5 rounded-xl border border-amber-500/45 mb-6 shadow-inner">
                                <strong class="text-creme-100 block mb-2 text-lg">Warum funktioniert das?</strong>
                                <p class="text-sm text-creme-200 mb-2">Wir nehmen den Verbindungsvektor $\\vec{AP}$ von einem beliebigen Aufpunkt $A$ der Ebene zum Punkt $P$. Dieser Vektor zeigt "irgendwie schräg" zur Ebene.</p>
                                <p class="text-sm text-creme-200 mb-2">Das Skalarprodukt mit dem Normalenvektor misst genau den Anteil, der <strong class="text-creme-100">senkrecht</strong> zur Ebene zeigt &ndash; also die <strong class="text-creme-100">Projektion auf die Normalenrichtung</strong>. Genau das ist der Abstand.</p>
                                <p class="text-sm text-creme-200">Damit dabei wirklich eine Länge und nicht ein Vielfaches herauskommt, muss $\\vec{n}$ vorher auf die Länge 1 gebracht (<strong class="text-creme-100">normiert</strong>) werden.</p>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                                <div class="bg-[#fdf6e8] p-5 rounded-xl border border-[#f0dcb4]">
                                    <h5 class="text-[#8a5a12] font-bold mb-3">1. Aus der Normalenform</h5>
                                    <div class="text-center text-[#22201c] font-bold math-box text-lg">
                                        $$d = |(\\vec{p} - \\vec{a}) \\cdot \\vec{n}_0| \\quad \\text{mit} \\quad \\vec{n}_0 = \\frac{\\vec{n}}{|\\vec{n}|}$$
                                    </div>
                                </div>
                                <div class="bg-[#fdf6e8] p-5 rounded-xl border border-[#f0dcb4]">
                                    <h5 class="text-[#8a5a12] font-bold mb-3">2. Aus der Koordinatenform</h5>
                                    <div class="text-center text-[#22201c] font-bold math-box text-lg">
                                        $$d = \\frac{|n_1 p_1 + n_2 p_2 + n_3 p_3 - c|}{\\sqrt{n_1^2 + n_2^2 + n_3^2}}$$
                                    </div>
                                    <p class="text-xs text-creme-300 mt-2 text-center">$c$ ist die Zahl rechts vom Gleichheitszeichen.</p>
                                </div>
                            </div>

                            <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 mb-6">
                                <strong class="text-creme-100 block mb-2">Dasselbe Beispiel &ndash; in einer Zeile</strong>
                                <p class="text-sm text-creme-200 mb-2">$P(5|-3|5)$ und $E: 2x_1 - 2x_2 + x_3 = 3$, also $|\\vec{n}| = \\sqrt{4+4+1} = 3$:</p>
                                <div class="math-box text-center text-[#22201c] font-bold">$$d = \\frac{|2 \\cdot 5 - 2 \\cdot (-3) + 1 \\cdot 5 - 3|}{3} = \\frac{|10 + 6 + 5 - 3|}{3} = \\frac{18}{3} = 6$$</div>
                                <p class="text-xs text-creme-300 mt-2 text-center">Gleiches Ergebnis wie oben, aber ohne Lotfußpunkt.</p>
                            </div>

                            <div class="bg-[#fdf3f1] border border-[#f1c9c1] rounded-xl p-4 mb-6">
                                <strong class="text-[#a23227] block mb-1">Vorsicht bei den Betragsstrichen</strong>
                                <p class="text-sm text-creme-200">Lässt man den Betrag weg, erhält man einen <strong class="text-creme-100">vorzeichenbehafteten Abstand</strong>. Sein Vorzeichen verrät, auf welcher Seite der Ebene der Punkt liegt. Für zwei Punkte gilt: <strong class="text-creme-100">gleiches Vorzeichen = gleiche Seite</strong>. Ist nur der Abstand gefragt, gehören die Betragsstriche aber zwingend dazu.</p>
                            </div>

                            <div class="overflow-x-auto">
                                <table class="w-full text-sm border-collapse min-w-[520px]">
                                    <thead>
                                        <tr class="bg-mocha-900">
                                            <th class="text-left p-3 text-gold-400 border border-mocha-600">Frage in der Aufgabe</th>
                                            <th class="text-left p-3 text-gold-400 border border-mocha-600">Passendes Verfahren</th>
                                        </tr>
                                    </thead>
                                    <tbody class="text-creme-200">
                                        <tr><td class="p-3 border border-mocha-600">"Berechne den Abstand."</td><td class="p-3 border border-mocha-600"><strong class="text-creme-100">HNF</strong> &ndash; schneller</td></tr>
                                        <tr class="bg-mocha-900/50"><td class="p-3 border border-mocha-600">"Bestimme den Lotfußpunkt."</td><td class="p-3 border border-mocha-600"><strong class="text-creme-100">Lotfußpunktverfahren</strong></td></tr>
                                        <tr><td class="p-3 border border-mocha-600">"Spiegle $P$ an $E$."</td><td class="p-3 border border-mocha-600"><strong class="text-creme-100">Lotfußpunktverfahren</strong></td></tr>
                                        <tr class="bg-mocha-900/50"><td class="p-3 border border-mocha-600">"Liegen $P$ und $Q$ auf derselben Seite?"</td><td class="p-3 border border-mocha-600"><strong class="text-creme-100">HNF ohne Betrag</strong></td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <!-- ================= B: Punkt - Gerade ================= -->
                    <div class="mb-16" id="sec17B">
                        <h3 class="text-2xl font-bold text-creme-100 mb-2 border-b border-mocha-600 pb-2">B. Abstand Punkt &ndash; Gerade</h3>
                        <p class="text-creme-300 text-sm mb-6">Drei Wege führen zum Ziel. Zwei davon liefern zusätzlich den Lotfußpunkt.</p>

                        <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch mb-8">
                            <div class="lg:col-span-3 bg-mocha-800 p-6 rounded-2xl shadow-lg border border-mocha-600">
                                <h4 class="text-xl font-bold text-gold-400 mb-3">B1 &ndash; Über die Hilfsebene</h4>
                                <p class="text-creme-200 text-sm mb-4">Wir bauen eine <strong class="text-creme-100">Hilfsebene</strong>, die das Lot auffängt.</p>
                                <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 space-y-3 text-sm text-creme-200">
                                    <p><strong class="text-creme-100">1. Hilfsebene $E_H$ aufstellen:</strong> Aufpunkt ist $P$, Normalenvektor ist der <strong class="text-creme-100">Richtungsvektor $\\vec{u}$ der Geraden</strong>. Dadurch steht $E_H$ exakt senkrecht auf $g$.</p>
                                    <p><strong class="text-creme-100">2. Lotfußpunkt $F$ berechnen:</strong> Schneide $g$ mit $E_H$.</p>
                                    <p><strong class="text-creme-100">3. Abstand:</strong> $d = |\\vec{PF}|$</p>
                                </div>

                                <h4 class="text-xl font-bold text-gold-400 mt-6 mb-3">B2 &ndash; Über den Laufpunkt (ohne Hilfsebene)</h4>
                                <p class="text-creme-200 text-sm mb-3">Wir schreiben den allgemeinen Punkt $F(r)$ der Geraden hin und fordern, dass $\\vec{PF}$ senkrecht auf $\\vec{u}$ steht.</p>
                                <div class="bg-[#fdf6e8] border border-amber-500/45 p-4 rounded-xl">
                                    <div class="math-box text-center text-[#22201c] font-bold text-lg">$$\\left( \\vec{f}(r) - \\vec{p} \\right) \\cdot \\vec{u} = 0$$</div>
                                </div>
                                <p class="text-creme-200 text-sm mt-3">Das ist <strong class="text-creme-100">eine Gleichung mit einer Unbekannten</strong> $r$ und schnell gelöst. Nach demselben Muster funktioniert Abschnitt D.</p>
                            </div>

                            <div class="lg:col-span-2 bg-mocha-800 border border-mocha-600 rounded-2xl p-4 shadow-lg flex flex-col items-center">
                                <h4 class="font-bold text-creme-200 mb-2">Visualisierung: Punkt &ndash; Gerade</h4>
                                <div class="relative w-full flex-1 min-h-[300px] bg-mocha-900 rounded-xl overflow-hidden border border-mocha-500 shadow-inner">
                                    <canvas id="distLineCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                                </div>
                            </div>
                        </div>

                        <!-- Beispiel B -->
                        <div class="bg-mocha-900 border-2 border-gold-500/30 rounded-2xl p-6 md:p-8 mb-8 shadow-lg">
                            <div class="flex items-center gap-2 mb-4">
                                <span class="bg-gold-500 text-mocha-900 font-bold px-3 py-1 rounded-lg text-sm">Beispiel B</span>
                                <span class="text-creme-200 text-sm">beide Wege am selben Zahlenmaterial</span>
                            </div>
                            <p class="text-creme-100 mb-5">Abstand von $P(4|5|3)$ zur Geraden $g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + r \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$</p>

                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                <div class="bg-mocha-800 p-5 rounded-xl border border-blue-500/45">
                                    <strong class="text-[#2b6ca3] block mb-3">Weg B1: Hilfsebene</strong>
                                    <p class="text-sm text-creme-200 mb-2">$E_H$ hat $\\vec{n} = \\vec{u} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$ und geht durch $P$:</p>
                                    <div class="text-sm font-mono bg-mocha-900 p-3 rounded-lg border border-mocha-600 text-creme-100 mb-3">
                                        <div>$2x_1 + x_2 - 2x_3 = 2(4)+5-2(3) = 7$</div>
                                    </div>
                                    <p class="text-sm text-creme-200 mb-2">Gerade einsetzen:</p>
                                    <div class="text-sm font-mono bg-mocha-900 p-3 rounded-lg border border-mocha-600 text-creme-100 space-y-1">
                                        <div>$2(1+2r) + (2+r) - 2(3-2r) = 7$</div>
                                        <div>$-2 + 9r = 7 \\Rightarrow r = 1$</div>
                                    </div>
                                </div>

                                <div class="bg-mocha-800 p-5 rounded-xl border border-green-500/45">
                                    <strong class="text-[#1f6e43] block mb-3">Weg B2: Laufpunkt</strong>
                                    <p class="text-sm text-creme-200 mb-2">Allgemeiner Punkt minus $P$:</p>
                                    <div class="math-box text-center text-creme-100 text-sm mb-2">$$\\vec{f}(r) - \\vec{p} = \\begin{pmatrix} 2r-3 \\\\ r-3 \\\\ -2r \\end{pmatrix}$$</div>
                                    <p class="text-sm text-creme-200 mb-2">Skalarprodukt mit $\\vec{u}$ gleich null setzen:</p>
                                    <div class="text-sm font-mono bg-mocha-900 p-3 rounded-lg border border-mocha-600 text-creme-100 space-y-1">
                                        <div>$2(2r-3) + (r-3) + (-2)(-2r) = 0$</div>
                                        <div>$9r - 9 = 0 \\Rightarrow r = 1$</div>
                                    </div>
                                    <p class="text-xs text-creme-300 mt-2">Gleiches $r$, nur ohne Umweg über eine Ebene.</p>
                                </div>
                            </div>

                            <div class="bg-mocha-800 p-5 rounded-xl border border-gold-500/45 mt-5">
                                <strong class="text-gold-400 block mb-2">Gemeinsamer Abschluss</strong>
                                <div class="math-box text-center text-creme-100">$$\\vec{f} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + 1 \\cdot \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 3 \\\\ 1 \\end{pmatrix} \\quad \\Rightarrow \\quad F(3|3|1)$$</div>
                                <div class="math-box text-center text-creme-100 mt-2">$$\\vec{PF} = \\begin{pmatrix} -1 \\\\ -2 \\\\ -2 \\end{pmatrix} \\quad \\Rightarrow \\quad d = \\sqrt{1+4+4} = 3$$</div>
                            </div>
                        </div>

                        <!-- B3 Kreuzprodukt -->
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                            <h4 class="text-xl font-bold text-gold-400 mb-4">B3 &ndash; Die Flächenformel (Kreuzprodukt)</h4>
                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                                <div>
                                    <p class="text-sm text-creme-200 mb-4">Spannt man aus dem Richtungsvektor $\\vec{u}$ und dem Verbindungsvektor $\\vec{AP}$ ein <strong class="text-creme-100">Parallelogramm</strong> auf, so ist dessen Flächeninhalt $|\\vec{AP} \\times \\vec{u}|$.</p>
                                    <p class="text-sm text-creme-200 mb-4">Für jedes Parallelogramm gilt aber auch: <strong class="text-creme-100">Fläche = Grundseite $\\cdot$ Höhe</strong>. Die Grundseite ist $|\\vec{u}|$, die Höhe ist genau der gesuchte Abstand $d$. Umstellen liefert:</p>
                                    <div class="bg-[#fdf6e8] border border-amber-500/45 p-4 rounded-xl">
                                        <div class="math-box text-center text-[#22201c] font-bold text-lg">$$d = \\frac{|\\vec{AP} \\times \\vec{u}|}{|\\vec{u}|}$$</div>
                                    </div>
                                    <p class="text-xs text-creme-300 mt-3">$A$ ist der Stützpunkt der Geraden. Vorteil: eine einzige Formel, kein Gleichungslösen. Nachteil: <strong class="text-creme-100">kein Lotfußpunkt</strong>.</p>
                                </div>
                                <div class="bg-mocha-900 rounded-xl border border-mocha-600 p-5">
                                    <svg viewBox="0 0 300 190" class="w-full">
                                        <defs>
                                            <marker id="arrPL1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#c9821a" /></marker>
                                            <marker id="arrPL2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#2e8b57" /></marker>
                                        </defs>
                                        <path d="M 40 150 L 200 150 L 260 60 L 100 60 Z" fill="rgba(251,191,36,0.12)" stroke="#c9c2b2" stroke-width="1.5" stroke-dasharray="4,4"/>
                                        <line x1="40" y1="150" x2="200" y2="150" stroke="#c9821a" stroke-width="3" marker-end="url(#arrPL1)"/>
                                        <line x1="40" y1="150" x2="100" y2="60" stroke="#2e8b57" stroke-width="3" marker-end="url(#arrPL2)"/>
                                        <line x1="100" y1="60" x2="100" y2="150" stroke="#c0392b" stroke-width="2.5" stroke-dasharray="5,4"/>
                                        <rect x="100" y="138" width="12" height="12" fill="none" stroke="#c0392b" stroke-width="1.5"/>
                                        <circle cx="40" cy="150" r="4" fill="#22201c"/>
                                        <circle cx="100" cy="60" r="4" fill="#22201c"/>
                                        <text x="26" y="168" fill="#22201c" font-size="13" font-weight="bold">A</text>
                                        <text x="92" y="52" fill="#22201c" font-size="13" font-weight="bold">P</text>
                                        <g transform="translate(150,168)"><text x="0" y="0" fill="#c9821a" font-size="13" font-weight="bold">u</text><path d="M 0 -12 L 8 -12 L 5 -15 M 8 -12 L 5 -9" stroke="#c9821a" stroke-width="1.5" fill="none"/></g>
                                        <g transform="translate(52,98)"><text x="0" y="0" fill="#2e8b57" font-size="13" font-weight="bold">AP</text><path d="M 0 -12 L 18 -12 L 15 -15 M 18 -12 L 15 -9" stroke="#2e8b57" stroke-width="1.5" fill="none"/></g>
                                        <text x="110" y="110" fill="#c0392b" font-size="14" font-weight="bold">d</text>
                                        <g transform="translate(176,105)" fill="#6b665d" font-size="11">
                                            <text x="0" y="0">Fläche = |</text>
                                            <g transform="translate(53,0)"><text x="0" y="0">AP</text><path d="M 0 -10 L 15 -10 L 12.5 -12.5 M 15 -10 L 12.5 -7.5" stroke="#6b665d" stroke-width="1.2" fill="none"/></g>
                                            <text x="70" y="0">×</text>
                                            <g transform="translate(81,0)"><text x="0" y="0">u</text><path d="M 0 -10 L 7 -10 L 4.5 -12.5 M 7 -10 L 4.5 -7.5" stroke="#6b665d" stroke-width="1.2" fill="none"/></g>
                                            <text x="89" y="0">|</text>
                                        </g>
                                    </svg>
                                </div>
                            </div>
                            <div class="bg-mocha-900 p-4 rounded-xl border border-mocha-600 mt-5">
                                <strong class="text-creme-100 block mb-2 text-sm">Kontrolle am Beispiel B</strong>
                                <p class="text-sm text-creme-200">Mit $A(1|2|3)$, $P(4|5|3)$ ist $\\vec{AP} = \\begin{pmatrix} 3 \\\\ 3 \\\\ 0 \\end{pmatrix}$ und</p>
                                <div class="math-box text-center text-creme-100 mt-2">$$\\vec{AP} \\times \\vec{u} = \\begin{pmatrix} 3 \\\\ 3 \\\\ 0 \\end{pmatrix} \\times \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} -6 \\\\ 6 \\\\ -3 \\end{pmatrix}, \\quad |\\vec{AP} \\times \\vec{u}| = 9$$</div>
                                <div class="math-box text-center text-[#22201c] font-bold mt-2">$$d = \\frac{9}{|\\vec{u}|} = \\frac{9}{3} = 3 \\quad \\checkmark$$</div>
                            </div>
                        </div>
                    </div>

                    <!-- ================= C: Parallele Geraden ================= -->
                    <div class="mb-16" id="sec17C">
                        <h3 class="text-2xl font-bold text-creme-100 mb-2 border-b border-mocha-600 pb-2">C. Abstand paralleler Geraden</h3>
                        <p class="text-creme-300 text-sm mb-6">Der einfachste Fall, sobald man den Trick kennt.</p>

                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                            <div class="bg-mocha-900 p-5 rounded-xl border border-gold-500/45 mb-6 shadow-inner">
                                <strong class="text-creme-100 block mb-2 text-lg">Warum das so einfach ist</strong>
                                <p class="text-sm text-creme-200">Parallele Geraden haben <strong class="text-creme-100">überall denselben Abstand</strong>. Man darf sich also auf $h$ einen <strong class="text-creme-100">beliebigen Punkt $B$ herauspicken</strong> &ndash; am bequemsten den Stützpunkt &ndash; und dessen Abstand zur Geraden $g$ berechnen. Damit ist das Problem auf Abschnitt B zurückgeführt.</p>
                            </div>

                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600">
                                    <h4 class="font-bold text-[#1f6e43] mb-3">C1 &ndash; Über das Skalarprodukt</h4>
                                    <p class="text-sm text-creme-200 mb-3">Wir suchen auf $g$ den Lotfußpunkt $F(r)$, für den der Verbindungsvektor zu $B$ senkrecht auf der gemeinsamen Richtung $\\vec{u}$ steht:</p>
                                    <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600">
                                        <div class="math-box text-center text-[#22201c] font-bold">$$\\left( \\vec{f}(r) - \\vec{b} \\right) \\cdot \\vec{u} = 0$$</div>
                                    </div>
                                    <p class="text-sm text-creme-200 mt-3">Eine Gleichung, eine Unbekannte. Danach $d = |\\vec{BF}|$.</p>
                                    <p class="text-xs text-[#22201c] mt-2"><strong>Liefert den Lotfußpunkt mit.</strong></p>
                                </div>

                                <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600">
                                    <h4 class="font-bold text-[#8a5a12] mb-3">C2 &ndash; Über die Fläche</h4>
                                    <p class="text-sm text-creme-200 mb-3">$\\vec{AB}$ (von Stützpunkt zu Stützpunkt) und $\\vec{u}$ spannen ein Parallelogramm auf. Seine Höhe ist der Geradenabstand:</p>
                                    <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600">
                                        <div class="math-box text-center text-[#22201c] font-bold">$$d = \\frac{|\\vec{AB} \\times \\vec{u}|}{|\\vec{u}|}$$</div>
                                    </div>
                                    <p class="text-sm text-creme-200 mt-3">Direkt einsetzen, kein Gleichungssystem.</p>
                                    <p class="text-xs text-[#a23227] mt-2"><strong>Liefert keine Fußpunkte.</strong></p>
                                </div>
                            </div>

                            <div class="bg-[#fdf3f1] border border-[#f1c9c1] rounded-xl p-4 mt-6">
                                <strong class="text-[#a23227] block mb-1">Erst prüfen, dann rechnen!</strong>
                                <p class="text-sm text-creme-200">Beide Formeln gelten nur, wenn die Richtungsvektoren wirklich <strong class="text-creme-100">kollinear</strong> sind. Und Vorsicht: Sind die Geraden <strong class="text-creme-100">identisch</strong>, ist der Abstand $0$ &ndash; das erkennt man daran, dass die Punktprobe von $B$ auf $g$ aufgeht.</p>
                            </div>
                        </div>

                        <div class="bg-mocha-900 border-2 border-gold-500/30 rounded-2xl p-6 md:p-8 shadow-lg">
                            <div class="flex items-center gap-2 mb-4">
                                <span class="bg-gold-500 text-mocha-900 font-bold px-3 py-1 rounded-lg text-sm">Beispiel C</span>
                            </div>
                            <p class="text-creme-100 mb-5">$g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + r \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix} 4 \\\\ 5 \\\\ 3 \\end{pmatrix} + s \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix}$</p>

                            <div class="bg-mocha-800 p-4 rounded-xl border border-blue-500/45 mb-4">
                                <strong class="text-[#2b6ca3] block mb-1">Schritt 0: Parallelität sichern</strong>
                                <p class="text-sm text-creme-200">Die Richtungsvektoren sind identisch, also kollinear. Punktprobe: Liegt $B(4|5|3)$ auf $g$? Zeile I liefert $4 = 1+2r \\Rightarrow r = 1{,}5$, Zeile II aber $5 = 2 + r \\Rightarrow r = 3$. Widerspruch, die Geraden sind also <strong class="text-creme-100">echt parallel</strong>.</p>
                            </div>

                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
                                <div class="bg-mocha-800 p-5 rounded-xl border border-green-500/45">
                                    <strong class="text-[#1f6e43] block mb-2">Weg C1</strong>
                                    <p class="text-sm text-creme-200 mb-2">Das ist exakt die Rechnung aus Beispiel B mit $B(4|5|3)$:</p>
                                    <div class="text-sm font-mono bg-mocha-900 p-3 rounded-lg border border-mocha-600 text-creme-100 space-y-1">
                                        <div>$9r - 9 = 0 \\Rightarrow r = 1$</div>
                                        <div>$F(3|3|1)$</div>
                                        <div>$d = |\\vec{BF}| = 3$</div>
                                    </div>
                                </div>
                                <div class="bg-mocha-800 p-5 rounded-xl border border-amber-500/45">
                                    <strong class="text-[#8a5a12] block mb-2">Weg C2</strong>
                                    <p class="text-sm text-creme-200 mb-2">$\\vec{AB} = \\begin{pmatrix} 3 \\\\ 3 \\\\ 0 \\end{pmatrix}$, Kreuzprodukt wie in B3:</p>
                                    <div class="math-box text-center text-creme-100 text-sm">$$d = \\frac{|\\vec{AB} \\times \\vec{u}|}{|\\vec{u}|} = \\frac{9}{3} = 3$$</div>
                                    <p class="text-xs text-creme-300 mt-2">Beide Wege: $d = 3$ &#10003;</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- ================= D: Windschiefe Geraden ================= -->
                    <div id="sec17D">
                        <h3 class="text-2xl font-bold text-creme-100 mb-2 border-b border-mocha-600 pb-2">D. Abstand windschiefer Geraden</h3>
                        <p class="text-creme-300 text-sm mb-6">Der aufwendigste Fall. Nur hier unterscheiden sich die drei Verfahren im Ergebnis, das sie liefern.</p>

                        <div class="bg-mocha-800 p-6 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                            <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
                                <div class="lg:col-span-2 flex flex-col items-center order-2 lg:order-1">
                                    <h4 class="font-bold text-creme-200 mb-2">Visualisierung: Windschief</h4>
                                    <div class="relative w-full flex-1 min-h-[300px] bg-mocha-900 rounded-xl overflow-hidden border border-mocha-500 shadow-inner">
                                        <canvas id="distSkewCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                                    </div>
                                </div>
                                <div class="lg:col-span-3 order-1 lg:order-2">
                                    <div class="bg-mocha-900 p-5 rounded-xl border border-gold-500/45 shadow-inner mb-4">
                                        <strong class="text-creme-100 block mb-2 text-lg">Das gemeinsame Lot</strong>
                                        <p class="text-sm text-creme-200 mb-2">Zwischen zwei windschiefen Geraden gibt es <strong class="text-creme-100">genau eine</strong> Strecke, die auf beiden senkrecht steht: das <strong class="text-creme-100">gemeinsame Lot</strong>. Seine Länge ist der gesuchte Abstand.</p>
                                        <p class="text-sm text-creme-200">Da diese Strecke senkrecht auf $\\vec{u}$ <em>und</em> auf $\\vec{v}$ steht, zeigt sie in Richtung $\\vec{u} \\times \\vec{v}$ &ndash; darauf laufen alle drei Verfahren hinaus.</p>
                                    </div>
                                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div class="bg-mocha-900 p-3 rounded-xl border border-mocha-600 text-center">
                                            <strong class="text-[#2b6ca3] block text-sm mb-1">D1 Hilfsebene</strong>
                                            <span class="text-xs text-creme-200">+ HNF</span>
                                        </div>
                                        <div class="bg-mocha-900 p-3 rounded-xl border border-gold-500/40 text-center">
                                            <strong class="text-gold-400 block text-sm mb-1">D2 Vektorzug</strong>
                                            <span class="text-xs text-creme-200">+ LGS, mit Fußpunkten</span>
                                        </div>
                                        <div class="bg-mocha-900 p-3 rounded-xl border border-mocha-600 text-center">
                                            <strong class="text-[#8a5a12] block text-sm mb-1">D3 Spatprodukt</strong>
                                            <span class="text-xs text-creme-200">Einzeiler</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- gemeinsame Aufgabenstellung -->
                        <div class="bg-[#fdf6e8] border border-[#f0dcb4] rounded-2xl p-5 mb-8">
                            <strong class="text-gold-400 block mb-2">Durchgehendes Beispiel D</strong>
                            <p class="text-creme-100 text-sm mb-3">Alle drei Verfahren rechnen wir am selben Paar durch:</p>
                            <div class="math-box text-center text-creme-100">$$g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + r \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} \\qquad h: \\vec{x} = \\begin{pmatrix} 6 \\\\ -3 \\\\ 1 \\end{pmatrix} + s \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$$</div>
                            <p class="text-xs text-creme-300 mt-3 text-center">Die Richtungsvektoren sind nicht kollinear und das Gleichsetzen führt auf einen Widerspruch &ndash; die Geraden sind windschief.</p>
                        </div>

                        <!-- D1 -->
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                            <h4 class="text-xl font-bold text-[#2b6ca3] mb-4">D1 &ndash; Hilfsebene + Hesse'sche Normalenform</h4>
                            <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 space-y-3 text-sm text-creme-200 mb-5">
                                <p><strong class="text-creme-100">1. Hilfsebene $E_H$ aufstellen:</strong> Sie enthält $g$ und ist parallel zu $h$. Stützvektor = Stützvektor von $g$, Spannvektoren = <strong class="text-creme-100">beide</strong> Richtungsvektoren $\\vec{u}$ und $\\vec{v}$.</p>
                                <p><strong class="text-creme-100">2. Reduktion:</strong> Weil $h$ nun überall parallel zu $E_H$ verläuft, ist der Abstand von $h$ zu $E_H$ genau der gesuchte Geradenabstand.</p>
                                <p><strong class="text-creme-100">3. HNF anwenden:</strong> Berechne den Abstand des Stützpunktes $B$ von $h$ zur Ebene $E_H$ &ndash; mit der Formel aus Teil A.</p>
                            </div>

                            <div class="space-y-4">
                                <div class="bg-mocha-900 p-4 rounded-xl border border-blue-500/45">
                                    <strong class="text-[#2b6ca3] block mb-2">Normalenvektor der Hilfsebene</strong>
                                    <div class="math-box text-center text-creme-100">$$\\vec{n} = \\vec{u} \\times \\vec{v} = \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} \\times \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -6 \\\\ 3 \\end{pmatrix}$$</div>
                                    <p class="text-sm text-creme-200 mt-2 text-center">Wir kürzen mit 3 zu $\\vec{n} = \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$, also $|\\vec{n}| = 3$.</p>
                                </div>
                                <div class="bg-mocha-900 p-4 rounded-xl border border-green-500/45">
                                    <strong class="text-[#1f6e43] block mb-2">Koordinatenform von $E_H$</strong>
                                    <p class="text-sm text-creme-200 mb-2">Stützpunkt $A(1|2|3)$ einsetzen: $2(1) - 2(2) + 3 = 1$</p>
                                    <div class="math-box text-center text-[#22201c]">$$E_H: 2x_1 - 2x_2 + x_3 = 1$$</div>
                                </div>
                                <div class="bg-mocha-900 p-4 rounded-xl border border-gold-500/45">
                                    <strong class="text-gold-400 block mb-2">Abstand von $B(6|-3|1)$ zu $E_H$</strong>
                                    <div class="math-box text-center text-[#22201c] font-bold">$$d = \\frac{|2 \\cdot 6 - 2 \\cdot (-3) + 1 - 1|}{3} = \\frac{|12 + 6 + 1 - 1|}{3} = \\frac{18}{3} = 6$$</div>
                                </div>
                            </div>
                        </div>

                        <!-- D2 Vektorzug -->
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border-2 border-gold-500/40 mb-8">
                            <div class="flex items-center gap-3 mb-4">
                                <h4 class="text-xl font-bold text-gold-400">D2 &ndash; Der geschlossene Vektorzug</h4>
                                <span class="bg-gold-500/20 text-[#22201c] text-xs font-bold px-2 py-1 rounded border border-gold-500/40">liefert die Fußpunkte</span>
                            </div>

                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                                <div>
                                    <div class="bg-mocha-900 p-5 rounded-xl border border-gold-500/45 shadow-inner mb-4">
                                        <strong class="text-creme-100 block mb-2">Die Idee: eine Rundreise, die bei null endet</strong>
                                        <p class="text-sm text-creme-200 mb-2">Wir laufen im Kreis: von $A$ ein Stück auf $g$ zum Fußpunkt $F_g$, dann über das Lot zu $F_h$, dann auf $h$ zurück zu $B$ und schließlich von $B$ direkt zurück zu $A$. Wir sind wieder am Start &ndash; die Vektorkette summiert sich also zu null:</p>
                                        <div class="math-box text-center text-[#22201c] font-bold text-sm mt-3">$$r\\,\\vec{u} + \\vec{w} - s\\,\\vec{v} - \\vec{AB} = \\vec{0}$$</div>
                                    </div>
                                    <p class="text-sm text-creme-200 mb-3">Nach dem Verbindungsvektor $\\vec{w}$ zwischen den beiden Fußpunkten aufgelöst heißt das:</p>
                                    <div class="bg-[#fdf6e8] border border-amber-500/45 p-4 rounded-xl">
                                        <div class="math-box text-center text-[#22201c] font-bold">$$\\vec{w}(r,s) = \\vec{AB} + s\\,\\vec{v} - r\\,\\vec{u}$$</div>
                                    </div>
                                </div>

                                <div class="bg-mocha-900 rounded-xl border border-mocha-600 p-5 flex flex-col justify-center">
                                    <svg viewBox="0 0 320 220" class="w-full">
                                        <defs>
                                            <marker id="arrVZ1" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#2b6ca3" /></marker>
                                            <marker id="arrVZ2" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#2e8b57" /></marker>
                                            <marker id="arrVZ3" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><polygon points="0 0, 8 3, 0 6" fill="#c0392b" /></marker>
                                        </defs>
                                        <line x1="20" y1="175" x2="300" y2="140" stroke="#c9c2b2" stroke-width="1.5" stroke-dasharray="3,3"/>
                                        <line x1="30" y1="55" x2="290" y2="95" stroke="#c9c2b2" stroke-width="1.5" stroke-dasharray="3,3"/>
                                        <text x="300" y="158" fill="#6b665d" font-size="13" font-style="italic">g</text>
                                        <text x="292" y="88" fill="#6b665d" font-size="13" font-style="italic">h</text>
                                        <line x1="60" y1="170" x2="160" y2="157" stroke="#2b6ca3" stroke-width="3" marker-end="url(#arrVZ1)"/>
                                        <line x1="105" y1="66" x2="205" y2="82" stroke="#2e8b57" stroke-width="3" marker-end="url(#arrVZ2)"/>
                                        <line x1="160" y1="157" x2="205" y2="82" stroke="#c0392b" stroke-width="3.5" marker-end="url(#arrVZ3)"/>
                                        <line x1="60" y1="170" x2="105" y2="66" stroke="#c9821a" stroke-width="2" stroke-dasharray="5,4"/>
                                        <circle cx="60" cy="170" r="4.5" fill="#22201c"/>
                                        <circle cx="105" cy="66" r="4.5" fill="#22201c"/>
                                        <circle cx="160" cy="157" r="5" fill="#c0392b"/>
                                        <circle cx="205" cy="82" r="5" fill="#c0392b"/>
                                        <rect x="152" y="143" width="13" height="13" fill="none" stroke="#c0392b" stroke-width="1.5" transform="rotate(-9 158 149)"/>
                                        <text x="46" y="190" fill="#22201c" font-size="13" font-weight="bold">A</text>
                                        <text x="94" y="56" fill="#22201c" font-size="13" font-weight="bold">B</text>
                                        <text x="150" y="180" fill="#c0392b" font-size="12" font-weight="bold">F<tspan font-size="9" dy="3">g</tspan></text>
                                        <text x="212" y="76" fill="#c0392b" font-size="12" font-weight="bold">F<tspan font-size="9" dy="3">h</tspan></text>
                                        <g transform="translate(100,152)" fill="#2b6ca3" font-size="12" font-weight="bold">
                                            <text x="0" y="0">r&#183;</text>
                                            <g transform="translate(10,0)"><text x="0" y="0">u</text><path d="M 0 -11 L 8 -11 L 5.5 -13.5 M 8 -11 L 5.5 -8.5" stroke="#2b6ca3" stroke-width="1.4" fill="none"/></g>
                                        </g>
                                        <g transform="translate(145,65)" fill="#2e8b57" font-size="12" font-weight="bold">
                                            <text x="0" y="0">s&#183;</text>
                                            <g transform="translate(12.5,0)"><text x="0" y="0">v</text><path d="M 0 -11 L 8 -11 L 5.5 -13.5 M 8 -11 L 5.5 -8.5" stroke="#2e8b57" stroke-width="1.4" fill="none"/></g>
                                        </g>
                                        <g transform="translate(185,125)"><text x="0" y="0" fill="#c0392b" font-size="13" font-weight="bold">w</text><path d="M 0 -12 L 11 -12 L 8 -15 M 11 -12 L 8 -9" stroke="#c0392b" stroke-width="1.5" fill="none"/></g>
                                        <g transform="translate(58,115)"><text x="0" y="0" fill="#c9821a" font-size="12" font-weight="bold">AB</text><path d="M 0 -11 L 17 -11 L 14.5 -13.5 M 17 -11 L 14.5 -8.5" stroke="#c9821a" stroke-width="1.4" fill="none"/></g>
                                    </svg>
                                    <p class="text-xs text-creme-300 text-center mt-3">Der geschlossene Zug $A \\to F_g \\to F_h \\to B \\to A$</p>
                                </div>
                            </div>

                            <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600 mb-6">
                                <strong class="text-creme-100 block mb-3">Die zwei Bedingungen</strong>
                                <p class="text-sm text-creme-200 mb-3">$\\vec{w}$ ist das gemeinsame Lot &ndash; es muss also auf <strong class="text-creme-100">beiden</strong> Richtungsvektoren senkrecht stehen. Das sind genau zwei Gleichungen für die zwei Unbekannten $r$ und $s$:</p>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div class="bg-mocha-800 p-4 rounded-lg border border-mocha-600">
                                        <div class="math-box text-center text-[#22201c] font-bold">$$\\vec{w} \\cdot \\vec{u} = 0$$</div>
                                    </div>
                                    <div class="bg-mocha-800 p-4 rounded-lg border border-mocha-600">
                                        <div class="math-box text-center text-[#22201c] font-bold">$$\\vec{w} \\cdot \\vec{v} = 0$$</div>
                                    </div>
                                </div>
                                <p class="text-sm text-creme-200 mt-3">Ein $2 \\times 2$-LGS. Danach kennt man neben dem Abstand auch <strong class="text-creme-100">die beiden Punkte, an denen die Geraden einander am nächsten kommen</strong>.</p>
                            </div>

                            <div class="space-y-4">
                                <div class="bg-mocha-900 p-4 rounded-xl border border-blue-500/45">
                                    <strong class="text-[#2b6ca3] block mb-2">Schritt 1: $\\vec{w}$ allgemein aufstellen</strong>
                                    <p class="text-sm text-creme-200 mb-2">Mit $\\vec{AB} = \\begin{pmatrix} 5 \\\\ -5 \\\\ -2 \\end{pmatrix}$:</p>
                                    <div class="math-box text-center text-creme-100">$$\\vec{w} = \\begin{pmatrix} 5 \\\\ -5 \\\\ -2 \\end{pmatrix} + s \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix} - r \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} 5 + s - 2r \\\\ -5 + 2s - r \\\\ -2 + 2s + 2r \\end{pmatrix}$$</div>
                                </div>

                                <div class="bg-mocha-900 p-4 rounded-xl border border-green-500/45">
                                    <strong class="text-[#1f6e43] block mb-2">Schritt 2: Das LGS aufstellen</strong>
                                    <div class="text-sm text-creme-200 space-y-2">
                                        <p><strong class="text-creme-100">I:</strong> $\\vec{w} \\cdot \\vec{u} = 0$</p>
                                        <div class="font-mono bg-mocha-800 p-3 rounded-lg border border-mocha-600 text-creme-100 text-xs space-y-1">
                                            <div>$2(5+s-2r) + 1(-5+2s-r) - 2(-2+2s+2r) = 0$</div>
                                            <div>$9 - 9r = 0$</div>
                                        </div>
                                        <p class="mt-3"><strong class="text-creme-100">II:</strong> $\\vec{w} \\cdot \\vec{v} = 0$</p>
                                        <div class="font-mono bg-mocha-800 p-3 rounded-lg border border-mocha-600 text-creme-100 text-xs space-y-1">
                                            <div>$1(5+s-2r) + 2(-5+2s-r) + 2(-2+2s+2r) = 0$</div>
                                            <div>$-9 + 9s = 0$</div>
                                        </div>
                                    </div>
                                    <div class="bg-[#fdf6e8] border border-[#f0dcb4] rounded-lg p-3 mt-3">
                                        <p class="text-xs text-creme-200">Hier fallen die gemischten Terme weg, weil zufällig $\\vec{u} \\cdot \\vec{v} = 0$ gilt. <strong class="text-creme-100">Im Normalfall</strong> stehen in beiden Gleichungen sowohl $r$ als auch $s$ &ndash; dann löst man das $2 \\times 2$-System wie gewohnt mit dem Additionsverfahren.</p>
                                    </div>
                                </div>

                                <div class="bg-mocha-900 p-4 rounded-xl border border-purple-500/45">
                                    <strong class="text-[#6b4c9a] block mb-2">Schritt 3: Die Lotfußpunkte</strong>
                                    <p class="text-sm text-creme-200 mb-2">Aus dem LGS: $r = 1$ und $s = 1$. Einsetzen in die Geraden:</p>
                                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600">
                                            <div class="math-box text-center text-creme-100 text-sm">$$\\vec{f_g} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} + 1 \\cdot \\begin{pmatrix} 2 \\\\ 1 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 3 \\\\ 1 \\end{pmatrix}$$</div>
                                            <p class="text-center text-[#22201c] font-bold text-sm mt-1">$F_g(3|3|1)$</p>
                                        </div>
                                        <div class="bg-mocha-800 p-3 rounded-lg border border-mocha-600">
                                            <div class="math-box text-center text-creme-100 text-sm">$$\\vec{f_h} = \\begin{pmatrix} 6 \\\\ -3 \\\\ 1 \\end{pmatrix} + 1 \\cdot \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ -1 \\\\ 3 \\end{pmatrix}$$</div>
                                            <p class="text-center text-[#22201c] font-bold text-sm mt-1">$F_h(7|-1|3)$</p>
                                        </div>
                                    </div>
                                </div>

                                <div class="bg-mocha-900 p-4 rounded-xl border border-gold-500/45">
                                    <strong class="text-gold-400 block mb-2">Schritt 4: Der Abstand</strong>
                                    <div class="math-box text-center text-creme-100">$$\\vec{w} = \\vec{f_h} - \\vec{f_g} = \\begin{pmatrix} 4 \\\\ -4 \\\\ 2 \\end{pmatrix}$$</div>
                                    <div class="math-box text-center text-[#22201c] font-bold mt-2">$$d = \\sqrt{16 + 16 + 4} = \\sqrt{36} = 6$$</div>
                                    <p class="text-xs text-creme-300 mt-3 text-center">Kontrolle: $\\vec{w}$ ist ein Vielfaches von $\\vec{n} = \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$ &ndash; das gemeinsame Lot zeigt tatsächlich in Richtung $\\vec{u} \\times \\vec{v}$. &#10003;</p>
                                </div>
                            </div>
                        </div>

                        <!-- D3 -->
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600 mb-8">
                            <h4 class="text-xl font-bold text-gold-400 mb-4">D3 &ndash; Die Spatprodukt-Formel</h4>
                            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                                <div>
                                    <p class="text-sm text-creme-200 mb-3">D1 lässt sich zu einer einzigen Formel zusammenfassen. Man projiziert den Verbindungsvektor $\\vec{AB}$ auf die Richtung des gemeinsamen Lots.</p>
                                    <div class="bg-[#fdf6e8] border border-amber-500/45 p-4 rounded-xl">
                                        <div class="math-box text-center text-[#22201c] font-bold text-lg">$$d = \\frac{|\\vec{AB} \\cdot (\\vec{u} \\times \\vec{v})|}{|\\vec{u} \\times \\vec{v}|}$$</div>
                                    </div>
                                    <p class="text-xs text-creme-300 mt-3">Der Zähler heißt <strong class="text-creme-100">Spatprodukt</strong> und ist das Volumen des von $\\vec{AB}$, $\\vec{u}$ und $\\vec{v}$ aufgespannten Spats. Geteilt durch die Grundfläche $|\\vec{u} \\times \\vec{v}|$ bleibt die Höhe, also der Abstand.</p>
                                </div>
                                <div class="bg-mocha-900 p-5 rounded-xl border border-mocha-600">
                                    <strong class="text-creme-100 block mb-2 text-sm">Am Beispiel D</strong>
                                    <div class="math-box text-center text-creme-100 text-sm">$$\\vec{AB} \\cdot (\\vec{u} \\times \\vec{v}) = \\begin{pmatrix} 5 \\\\ -5 \\\\ -2 \\end{pmatrix} \\cdot \\begin{pmatrix} 6 \\\\ -6 \\\\ 3 \\end{pmatrix} = 54$$</div>
                                    <div class="math-box text-center text-creme-100 text-sm mt-2">$$|\\vec{u} \\times \\vec{v}| = \\sqrt{36+36+9} = 9$$</div>
                                    <div class="math-box text-center text-[#22201c] font-bold mt-2">$$d = \\frac{54}{9} = 6 \\quad \\checkmark$$</div>
                                </div>
                            </div>
                            <div class="bg-[#eef4f9] border border-[#cdddea] rounded-xl p-4 mt-5">
                                <p class="text-sm text-creme-200"><strong class="text-[#2b6ca3]">Praktischer Nebeneffekt:</strong> Ist das Spatprodukt $= 0$, liegen $\\vec{AB}$, $\\vec{u}$ und $\\vec{v}$ in einer Ebene. Die Geraden sind dann <strong class="text-creme-100">nicht</strong> windschief, sondern schneiden sich oder sind parallel. Das Spatprodukt taugt damit auch als Windschief-Test.</p>
                            </div>
                        </div>

                        <!-- Vergleichstabelle D -->
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl shadow-lg border border-mocha-600">
                            <h4 class="text-xl font-bold text-creme-100 mb-4">Welches Verfahren wann?</h4>
                            <div class="overflow-x-auto">
                                <table class="w-full text-sm border-collapse min-w-[640px]">
                                    <thead>
                                        <tr class="bg-mocha-900">
                                            <th class="text-left p-3 text-gold-400 border border-mocha-600">Verfahren</th>
                                            <th class="text-left p-3 text-gold-400 border border-mocha-600">Aufwand</th>
                                            <th class="text-left p-3 text-gold-400 border border-mocha-600">Liefert Fußpunkte?</th>
                                            <th class="text-left p-3 text-gold-400 border border-mocha-600">Ideal bei</th>
                                        </tr>
                                    </thead>
                                    <tbody class="text-creme-200">
                                        <tr>
                                            <td class="p-3 border border-mocha-600"><strong class="text-[#2b6ca3]">D1</strong> Hilfsebene + HNF</td>
                                            <td class="p-3 border border-mocha-600">mittel</td>
                                            <td class="p-3 border border-mocha-600"><span class="text-[#a23227]">nein</span></td>
                                            <td class="p-3 border border-mocha-600">"Berechne den Abstand." (klassischer Abiweg)</td>
                                        </tr>
                                        <tr class="bg-mocha-900/50">
                                            <td class="p-3 border border-mocha-600"><strong class="text-gold-400">D2</strong> Vektorzug + LGS</td>
                                            <td class="p-3 border border-mocha-600">hoch</td>
                                            <td class="p-3 border border-mocha-600"><span class="text-[#1f6e43]">ja, beide</span></td>
                                            <td class="p-3 border border-mocha-600">"Wo kommen sich die Geraden am nächsten?", Sachaufgaben (Flugbahnen)</td>
                                        </tr>
                                        <tr>
                                            <td class="p-3 border border-mocha-600"><strong class="text-[#8a5a12]">D3</strong> Spatprodukt</td>
                                            <td class="p-3 border border-mocha-600">gering</td>
                                            <td class="p-3 border border-mocha-600"><span class="text-[#a23227]">nein</span></td>
                                            <td class="p-3 border border-mocha-600">schnelle Kontrolle des eigenen Ergebnisses</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="bg-[#fdf6e8] border border-[#f0dcb4] rounded-xl p-4 mt-5">
                                <strong class="text-[#22201c] block mb-1">Woran du das Verfahren erkennst</strong>
                                <p class="text-sm text-creme-200">Fragt die Aufgabe nur nach einer Zahl, nimm D1 oder D3. Fragt sie danach, an welcher Stelle oder wann sich die Geraden am nächsten kommen, brauchst du D2.</p>
                            </div>
                        </div>
                    </div>
                </div>`;
            let exercises = [
                {
                    q: "Berechne den Abstand des Punktes $P(2|1|4)$ zur Ebene $E: 2x_1 - 2x_2 + x_3 = 6$ mithilfe der Hesse'schen Normalenform.",
                    a: "1. Länge des Normalenvektors $\\vec{n} = \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$:<br>$|\\vec{n}| = \\sqrt{4+4+1} = 3$<br><br>2. Einsetzen in die Betragsformel:<br>$d = \\frac{|2(2) - 2(1) + 4 - 6|}{3} = \\frac{|0|}{3} = 0$<br><br><strong class='text-gold-300'>Der Abstand ist 0 &ndash; der Punkt liegt direkt in der Ebene!</strong>"
                },
                {
                    q: "Bestimme den Lotfußpunkt $F$ und den Spiegelpunkt $P'$ von $P(3|6|6)$ bezüglich der Ebene $E: x_1 + 2x_2 + 2x_3 = 9$.",
                    a: "<strong class='text-creme-100'>1. Lotgerade:</strong> $h: \\vec{x} = \\begin{pmatrix} 3 \\\\ 6 \\\\ 6 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$<br><br><strong class='text-creme-100'>2. Schnitt mit E:</strong><br>$(3+t) + 2(6+2t) + 2(6+2t) = 9$<br>$3 + t + 12 + 4t + 12 + 4t = 9$<br>$27 + 9t = 9 \\Rightarrow t = -2$<br><br><strong class='text-creme-100'>3. Lotfußpunkt:</strong><br>$\\vec{f} = \\begin{pmatrix} 3 \\\\ 6 \\\\ 6 \\end{pmatrix} - 2\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix} \\Rightarrow$ <strong class='text-gold-300'>$F(1|2|2)$</strong><br><br><strong class='text-creme-100'>4. Abstand und Spiegelpunkt:</strong><br>$\\vec{PF} = \\begin{pmatrix} -2 \\\\ -4 \\\\ -4 \\end{pmatrix}$, also $d = \\sqrt{4+16+16} = 6$<br>$\\vec{p'} = \\vec{p} + 2\\vec{PF} = \\begin{pmatrix} 3 \\\\ 6 \\\\ 6 \\end{pmatrix} + \\begin{pmatrix} -4 \\\\ -8 \\\\ -8 \\end{pmatrix} \\Rightarrow$ <strong class='text-gold-300'>$P'(-1|-2|-2)$</strong>"
                },
                {
                    q: "Berechne den Abstand des Punktes $P(4|0|5)$ zur Geraden $g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + r \\begin{pmatrix} 2 \\\\ 2 \\\\ 1 \\end{pmatrix}$ &ndash; einmal über den Laufpunkt und einmal über die Flächenformel.",
                    a: "<strong class='text-creme-100'>Weg 1 (Laufpunkt):</strong><br>$\\vec{f}(r) - \\vec{p} = \\begin{pmatrix} 1+2r-4 \\\\ 2r \\\\ 2+r-5 \\end{pmatrix} = \\begin{pmatrix} 2r-3 \\\\ 2r \\\\ r-3 \\end{pmatrix}$<br>Bedingung $(\\vec{f}(r)-\\vec{p}) \\cdot \\vec{u} = 0$:<br>$2(2r-3) + 2(2r) + (r-3) = 9r - 9 = 0 \\Rightarrow r = 1$<br>$F(3|2|3)$, $\\vec{PF} = \\begin{pmatrix} -1 \\\\ 2 \\\\ -2 \\end{pmatrix}$, also $d = \\sqrt{1+4+4} = $ <strong class='text-gold-300'>$3$</strong><br><br><strong class='text-creme-100'>Weg 2 (Flächenformel):</strong><br>$\\vec{AP} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 3 \\end{pmatrix}$, $\\vec{AP} \\times \\vec{u} = \\begin{pmatrix} 0 \\cdot 1 - 3 \\cdot 2 \\\\ 3 \\cdot 2 - 3 \\cdot 1 \\\\ 3 \\cdot 2 - 0 \\cdot 2 \\end{pmatrix} = \\begin{pmatrix} -6 \\\\ 3 \\\\ 6 \\end{pmatrix}$<br>$|\\vec{AP} \\times \\vec{u}| = \\sqrt{36+9+36} = 9$ und $|\\vec{u}| = 3$<br>$d = \\frac{9}{3} = $ <strong class='text-gold-300'>$3$</strong> &ndash; beide Wege stimmen überein."
                },
                {
                    q: "Zeige, dass $g: \\vec{x} = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + r \\begin{pmatrix} 2 \\\\ 2 \\\\ 1 \\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix} 4 \\\\ 0 \\\\ 5 \\end{pmatrix} + s \\begin{pmatrix} 4 \\\\ 4 \\\\ 2 \\end{pmatrix}$ echt parallel sind, und berechne ihren Abstand.",
                    a: "<strong class='text-creme-100'>1. Parallelität:</strong> $\\begin{pmatrix} 4 \\\\ 4 \\\\ 2 \\end{pmatrix} = 2 \\cdot \\begin{pmatrix} 2 \\\\ 2 \\\\ 1 \\end{pmatrix}$ &ndash; die Richtungsvektoren sind kollinear.<br><br><strong class='text-creme-100'>2. Echt parallel oder identisch?</strong> Punktprobe mit $B(4|0|5)$ auf $g$:<br>I: $4 = 1+2r \\Rightarrow r = 1{,}5$<br>II: $0 = 2r \\Rightarrow r = 0$<br>Widerspruch &rArr; <strong class='text-gold-300'>echt parallel</strong>.<br><br><strong class='text-creme-100'>3. Abstand</strong> (Punkt $B$ zur Geraden $g$, Flächenformel):<br>$\\vec{AB} = \\begin{pmatrix} 3 \\\\ 0 \\\\ 3 \\end{pmatrix}$, $|\\vec{AB} \\times \\vec{u}| = 9$, $|\\vec{u}| = 3$<br>$d = \\frac{9}{3} = $ <strong class='text-gold-300'>$3$</strong><br><br><em class='text-mocha-300'>Achtung: In der Formel muss der Richtungsvektor stehen, dessen Länge man auch im Nenner verwendet &ndash; hier durchgehend $\\vec{u}$.</em>"
                },
                {
                    q: "Berechne den Abstand der windschiefen Geraden $g: \\vec{x} = r \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix} 3 \\\\ 6 \\\\ -3 \\end{pmatrix} + s \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$ mit der Spatprodukt-Formel.",
                    a: "<strong class='text-creme-100'>1. Kreuzprodukt der Richtungsvektoren:</strong><br>$\\vec{u} \\times \\vec{v} = \\begin{pmatrix} 2 \\cdot 1 - 2 \\cdot (-2) \\\\ 2 \\cdot 2 - 1 \\cdot 1 \\\\ 1 \\cdot (-2) - 2 \\cdot 2 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 3 \\\\ -6 \\end{pmatrix}$<br>$|\\vec{u} \\times \\vec{v}| = \\sqrt{36+9+36} = 9$<br><br><strong class='text-creme-100'>2. Spatprodukt:</strong> mit $\\vec{AB} = \\begin{pmatrix} 3 \\\\ 6 \\\\ -3 \\end{pmatrix}$<br>$\\vec{AB} \\cdot (\\vec{u} \\times \\vec{v}) = 18 + 18 + 18 = 54$<br><br><strong class='text-creme-100'>3. Abstand:</strong><br>$d = \\frac{|54|}{9} = $ <strong class='text-gold-300'>$6$</strong><br><br>Da das Spatprodukt nicht null ist, sind die Geraden tatsächlich windschief."
                },
                {
                    q: "Bestimme für dieselben Geraden $g: \\vec{x} = r \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ und $h: \\vec{x} = \\begin{pmatrix} 3 \\\\ 6 \\\\ -3 \\end{pmatrix} + s \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$ die beiden Punkte, an denen sich die Geraden am nächsten kommen.",
                    a: "Wir brauchen den Vektorzug (Verfahren D2).<br><br><strong class='text-creme-100'>1. Verbindungsvektor der Laufpunkte:</strong><br>$\\vec{w} = \\vec{AB} + s\\vec{v} - r\\vec{u} = \\begin{pmatrix} 3+2s-r \\\\ 6-2s-2r \\\\ -3+s-2r \\end{pmatrix}$<br><br><strong class='text-creme-100'>2. Beide Orthogonalitätsbedingungen:</strong><br>I: $\\vec{w} \\cdot \\vec{u} = 0$<br>$(3+2s-r) + 2(6-2s-2r) + 2(-3+s-2r) = 9 - 9r = 0 \\Rightarrow r = 1$<br><br>II: $\\vec{w} \\cdot \\vec{v} = 0$<br>$2(3+2s-r) - 2(6-2s-2r) + (-3+s-2r) = -9 + 9s = 0 \\Rightarrow s = 1$<br><br><strong class='text-creme-100'>3. Die Fußpunkte:</strong><br>$\\vec{f_g} = 1 \\cdot \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix} \\Rightarrow$ <strong class='text-gold-300'>$F_g(1|2|2)$</strong><br>$\\vec{f_h} = \\begin{pmatrix} 3 \\\\ 6 \\\\ -3 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix} \\Rightarrow$ <strong class='text-gold-300'>$F_h(5|4|-2)$</strong><br><br><strong class='text-creme-100'>4. Kontrolle:</strong> $\\vec{w} = \\begin{pmatrix} 4 \\\\ 2 \\\\ -4 \\end{pmatrix}$, $d = \\sqrt{16+4+16} = 6$ &ndash; passt zum Ergebnis der Spatprodukt-Formel. &#10003;"
                },
                {
                    q: "Wann haben zwei windschiefe Geraden den Abstand null?",
                    a: "Windschiefe Geraden haben nach Definition <strong>niemals</strong> den Abstand null. Wäre der Abstand null, hätten sie einen gemeinsamen Punkt und würden sich schneiden. Da \"windschief\" aber genau bedeutet, dass sie sich weder schneiden noch parallel sind, ist ihr Abstand immer strikt größer als null.<br><br>Rechnerisch sieht man das am Spatprodukt: Ist $\\vec{AB} \\cdot (\\vec{u} \\times \\vec{v}) = 0$, so liegen die Geraden in einer gemeinsamen Ebene &ndash; sie sind dann eben <strong class='text-gold-300'>nicht</strong> windschief."
                }
            ];
            return html + renderExercises(exercises);
        }

        // --- Canvas Zeichenfunktionen ---