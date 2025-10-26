// ========== MOBILE MENU TOGGLE ==========
const toggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');
toggle.addEventListener('click', () => navLinks.classList.toggle('active'));

// ========== FETCH AND DISPLAY DATA ==========
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    // HERO SECTION
    const hero = document.querySelector('.hero-content');
    hero.innerHTML = `
      <img src="${data.hero.image}" alt="${data.hero.name}" class="hero-img pop-in">
      <div class="hero-text">
        <h1>Hello, I'm <span>${data.hero.name}</span> 🌷</h1>
        <p>${data.hero.tagline}</p>
        <a href="#contact" class="btn pulse">Let’s Create Together</a>
      </div>
    `;

    // ABOUT
    document.querySelector('#about').innerHTML = `
      <h2>${data.about.title}</h2>
      <p>${data.about.text}</p>
    `;

    // GALLERY
    const galleryGrid = document.querySelector('.gallery-grid');
    galleryGrid.innerHTML = data.gallery.map(item => `
      <div class="card zoom">
        <img src="${item.image}">
        <h3>${item.title}</h3>
      </div>
    `).join('');

    // SKILLS
    const skillList = document.querySelector('.skill-list');
    skillList.innerHTML = data.skills.map(skill => `
      <div class="skill-item">
        <span>${skill.name}</span>
        <div class="bar"><div class="fill" style="width:${skill.level}%;"></div></div>
      </div>
    `).join('');

    // JOURNAL
    const journalEntries = document.querySelector('.journal-entries');
    journalEntries.innerHTML = data.journal.map(entry => `
      <article class="entry float-up">
        <h3>${entry.title}</h3>
        <p>${entry.text}</p>
      </article>
    `).join('');

    // CONTACT
    const contactLinks = document.querySelector('.contact-links');
    contactLinks.innerHTML = `
      <a href="mailto:${data.contact.email}">📧 Email</a>
      <a href="${data.contact.github}" target="_blank">💻 GitHub</a>
      <a href="${data.contact.instagram}" target="_blank">📸 Instagram</a>
    `;
  })
  .catch(err => console.error('Error loading data:', err));

// ========== BUBBLE BACKGROUND ==========
const canvas = document.getElementById('bgCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const bubbles = [];
for (let i = 0; i < 40; i++) {
  bubbles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2,
    speed: Math.random() * 0.5 + 0.2,
    color: `rgba(233,30,99,${Math.random()*0.3 + 0.2})`
  });
}

function animateBubbles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let b of bubbles) {
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fillStyle = b.color;
    ctx.fill();
    b.y -= b.speed;
    if (b.y < -10) b.y = canvas.height + 10;
  }
  requestAnimationFrame(animateBubbles);
}
animateBubbles();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
