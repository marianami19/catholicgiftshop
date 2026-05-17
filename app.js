/* ============================================
   FIAT LUX — Catholic Gifts · App Logic
   ============================================ */

// ---- CART STATE ----
let cart = [];

function addToCart(name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  renderCart();
  showToast(`"${name}" added to cart`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const badge     = document.getElementById('cartBadge');
  const totalEl   = document.getElementById('cartTotal');

  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  const totalAmt = cart.reduce((s, i) => s + i.price * i.qty, 0);

  badge.textContent = totalQty;
  badge.classList.toggle('visible', totalQty > 0);

  totalEl.textContent = `$${totalAmt.toFixed(2)}`;

  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.<br/><em>Let us help you find the perfect gift.</em></p>';
    return;
  }

  container.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <span class="cart-item-name">${item.name}${item.qty > 1 ? ` ×${item.qty}` : ''}</span>
      <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</span>
      <button class="cart-item-remove" onclick="removeFromCart(${i})" title="Remove">✕</button>
    </div>
  `).join('');
}

function toggleCart() {
  document.getElementById('cartDrawer').classList.toggle('open');
  document.getElementById('cartOverlay').classList.toggle('open');
  document.body.style.overflow =
    document.getElementById('cartDrawer').classList.contains('open') ? 'hidden' : '';
}

document.querySelector('.cart-btn').addEventListener('click', toggleCart);

// ---- TOAST ----
let toastTimer = null;
function showToast(msg) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = `✦ ${msg}`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

// ---- SACRAMENT TABS ----
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.tab;

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));

    btn.classList.add('active');
    const target = document.getElementById(`tab-${tabId}`);
    if (target) {
      target.classList.add('active');
      target.style.animation = 'none';
      requestAnimationFrame(() => {
        target.style.animation = 'fadeSlideIn .4s ease';
      });
    }
  });
});

// Fade-in animation
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeSlideIn {
    from { opacity: 0; transform: translateY(12px); }
    to   { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// ---- MOBILE MENU ----
const mobileToggle = document.getElementById('mobileMenuToggle');
const mainNav      = document.getElementById('mainNav');

mobileToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  document.body.style.overflow = open ? 'hidden' : '';
  mobileToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

// Close mobile menu when a link is clicked
mainNav.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mainNav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ---- STICKY HEADER SHADOW ----
window.addEventListener('scroll', () => {
  document.getElementById('site-header').classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ---- SCRIPTURE VERSES BY OCCASION ----
const verses = {
  baptism: [
    { label: 'John 3:5 — "Unless one is born of water and the Spirit…"', text: '"Unless one is born of water and the Spirit, he cannot enter the kingdom of God." — John 3:5' },
    { label: 'Galatians 3:27 — "As many as were baptized into Christ…"', text: '"As many of you as were baptized into Christ have put on Christ." — Galatians 3:27' },
    { label: 'Psalm 91:11 — "For he will command his angels…"', text: '"For he will command his angels concerning you to guard you in all your ways." — Psalm 91:11' },
    { label: 'Isaiah 43:1 — "I have called you by name, you are mine."', text: '"Fear not, for I have redeemed you; I have called you by name, you are mine." — Isaiah 43:1' },
  ],
  communion: [
    { label: 'John 6:35 — "I am the bread of life…"', text: '"I am the bread of life; whoever comes to me shall not hunger, and whoever believes in me shall never thirst." — John 6:35' },
    { label: 'John 6:51 — "The living bread that came down from heaven…"', text: '"I am the living bread that came down from heaven. If anyone eats of this bread, he will live forever." — John 6:51' },
    { label: 'Psalm 34:8 — "Taste and see that the Lord is good…"', text: '"Taste and see that the Lord is good! Blessed is the man who takes refuge in him!" — Psalm 34:8' },
  ],
  confirmation: [
    { label: 'Acts 1:8 — "You will receive power when the Holy Spirit has come…"', text: '"You will receive power when the Holy Spirit has come upon you, and you will be my witnesses." — Acts 1:8' },
    { label: 'Romans 8:14 — "All who are led by the Spirit of God are sons of God."', text: '"For all who are led by the Spirit of God are sons of God." — Romans 8:14' },
    { label: 'Galatians 5:22 — "The fruit of the Spirit is love, joy, peace…"', text: '"The fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness." — Galatians 5:22' },
    { label: 'Isaiah 11:2 — "The Spirit of the Lord shall rest upon him…"', text: '"The Spirit of the Lord shall rest upon him, the spirit of wisdom and understanding." — Isaiah 11:2' },
  ],
  wedding: [
    { label: 'Mark 10:9 — "What God has joined together…"', text: '"What therefore God has joined together, let not man put asunder." — Mark 10:9' },
    { label: '1 Corinthians 13:4 — "Love is patient, love is kind…"', text: '"Love is patient and kind; love does not envy or boast; it is not arrogant or rude." — 1 Corinthians 13:4' },
    { label: 'Ruth 1:16 — "Where you go, I will go…"', text: '"Where you go I will go, and where you lodge I will lodge. Your people shall be my people, and your God my God." — Ruth 1:16' },
    { label: 'Proverbs 18:22 — "He who finds a wife finds a good thing…"', text: '"He who finds a wife finds a good thing and obtains favour from the Lord." — Proverbs 18:22' },
  ],
  ordination: [
    { label: 'John 15:16 — "You did not choose me, but I chose you…"', text: '"You did not choose me, but I chose you and appointed you that you should go and bear fruit." — John 15:16' },
    { label: 'Jeremiah 1:5 — "Before I formed you in the womb I knew you…"', text: '"Before I formed you in the womb I knew you, and before you were born I consecrated you." — Jeremiah 1:5' },
    { label: '2 Timothy 4:2 — "Preach the word…"', text: '"Preach the word; be ready in season and out of season; reprove, rebuke, and exhort." — 2 Timothy 4:2' },
  ],
  christmas: [
    { label: 'John 1:14 — "The Word became flesh and dwelt among us."', text: '"And the Word became flesh and dwelt among us, and we have seen his glory." — John 1:14' },
    { label: 'Luke 2:11 — "Unto you is born this day a Saviour…"', text: '"For unto you is born this day in the city of David a Saviour, who is Christ the Lord." — Luke 2:11' },
    { label: 'Isaiah 9:6 — "For to us a child is born…"', text: '"For to us a child is born, to us a son is given; and the government shall be upon his shoulder." — Isaiah 9:6' },
    { label: 'Matthew 2:11 — "They fell down and worshiped him."', text: '"And going into the house they saw the child with Mary his mother, and they fell down and worshipped him." — Matthew 2:11' },
  ],
  easter: [
    { label: 'John 11:25 — "I am the resurrection and the life."', text: '"I am the resurrection and the life. Whoever believes in me, though he die, yet shall he live." — John 11:25' },
    { label: '1 Corinthians 15:55 — "O death, where is your sting?"', text: '"O death, where is your victory? O death, where is your sting?" — 1 Corinthians 15:55' },
    { label: 'Matthew 28:6 — "He is not here, for he has risen."', text: '"He is not here, for he has risen, as he said. Come, see the place where he lay." — Matthew 28:6' },
  ],
  birthday: [
    { label: 'Jeremiah 29:11 — "For I know the plans I have for you…"', text: '"For I know the plans I have for you, declares the Lord, plans for welfare and not for evil, to give you a future and a hope." — Jeremiah 29:11' },
    { label: 'Numbers 6:24 — "The Lord bless you and keep you…"', text: '"The Lord bless you and keep you; the Lord make his face to shine upon you and be gracious to you." — Numbers 6:24-25' },
    { label: 'Psalm 139:14 — "I am fearfully and wonderfully made."', text: '"I praise you, for I am fearfully and wonderfully made. Wonderful are your works." — Psalm 139:14' },
  ],
};

function updateVerseOptions() {
  const occ     = document.getElementById('occasion-select').value;
  const vSelect = document.getElementById('verse-select');
  vSelect.innerHTML = '';

  if (!occ || !verses[occ]) {
    vSelect.disabled = true;
    vSelect.innerHTML = '<option value="">— Choose occasion first —</option>';
    return;
  }

  vSelect.disabled = false;
  vSelect.innerHTML = '<option value="">— Select a verse —</option>';
  verses[occ].forEach((v, i) => {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = v.label;
    vSelect.appendChild(opt);
  });

  vSelect.addEventListener('change', previewCard);
}

function previewCard() {
  const occ     = document.getElementById('occasion-select').value;
  const vIdx    = document.getElementById('verse-select').value;
  const recip   = document.getElementById('recipient-name').value.trim();
  const sender  = document.getElementById('sender-name').value.trim();
  const message = document.getElementById('personal-message').value.trim();

  const verseText = (occ && vIdx !== '' && verses[occ])
    ? verses[occ][parseInt(vIdx, 10)].text
    : '"Choose an occasion and verse to see your card."';

  document.getElementById('cardTo').innerHTML   = `To: <em>${recip || 'your recipient'}</em>`;
  document.getElementById('cardVerse').innerHTML = `<em>${verseText}</em>`;
  document.getElementById('cardMessage').textContent = message;
  document.getElementById('cardFrom').textContent    = sender ? `— With love, ${sender}` : '';
}

// Live preview as user types
['recipient-name', 'sender-name', 'personal-message'].forEach(id => {
  document.getElementById(id).addEventListener('input', previewCard);
});

// ---- NEWSLETTER ----
function subscribeNewsletter(e) {
  e.preventDefault();
  const email = e.target.querySelector('input').value;
  showToast(`Welcome! ${email} — Deo gratias.`);
  e.target.reset();
}

// ---- SCROLL ANIMATIONS ----
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .pillar, .testimonial, .hamper-card, .season-card, .devo-category').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  observer.observe(el);
});

// ---- SMOOTH ANCHOR SCROLLING WITH OFFSET ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});
