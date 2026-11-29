        // --- Neue Kapitel: Lage zweier Ebenen, Abitur-Training ---
        function getTopicLageEbenenHTML() {
            const html = String.raw`
                <div class="max-w-5xl mx-auto">
                    <div class="topic-head"><h2>Lage zweier Ebenen</h2></div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <div class="space-y-6">
                            <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl border border-mocha-600">
                                <h3 class="text-2xl text-creme-100 mb-4">Drei Möglichkeiten</h3>
                                <p class="text-lg text-creme-200 mb-4">Man vergleicht zuerst die Normalenvektoren $\vec n_1$ und $\vec n_2$.</p>
                                <ul class="space-y-3 text-creme-200">
                                    <li><strong class="text-creme-100">Echt parallel:</strong> $\vec n_1$ und $\vec n_2$ sind kollinear, aber ein Punkt von $E_1$ liegt nicht in $E_2$.</li>
                                    <li><strong class="text-creme-100">Identisch:</strong> $\vec n_1$ und $\vec n_2$ sind kollinear, und ein Punkt von $E_1$ liegt auch in $E_2$. Dann ist die eine Gleichung ein Vielfaches der anderen.</li>
                                    <li><strong class="text-creme-100">Schneidend:</strong> $\vec n_1$ und $\vec n_2$ sind nicht kollinear. Die Ebenen schneiden sich in einer <strong>Schnittgeraden</strong>.</li>
                                </ul>
                            </div>
                            <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl border border-mocha-600">
                                <h3 class="text-2xl text-creme-100 mb-3">Schnittgerade berechnen</h3>
                                <p class="text-creme-200 mb-2">Beispiel: $E_1:x_1+x_2+x_3=4$ und $E_2:x_1-x_2+2x_3=2$.</p>
                                <p class="text-creme-200 mb-2"><strong class="text-creme-100">Weg 1, Parameter einführen:</strong> Setze $x_3=t$. Dann gilt $x_1+x_2=4-t$ und $x_1-x_2=2-2t$. Addieren und subtrahieren liefert $x_1=3-1{,}5t$ und $x_2=1+0{,}5t$.</p>
                                <div class="bg-[#fdf6e8] p-3 rounded-xl text-center math-box">$$s:\vec x=\begin{pmatrix}3\\1\\0\end{pmatrix}+t\begin{pmatrix}-1{,}5\\0{,}5\\1\end{pmatrix}$$</div>
                                <p class="text-creme-200 mt-3"><strong class="text-creme-100">Weg 2, Kreuzprodukt:</strong> Die Schnittgerade liegt in beiden Ebenen, also steht ihr Richtungsvektor auf beiden Normalenvektoren senkrecht: $\vec u=\vec n_1\times\vec n_2=\begin{pmatrix}3\\-1\\-2\end{pmatrix}$. Dazu braucht man noch einen gemeinsamen Punkt, etwa mit $x_3=0$: $(3|1|0)$.</p>
                            </div>
                        </div>
                        <div class="space-y-6">
                            <div class="bg-mocha-800 border border-mocha-600 rounded-2xl p-4 flex flex-col items-center">
                                <h3 class="w-full text-center text-creme-100 mb-1">Zwei Ebenen, eine Gerade</h3>
                                <p class="text-base text-creme-300 text-center mb-3">Schritt für Schritt: $E_1$, dann $E_2$, dann die Schnittgerade $s$.</p>
                                <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-[4/3]">
                                    <canvas id="lageEbenenCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                                </div>
                            </div>
                            <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl border border-mocha-600">
                                <h3 class="text-2xl text-creme-100 mb-3">Winkel zwischen zwei Ebenen</h3>
                                <p class="text-creme-200 mb-3">Der Winkel zwischen zwei Ebenen ist der Winkel zwischen ihren Normalenvektoren. Der Betrag sorgt dafür, dass immer der spitze Winkel herauskommt.</p>
                                <div class="bg-[#fdf6e8] p-3 rounded-xl text-center math-box">$$\cos\alpha=\frac{|\vec n_1\cdot\vec n_2|}{|\vec n_1|\cdot|\vec n_2|}$$</div>
                                <p class="text-creme-200 mt-3">Im Beispiel: $\cos\alpha=\dfrac{|1-1+2|}{\sqrt3\cdot\sqrt6}=\dfrac{2}{\sqrt{18}}\approx0{,}471$, also $\alpha\approx61{,}9^\circ$.</p>
                            </div>
                        </div>
                    </div>
                </div>`;
            const exercises = [
                { q: String.raw`Untersuche die Lage von $E_1:2x_1-x_2+3x_3=5$ und $E_2:-4x_1+2x_2-6x_3=1$.`,
                  a: String.raw`$\vec n_2=-2\cdot\vec n_1$, die Normalenvektoren sind kollinear. Multipliziert man $E_1$ mit $-2$, erhält man $-4x_1+2x_2-6x_3=-10$. Die rechte Seite ist aber $1$. <strong class='text-gold-300'>Echt parallel.</strong>` },
                { q: String.raw`Bestimme die Schnittgerade von $E:x_1+2x_2-x_3=1$ und $F:2x_1+x_2+x_3=5$.`,
                  a: String.raw`Richtung: $\vec n_E\times\vec n_F=\begin{pmatrix}1\\2\\-1\end{pmatrix}\times\begin{pmatrix}2\\1\\1\end{pmatrix}=\begin{pmatrix}3\\-3\\-3\end{pmatrix}$, also $\vec u=\begin{pmatrix}1\\-1\\-1\end{pmatrix}$.<br>Gemeinsamer Punkt mit $x_3=0$: $x_1+2x_2=1$ und $2x_1+x_2=5$ ergibt $x_1=3$, $x_2=-1$.<br><strong class='text-gold-300'>$s:\vec x=\begin{pmatrix}3\\-1\\0\end{pmatrix}+t\begin{pmatrix}1\\-1\\-1\end{pmatrix}$</strong>` },
                { q: String.raw`Ein Pultdach liegt in der Ebene $F:3x_1+4x_3=12$. Berechne die Dachneigung, also den Winkel zwischen $F$ und dem Boden $x_3=0$.`,
                  a: String.raw`$\cos\alpha=\dfrac{|\vec n_F\cdot\vec e_3|}{|\vec n_F|}=\dfrac{4}{5} \Rightarrow$ <strong class='text-gold-300'>$\alpha\approx36{,}9^\circ$</strong>` }
            ];
            return html + renderExercises(exercises);
        }

        function getTopicAbiHTML() {
            return String.raw`
                <div class="max-w-5xl mx-auto">
                    <div class="topic-head"><h2>Abitur-Training</h2></div>
                    <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl border border-mocha-600 mb-8">
                        <h3 class="text-2xl text-creme-100 mb-2">So arbeitest du hier</h3>
                        <p class="text-creme-200">Beide Aufgaben verbinden mehrere Kapitel, wie im Abitur. Rechne jeden Teil erst auf Papier, dann prüfe unten. Die Zeichnungen kannst du drehen. Der Lösungsweg steht unter jeder Teilaufgabe.</p>
                    </div>
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl border border-mocha-600">
                            <h3 class="text-2xl text-creme-100 mb-3">Aufgabe 1: Das Pyramidenzelt</h3>
                            <p class="text-creme-200 mb-3">Ein Zelt hat die Form einer Pyramide mit quadratischer Grundfläche. Die Ecken des Bodens sind $A(6|0|0)$, $B(6|6|0)$, $C(0|6|0)$ und $D(0|0|0)$, die Spitze ist $S(3|3|4)$. Eine Einheit entspricht 1 m.</p>
                            <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-[4/3]">
                                <canvas id="abiZeltCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                        </div>
                        <div class="bg-mocha-800 p-6 md:p-8 rounded-2xl border border-mocha-600">
                            <h3 class="text-2xl text-creme-100 mb-3">Aufgabe 2: Zwei Flugbahnen</h3>
                            <p class="text-creme-200 mb-3">Zwei Flugzeuge fliegen geradlinig: $f_1:\vec x=\begin{pmatrix}0\\0\\3\end{pmatrix}+r\begin{pmatrix}4\\3\\0\end{pmatrix}$ und $f_2:\vec x=\begin{pmatrix}10\\0\\2\end{pmatrix}+s\begin{pmatrix}-3\\4\\1\end{pmatrix}$. Eine Einheit entspricht 1 km, $r$ und $s$ sind Minuten seit dem Start.</p>
                            <div class="relative bg-mocha-900 rounded-xl overflow-hidden border border-mocha-600 w-full aspect-[4/3]">
                                <canvas id="abiFlugCanvas" class="absolute top-0 left-0 w-full h-full"></canvas>
                            </div>
                        </div>
                    </div>
                </div>`;
        }

        // Zeichnungen der neuen Kapitel
        Object.assign(SZENEN, {
            abiZeltCanvas: {
                bereich: [[0, 6], [0, 6], [0, 4]], zahlSchritt: 2,
                bau: () => {
                    const A = [6, 0, 0], B = [6, 6, 0], C = [0, 6, 0], D = [0, 0, 0], S = [3, 3, 4], M = [3, 3, 0], F = [4.92, 3, 1.44];
                    const k = (p, q, f) => ({ typ: 'strecke', von: p, nach: q, farbe: f || RF.sand, breite: 2.4 });
                    return [
                        { typ: 'flaeche', ecken: [A, B, C, D], farbe: RF.gruen, alpha: 0.12 },
                        { typ: 'flaeche', ecken: [A, B, S], farbe: RF.rot, alpha: 0.2 },
                        { typ: 'flaeche', ecken: [B, C, S], farbe: RF.rot, alpha: 0.1 },
                        k(A, B), k(B, C), k(C, D), k(D, A), k(A, S, RF.rot), k(B, S, RF.rot), k(C, S), k(D, S),
                        { typ: 'strecke', von: M, nach: F, farbe: RF.blau, strich: true, breite: 1.8 },
                        { typ: 'punkt', p: M, farbe: RF.blau, voll: true, r: 4, name: 'M', versatz: [-12, 10] },
                        { typ: 'punkt', p: A, farbe: RF.tinte, name: 'A', versatz: [-12, 10] }, { typ: 'punkt', p: B, farbe: RF.tinte, name: 'B', versatz: [12, 10] },
                        { typ: 'punkt', p: C, farbe: RF.tinte, name: 'C', versatz: [12, -8] }, { typ: 'punkt', p: D, farbe: RF.tinte, name: 'D', versatz: [-12, -8] },
                        { typ: 'punkt', p: S, farbe: RF.rot, name: 'S', versatz: [0, -16] }
                    ];
                }
            },
            abiFlugCanvas: {
                bereich: [[0, 10], [0, 8], [0, 4]], zahlSchritt: 2, ansicht: { az: -58, el: 24 },
                bau: () => [
                    { typ: 'gerade', p: [0, 0, 3], u: [4, 3, 0], farbe: RF.sand, breite: 2.4, name: 'f_1', weite: 0 },
                    { typ: 'gerade', p: [10, 0, 2], u: [-3, 4, 1], farbe: RF.blau, breite: 2.4, name: 'f_2', weite: 0 },
                    { typ: 'punkt', p: [0, 0, 3], farbe: RF.sand, name: 'Start f_1', versatz: [-10, -14] },
                    { typ: 'punkt', p: [10, 0, 2], farbe: RF.blau, name: 'Start f_2', versatz: [10, 16] },
                    { typ: 'strecke', von: [10, 0, 2], nach: [10, 0, 0], farbe: RF.grau, strich: true, breite: 1.4 },
                    { typ: 'strecke', von: [6.4, 4.8, 3], nach: [6.4, 4.8, 0], farbe: RF.grau, strich: true, breite: 1.4 },
                    { typ: 'strecke', von: [10, 7.5, 3], nach: [10, 7.5, 0], farbe: RF.grau, strich: true, breite: 1.4 },
                    { typ: 'strecke', von: [6.4, 4.8, 3], nach: [6.4231, 4.7692, 3.1923], farbe: RF.rot, breite: 3 },
                    { typ: 'text', p: [6.4, 4.8, 3.6], text: 'engste Stelle', farbe: RF.rot, gr: 14 }
                ]
            }
        });

        function initPractice2() {
            const btn = document.getElementById('calcDistBtn'); if (!btn) return;
            btn.onclick = () => {
                const w = id => parseFloat(document.getElementById(id).value.replace(',', '.')) || 0;
                const a1 = w('a1'), a2 = w('a2'), a3 = w('a3'), b1 = w('b1'), b2 = w('b2'), b3 = w('b3');
                const d1 = b1 - a1, d2 = b2 - a2, d3 = b3 - a3, q = d1 * d1 + d2 * d2 + d3 * d3, dist = Math.sqrt(q);
                document.getElementById('distResult').innerHTML = `<div class="text-base text-creme-200 mb-2">d = &radic;((${b1}) − (${a1}))² + ((${b2}) − (${a2}))² + ((${b3}) − (${a3}))²</div>
                    <div class="text-base text-creme-200 mb-2">d = &radic;(${d1})² + (${d2})² + (${d3})² = &radic;${q}</div>
                    <div class="text-2xl font-bold text-gold-400 border-t border-mocha-600 pt-2">d &approx; ${dist.toFixed(2).replace('.', ',')}</div>`;
            };
        }
