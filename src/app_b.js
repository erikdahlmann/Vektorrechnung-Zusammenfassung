        // --- App Start ---
        document.addEventListener('DOMContentLoaded', () => {
            const gewuenscht = topicFromHash();
            if (gewuenscht) activeTopicId = gewuenscht;
            besucht.add(activeTopicId);
            renderNav();
            renderContent();
            document.getElementById('main-content').addEventListener('scroll', lesefortschritt, { passive: true });
            const toggle = document.getElementById('navToggle');
            if (toggle) toggle.onclick = () => setNavOpen(document.getElementById('nav-container').classList.contains('hidden'));
            // Zurück und Vorwärts im Browser sowie von außen gesetzte Adressen
            window.addEventListener('hashchange', () => {
                const id = topicFromHash();
                if (id && id !== activeTopicId) showTopic(id, false);
            });
        });