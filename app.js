/* ========================================
   Nexa Frontend Roadmap - Modern JavaScript
   ======================================== */

// --- DOM References ---
const tasks = document.querySelectorAll('.task');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const progressPercent = document.getElementById('progressPercent');
const celebrationModal = document.getElementById('celebrationModal');
const confettiContainer = document.getElementById('confettiContainer');
const particlesContainer = document.getElementById('particles');

const sectionCounts = {
  html: document.getElementById('count-html'),
  css: document.getElementById('count-css'),
  js: document.getElementById('count-js'),
};

// --- Particles Background ---
function createParticles() {
  for (let i = 0; i < 30; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.width = particle.style.height = (2 + Math.random() * 6) + 'px';
    particle.style.animationDuration = (15 + Math.random() * 25) + 's';
    particle.style.animationDelay = (Math.random() * 20) + 's';
    const colors = ['var(--accent-1)', 'var(--accent-2)', 'var(--accent-3)'];
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particlesContainer.appendChild(particle);
  }
}
createParticles();

// --- Progress & Persistence ---

function saveProgress() {
  const data = [];
  tasks.forEach(task => data.push(task.checked));
  localStorage.setItem('nexa-roadmap', JSON.stringify(data));
  updateProgress();
}

function loadProgress() {
  const data = JSON.parse(localStorage.getItem('nexa-roadmap'));
  if (!data) return;

  tasks.forEach((task, index) => {
    task.checked = data[index] === true;
    if (task.checked) {
      task.closest('.node').classList.add('completed');
    }
  });

  updateProgress();
}

function updateProgress() {
  let completed = 0;
  const total = tasks.length;

  tasks.forEach(task => {
    if (task.checked) completed++;
  });

  const percent = Math.round((completed / total) * 100);

  // Update progress bar
  progressFill.style.width = percent + '%';

  // Update text
  progressText.textContent = `${completed} of ${total} completed`;
  progressPercent.textContent = percent + '%';

  // Update section counts
  updateSectionCounts();

  // Check for 100% celebration
  if (percent === 100 && completed > 0) {
    showCelebration();
  }
}

// --- Section Counting ---

function updateSectionCounts() {
  const sections = ['html', 'css', 'js'];

  sections.forEach(section => {
    const nodes = document.querySelectorAll(`.node[data-section="${section}"]`);
    let completed = 0;
    const total = nodes.length;

    nodes.forEach(node => {
      if (node.classList.contains('completed')) completed++;
    });

    if (sectionCounts[section]) {
      sectionCounts[section].textContent = `${completed}/${total}`;

      // Highlight if section complete
      const parent = sectionCounts[section].closest('.section-title');
      if (completed === total && total > 0) {
        parent.style.borderColor = 'rgba(0, 212, 170, 0.3)';
      } else {
        parent.style.borderColor = '';
      }
    }
  });
}

// --- Task Event Listeners ---

tasks.forEach(task => {
  task.addEventListener('change', () => {
    const node = task.closest('.node');
    node.classList.toggle('completed');
    saveProgress();
  });
});

// --- Reset ---

function resetProgress() {
  localStorage.removeItem('nexa-roadmap');
  location.reload();
}

// --- Theme Toggle ---

function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('theme', isDark);

  // Update button label
  const btnLabel = document.querySelector('#themeToggle .btn-label');
  if (btnLabel) {
    btnLabel.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  }
}

// Load saved theme
if (localStorage.getItem('theme') === 'true') {
  document.body.classList.add('dark');
  const btnLabel = document.querySelector('#themeToggle .btn-label');
  if (btnLabel) btnLabel.textContent = 'Light Mode';
}

// --- Confetti ---

function createConfetti() {
  const colors = ['#6c63ff', '#00d4aa', '#ff6b9d', '#ffa94d', '#ffd500', '#ff6b6b'];
  const shapes = ['square', 'circle'];

  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';

    const color = colors[Math.floor(Math.random() * colors.length)];
    const shape = shapes[Math.floor(Math.random() * shapes.length)];
    const size = 6 + Math.random() * 10;
    const left = Math.random() * 100;
    const duration = 2 + Math.random() * 3;
    const delay = Math.random() * 1.5;

    confetti.style.cssText = `
      left: ${left}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: ${shape === 'circle' ? '50%' : '2px'};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    confettiContainer.appendChild(confetti);
  }

  // Clean up after animation
  setTimeout(() => {
    confettiContainer.innerHTML = '';
  }, 5000);
}

// --- Celebration Modal ---

function showCelebration() {
  createConfetti();
  celebrationModal.classList.add('active');
}

function closeCelebration() {
  celebrationModal.classList.remove('active');
  confettiContainer.innerHTML = '';
}

// Close modal on overlay click
celebrationModal.addEventListener('click', (e) => {
  if (e.target === celebrationModal) {
    closeCelebration();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && celebrationModal.classList.contains('active')) {
    closeCelebration();
  }
});

// --- Init ---

loadProgress();