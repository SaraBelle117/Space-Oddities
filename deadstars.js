// JavaScript code for the project corresponding to deadstars.html by Sara Theriault

(()=> {

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.js-toggle');
        if(!btn) return;
        
        const panel = btn.closest('.card-body').querySelector('.js-panel');
        if(!panel) return;

        const open = !panel.hidden;
        panel.hidden = open;
        btn.setAttribute('aria-expanded', String(!open));
        btn.textContent = open ? 'Show description' : 'Hide description';

    });
})();