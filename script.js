// Menu Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.menu-card');

filterButtons.forEach(button => {
	button.addEventListener('click', () => {
		const filter = button.dataset.filter;

		// Update active button
		filterButtons.forEach(btn => btn.classList.remove('active'));
		button.classList.add('active');

		// Filter menu cards
		menuCards.forEach(card => {
			if (filter === 'all' || card.dataset.category === filter){
				card.style.display = 'block';
			}else{
				card.style.display = 'none';
			}
		})
	})
})

/*// Detail Asset
// Ambil elemen
const modal = document.getElementById("modalAset");
const btn = document.getElementById("btnDetail");
const span = document.getElementById("close")[0];

// Saat tombol ditekan --> tampilkan modal
btn.onclick = function(){
	modal.style.display = "block";
}

// Saat klik X --> tutup modal
span.onclick = function(){
	modal.style.display = "none";
}

// Saat klik luar modal --> tutup modal
window.onclick = function(event){
	if (event.target == modal){
		modal.style.display = "none";
	}
}*/


//Buka modal sesuai tombol
document.querySelectorAll(".detail-btn").forEach(btn => {
	btn.addEventListener("click", () => {
		let modalId = btn.getAttribute("data-modal");
		document.getElementById(modalId.style.display) = "block";
	});
});

//Tutup modal saat klik X
document.querySelectorAll(".close").forEach(closeBtn => {
	closeBtn.addEventListener("click", () => {
		closeBtn.parentElement.parentElement.style.display = "none";
	});
});

//Tutup modal saat klik keluar
window.addEventListener("click", (e) => {
	document.querySelectorAll(".modal").forEach(modal => {
		if (e.target == modal){
			modal.style.display = "none";
		}
	});
});

// Smooth scroll behavior
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e){
		e.preventDefault();
		document.querySelector(this.getAttribute('href')).scrollIntoView({
			behavior: 'smooth'
		})
	})
})

// Scroll animations
const scrollElements = document.querySelectorAll('.menu-card, .features-card, .testimonials-card');
const observer = new IntersectionObserver((entries) => {
	entries.forEach(entry => {
		if (entry.isIntersecting){
			entry.target.style.opacity = 1;
			entry.target.style.transform = 'translateY(0)';
		}
	})
}, { threshold: 0.1 })

scrollElements.forEach(el => {
	el.style.opacity = 0;
	el.style.transform = 'translateY(50px)';
	el.style.transition = 'all 0.6s ease-out';
	observer.observe(el);
})