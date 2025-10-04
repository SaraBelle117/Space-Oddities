// JavaScript code for the project corresponding to planets.html by Sara Theriault

document.addEventListener('DOMContentLoaded', () => {
    initPlanetsPage();
});



async function initPlanetsPage() {
        const cards = document.querySelectorAll('.card[data-planet]');
        const factButtons = document.querySelectorAll('[data-action = "toggle-fact"]');

        //fetch facts from JSON file
        let facts = null;
        try {
            const res = await fetch('assets/planets.json', { cache: 'no-store'});
            if(!res.ok) throw new Error(`HTTP ${res.status}`);

            facts = await res.json();
        } catch(err){
            console.error('[planets] Failed to load facts:', err);
            document.querySelectorAll('[data-fact]').forEach((p) => {
                p.textContent = 'Could not load facts.';
                p.hidden = false;
            });

            return;
        }

        //populate each card's fact text from JSON
        cards.forEach((card) => {
            const key = card.dataset.planet;
            const p = card.querySelector('[data-fact]');

            if(!p) return;
        
            const fact = facts?.[key];
            p.textContent = (typeof fact === 'string' && fact.trim()) ? fact : 'No fact available yet.';
        });

        //set up the interesting fact button
        factButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.card');
                const fact = card?.querySelector('[data-fact]');

                if(!fact) return;

                const isHidden = fact.hasAttribute('hidden');
                if(isHidden){
                    fact.hidden = false;
                    btn.setAttribute('aria-expanded', 'true');
                    btn.textContent = 'Hide ▴';
                } 
                else{
                    fact.hidden = true;
                    btn.setAttribute('aria-expanded', 'false');
                    btn.textContent = 'Learn more ▾';
                }
            });
        });

}