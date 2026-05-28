const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');

// Mobile navigation toggle
if (navToggle && nav) {
	navToggle.addEventListener('click', () => {
		const expanded = navToggle.getAttribute('aria-expanded') === 'true';
		navToggle.setAttribute('aria-expanded', String(!expanded));
		nav.classList.toggle('show');
	});
}

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
	anchor.addEventListener('click', function (e) {
		const targetId = this.getAttribute('href');
		if (targetId && targetId.length > 1) {
			e.preventDefault();
			document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
			nav?.classList.remove('show');
			navToggle?.setAttribute('aria-expanded', 'false');
		}
	});
});

// Theme toggle with persistence
const preferredTheme = localStorage.getItem('theme');
if (preferredTheme === 'light') {
	document.documentElement.classList.add('light');
}

themeToggle?.addEventListener('click', () => {
	document.documentElement.classList.toggle('light');
	const isLight = document.documentElement.classList.contains('light');
	localStorage.setItem('theme', isLight ? 'light' : 'dark');
	themeToggle.textContent = isLight ? '☀️' : '🌙';
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Scroll reveal animations with IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced && 'IntersectionObserver' in window) {
	const observer = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				observer.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12 });

	revealElements.forEach((el) => observer.observe(el));
} else {
	revealElements.forEach((el) => el.classList.add('is-visible'));
}

// Typing effect for role
const typed = document.getElementById('typed');
const roles = [' • React Developer', ' • Backend Developer', ' • Full‑Stack Engineer'];
let roleIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
	if (!typed) return;
	const current = roles[roleIndex];
	if (!deleting) {
		typed.textContent = current.slice(0, ++charIndex);
		if (charIndex === current.length) { deleting = true; setTimeout(typeLoop, 1200); return; }
		setTimeout(typeLoop, 60);
	} else {
		typed.textContent = current.slice(0, --charIndex);
		if (charIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; }
		setTimeout(typeLoop, 40);
	}
}
if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
	requestAnimationFrame(typeLoop);
}

// Active nav highlight and back-to-top
const sections = document.querySelectorAll('main .section');
const navLinks = document.querySelectorAll('.nav a');
const setActive = () => {
	let currentId = '';
	sections.forEach(sec => {
		const rect = sec.getBoundingClientRect();
		if (rect.top <= 120 && rect.bottom >= 120) currentId = '#' + sec.id;
	});
	navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === currentId));
	if (window.scrollY > 300) backToTop?.classList.add('show'); else backToTop?.classList.remove('show');
};
window.addEventListener('scroll', setActive, { passive: true });
window.addEventListener('resize', setActive);
setActive();
backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Copy to clipboard buttons
document.querySelectorAll('button.copy').forEach(btn => {
	btn.addEventListener('click', async () => {
		const text = btn.getAttribute('data-copy');
		try { await navigator.clipboard.writeText(text); btn.classList.add('success'); setTimeout(() => btn.classList.remove('success'), 1200); }
		catch {}
	});
});

// Project filters
const filterButtons = document.querySelectorAll('.filters .chip');
const projectCards = document.querySelectorAll('#projects .card');
filterButtons.forEach(b => b.addEventListener('click', () => {
	filterButtons.forEach(x => x.classList.remove('active'));
	b.classList.add('active');
	const filter = b.getAttribute('data-filter');
	projectCards.forEach(card => {
		const tags = card.getAttribute('data-tags') || '';
		const show = filter === 'all' || tags.includes(filter);
		card.style.display = show ? '' : 'none';
	});
}));


