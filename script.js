// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLinks = mobileMenu.querySelectorAll('a');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('translate-x-full');
});

mobileMenuLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('translate-x-full');
  });
});

// Back to Top Button
const backToTopBtn = document.getElementById('back-to-top');

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Form Submission
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for your message! I will get back to you soon.');
  contactForm.reset();
});

// Floating Code Background
const codeBg = document.getElementById('code-bg');
const codeLines = [
  'const astha = new Developer();',
  'function buildAIProjects() { }',
  'astha.skills = ["ML", "FullStack", "Leadership"];',
  'class Portfolio { constructor() { } }',
  'astha.projects.push("TypeYatra", "DepressionPredictor", "ResumifyAI");',
  'const leadership = new RotaractPresident();',
  'astha.learn("DataEngineering");',
  'async function innovate() { return await create(); }',
  'while(true) { astha.code(); }',
  'export default astha;',
  '// AI + FullStack + Leadership',
  'if(passion && dedication) { success = true; }',
  'const techStack = ["Python", "React", "ML", "NLP"];',
  'for(let skill in astha.skills) { master(skill); }',
  'const mission = "Build impactful solutions";',
  'while(learning) { grow(); }',
  'const approach = "ProblemFirst";',
  'ashta.leadership = "Rotaract President 2025";',
  'function solveRealWorldProblems() { }',
  'const innovation = constant;',
];

// Create floating code elements
for(let i = 0; i < 25; i++) {
  const div = document.createElement('div');
  div.classList.add('code-floating');
  div.style.left = Math.random() * 100 + 'vw';
  div.style.top = Math.random() * 100 + 'vh';
  div.style.fontSize = (12 + Math.random() * 10) + 'px';
  div.style.opacity = 0.05 + Math.random() * 0.05; // Very low opacity
  div.style.animationDuration = (15 + Math.random() * 25) + 's';
  div.style.animationDelay = Math.random() * 5 + 's';
  div.textContent = codeLines[Math.floor(Math.random() * codeLines.length)];
  codeBg.appendChild(div);
}

// Add scroll event listener for navbar background
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.classList.add('bg-black/95');
    nav.classList.remove('bg-black/90');
  } else {
    nav.classList.remove('bg-black/95');
    nav.classList.add('bg-black/90');
  }
});

// Animate elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-slide-up');
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});