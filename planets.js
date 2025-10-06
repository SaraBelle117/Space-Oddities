// JavaScript code for the project corresponding to planets.html by Sara Theriault

document.addEventListener('DOMContentLoaded', () => {
    initPlanetsPage();
});



async function initPlanetsPage() {
        const cards = document.querySelectorAll('.card[data-planet]');
        const factButtons = document.querySelectorAll('[data-action="toggle-fact"]');

        //fetch facts from JSON file
        let data = null;
        try {
            const res = await fetch('assets/planets.json', { cache: 'no-store'});
            if(!res.ok) throw new Error(`HTTP ${res.status}`);

            data = await res.json();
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
            const planet = data?.[key];

            if(!planet || typeof planet !== 'object') return; 

            //fill short fields via data-field
            card.querySelectorAll('[data-field]').forEach((el) => {
                const field = el.getAttribute('data-field');
                const val = planet[field];
                el.textContent = (val ?? '').toString().trim() || '-';
            });

            //fill the about-me section
            const about = planet['about-me'];
            const p = card.querySelector('[data-fact]');
            if(p) {
                p.textContent = ((about ?? '').toString().trim()) || 'No details available.';
            }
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