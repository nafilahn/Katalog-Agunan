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

// Detail Assets
const assets = [
	{
		title: "Debitur TOHA",
		desc: "SHM No. 1429, An. TOHA & ALDI, Luas 1699 M², Terletak di Jalan Lon Kebun Ketapang Kab. Sampang Prov. Jawa Timur", 
		price: "Rp1.916.400.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur ACH FAUZI",
		desc: "SHM No. 3757, An. ACH FAUZI, Luas 84 M², Terletak di Perum. Permata Selong D-25 RT/RW 005/009 Kab. Sampang Prov. Jawa Timur", 
		price: "Rp168.960.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur NUR HALIFA",
		desc: "SHM No. 196 An. SURIYATI, Luas 2450 M², Terletak di Dusun Baru Desa Talango Kec. Talango Kab. Sampang Prov. Jawa Timur", 
		price: "Rp601.392.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur YUMNA",
		desc: "SHM No.00039 An. YUMNA, Luas 1545 M², Terletak di Dusun Kendung Barat Desa Pangereman Kec.Ketapang Kab. Sampang Prov. Jawa Timur", 
		price: "Rp618.000.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur FAUZEH",
		desc: "SHM No. 00674 An. SYAIFUDDIN, Luas 523 M², Terletak di Dusun Taman Sareh Kec.Camplong Kab. Sampang Prov. Jawa Timur", 
		price: "Rp335.360.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur MUSRIPAH",
		desc: "SHM No. 00181 An. MUSRIPAH, Luas 963 M², Terletak di Desa Duwak Buter Kec.Kwanyar Kab. Bangkalan Prov. Jawa Timur", 
		price: "Rp385.200.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur RISKIYANA",
		desc: "SHM No. 01039 An. Haji Muhasan, Luas 484 M², Terletak di Desa Polagan Kec. Sampang Kab. Sampang Prov. Jawa Timur", 
		price: "Rp305.320.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur AHMADUR RIDO",
		desc: "SHM No. 00924 An. Ahmadur Rido, Luas 1009 M², Terletak di Desa Pangongsean Kec. Torjun Kab. Sampang Prov. Jawa Timur", 
		price: "Rp403.600.000,-",
		img: "",
		schedule: "tgl & jam"
	},
	{
		title: "Debitur KHOLIQ MAWARDI",
		desc: "SHM No. 04223 An. Demi Fatima, Luas 116 M², Terletak di Perumahan Manggis Square Blok D No.6 Kab. Sampang Prov. Jawa Timur", 
		price: "Rp407.040.000,-",
		img: "",
		schedule: "tgl & jam"
	}
];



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