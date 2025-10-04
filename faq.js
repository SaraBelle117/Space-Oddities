// JavaScript code for the project corresponding to faq.html. By Sara Theriault

document.addEventListener('DOMContentLoaded', async () => {
    const el = document.getElementById('faq');
    try{
        const res = await fetch('assets/faq.json', {cache: 'no-store'});
        if(!res.ok) throw new Error(res.status);

        const items = await res.json();

        el.innerHTML = items.map((it, i) => `
        <div class="accordion-item">
            <h2 class="accordion-header" id="h${i}">
                <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#c${i}" aria-expanded="false" aria-controls="c${i}">
                ${it.q}
                </button>
            </h2>
            <div id="c${i}" class="accordion-collapse collapse" aria-labelledby="h${i}" data-bs-parent="#faq">
                <div class="accordion-body">${it.a}</div>
            </div>
        </div>`).join('');
    }catch(err){
        el.innerHTML = `<div class="alert alert-warning">Couldn't load FAQs.</div>`;
    }
});