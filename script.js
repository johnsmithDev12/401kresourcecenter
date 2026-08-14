// ── MOBILE NAV ──────────────────────────────────────────────
function toggleMenu() {
  const links = document.querySelector('.nav-links');
  links.classList.toggle('open');
}

// ── QUICK CALCULATOR ─────────────────────────────────────────
function calculate() {
  const age    = parseInt(document.getElementById('age')?.value) || 35;
  const salary = parseFloat(document.getElementById('salary')?.value) || 75000;
  const contrib = parseFloat(document.getElementById('contrib')?.value) || 10;
  const match  = parseFloat(document.getElementById('match')?.value) || 3;

  const retireAge    = 65;
  const years        = Math.max(retireAge - age, 1);
  const annualReturn = 0.07;
  const contribAmt   = salary * (contrib / 100);
  const matchAmt     = salary * (Math.min(match, contrib) / 100);
  const totalAnnual  = contribAmt + matchAmt;

  // Future value of annual contributions
  let balance = 0;
  for (let i = 0; i < years; i++) {
    balance = (balance + totalAnnual) * (1 + annualReturn);
  }

  const formatted = new Intl.NumberFormat('en-US', {
    style: 'currency', currency: 'USD', maximumFractionDigits: 0
  }).format(balance);

  const resultDiv = document.getElementById('result');
  const resultNum = document.getElementById('resultNum');
  if (resultDiv && resultNum) {
    resultNum.textContent = formatted;
    resultDiv.style.display = 'block';
  }
}

// ── FAQ TOGGLE ───────────────────────────────────────────────
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const span   = btn.querySelector('span');
  const isOpen = answer.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
  document.querySelectorAll('.faq-q span').forEach(s => s.textContent = '+');

  if (!isOpen) {
    answer.classList.add('open');
    span.textContent = '−';
  }
}

// ── SMOOTH SCROLL ────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
