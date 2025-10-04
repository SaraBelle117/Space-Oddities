// Authors page JS - Author: Griffin Volquartsen
(async function () {
	const dataUrl = 'data.json';
	try {
		const response = await fetch(dataUrl);
		const data = await response.json();
		const authors = data.authors || [];

		const container = document.getElementById('authors-list');
		if (!container) return;

		container.classList.add('two-authors');

		authors.forEach((author, index) => {
			const col = document.createElement('div');
		
			const sideClass = index === 0 ? 'author-left' : 'author-right';
			col.className = `col-12 col-sm-6 col-md-4 ${sideClass}`;

			const card = document.createElement('div');
			card.className = 'card h-100 bg-dark text-light';

			const imgWrapper = document.createElement('div');
			imgWrapper.className = 'd-flex justify-content-center mt-3';

			const img = document.createElement('img');
			img.alt = `${author.name} avatar`;
			img.src = author.img || 'assets/images/question.png';
			img.style.width = '300px';
			img.style.height = '300px';
			img.style.objectFit = 'cover';
			img.style.objectPosition = 'top center';
			img.className = 'rounded-circle';

			imgWrapper.appendChild(img);
			card.appendChild(imgWrapper);

			const body = document.createElement('div');
			body.className = 'card-body';

			const title = document.createElement('h5');
			title.className = 'card-title';
			title.textContent = author.name;

			const course = document.createElement('p');
			course.className = 'card-subtitle mb-2 text-muted';
			course.textContent = 'Construction of User Interfaces, Fall 2025';

			const email = document.createElement('p');
			email.className = 'card-text mb-1';
			email.innerHTML = `<strong>Email:</strong> <a href="mailto:${author.email}" class="link-light">${author.email}</a>`;

			const bio = document.createElement('p');
			bio.className = 'card-text';
			bio.textContent = author.bio;

			body.appendChild(title);
			body.appendChild(course);
			body.appendChild(email);
			body.appendChild(bio);

			card.appendChild(body);
			col.appendChild(card);
			container.appendChild(col);
		});
	} catch (err) {
		console.error('authors.js error:', err);
	}
})();
