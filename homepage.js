//Home Page js - Author: Griffin Volquartsen

(async function () {
	const dataUrl = 'data.json';

	function setCardContent(cardEl, item) {
		if (!cardEl || !item) return;
		const img = cardEl.querySelector('img.card-img-top');
		const title = cardEl.querySelector('.card-title');
		const text = cardEl.querySelector('.card-text');
		const link = cardEl.querySelector('a.btn');

		if (img && item.image) {
			img.src = item.image;
			img.alt = item.alt || item.title || img.alt || '';
		}
		if (title && item.title) title.textContent = item.title;
		if (text && item.text) text.textContent = item.text;
		if (link) {
			if (item.link) link.href = item.link;
			if (item.button) link.textContent = item.button;
		}
	}

	try {
		const response = await fetch(dataUrl);
		const data = await response.json();
		const homepage = data.homepage || {};
		const cards = document.querySelectorAll('.preview-card[data-key]');
		cards.forEach(card => {
			const key = card.getAttribute('data-key');
			if (homepage[key]) setCardContent(card, homepage[key]);
		});
	} catch (err) {
		console.error('homepage.js error:', err);
	}
})();
