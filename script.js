<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
<title>Updates & Insights | Raj Home Tuition</title>
<meta name="description" content="Tips for parents, study guides, tutor stories and platform news from Raj Home Tuition, Patna." />
<meta name="theme-color" content="#4f0505" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=JetBrains+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="styles.css" />
</head>
<body>

<header class="header">
  <div class="container header-inner">
    <a href="index.html" class="logo"><span class="logo-mark">R</span><span>Raj Home Tuition</span></a>
    <nav class="nav">
      <a href="index.html#programs">Programs</a>
      <a href="index.html#estimator">Fee Estimator</a>
      <a href="index.html#how-it-works">How It Works</a>
      <a href="index.html#tutors">For Tutors</a>
      <a href="updates.html">Updates</a>
    </nav>
    <div class="header-actions">
      <button class="btn btn-primary btn-sm hide-mobile" onclick="openModal('parent-modal')">Book Free Demo</button>
      <button class="hamburger" onclick="toggleMenu()" aria-label="Open menu" id="hamburger">☰</button>
    </div>
  </div>
</header>

<div class="mobile-nav" id="mobileNav">
  <a href="index.html#programs">Programs</a>
  <a href="index.html#estimator">Fee Estimator</a>
  <a href="index.html#how-it-works">How It Works</a>
  <a href="index.html#tutors">For Tutors</a>
  <a href="updates.html">Updates</a>
  <button class="btn btn-primary btn-block" onclick="toggleMenu(); openModal('parent-modal')">Book Free Demo</button>
</div>

<section class="page-hero">
  <div class="container">
    <h1>Updates &amp; Insights</h1>
    <p>Tips for parents, study guides, tutor stories and platform news.</p>
  </div>
</section>

<section class="section" style="padding-top:24px;">
  <div class="container">
    <div class="filter-row">
      <button class="filter-btn active" data-filter="all">All</button>
      <button class="filter-btn" data-filter="parents">For Parents</button>
      <button class="filter-btn" data-filter="tutors">For Tutors</button>
      <button class="filter-btn" data-filter="tips">Study Tips</button>
      <button class="filter-btn" data-filter="news">Announcements</button>
    </div>

    <div class="posts-grid">
      <article class="post-card featured" data-cat="parents">
        <div class="thumb"><img src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&q=80&auto=format&fit=crop" alt="Child studying" loading="lazy" /></div>
        <div class="post-body">
          <span class="cat">For Parents</span>
          <h3>5 Signs Your Child Needs a Home Tutor</h3>
          <p>Struggling grades aren't the only signal. Here are the subtle signs parents should watch for — and how to act early.</p>
          <div class="meta">Jan 2026 · 5 min read</div>
        </div>
      </article>

      <article class="post-card" data-cat="parents">
        <div class="thumb"><img src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&q=80&auto=format&fit=crop" alt="Books" loading="lazy" /></div>
        <div class="post-body"><span class="cat">For Parents</span><h3>How to Choose the Right Tutor: A Parent's Checklist</h3><p>A simple checklist to find a tutor who truly fits your child.</p><div class="meta">Jan 2026 · 4 min read</div></div>
      </article>

      <article class="post-card" data-cat="tips">
        <div class="thumb"><img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&q=80&auto=format&fit=crop" alt="Study" loading="lazy" /></div>
        <div class="post-body"><span class="cat">Study Tips</span><h3>CBSE vs ICSE: What Parents Should Know Before Board Prep</h3><p>The key differences and how they affect your child's study plan.</p><div class="meta">Dec 2025 · 6 min read</div></div>
      </article>

      <article class="post-card" data-cat="tutors">
        <div class="thumb"><img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80&auto=format&fit=crop" alt="Teacher" loading="lazy" /></div>
        <div class="post-body"><span class="cat">For Tutors</span><h3>For Tutors: How to Set Your Hourly Rate in 2026</h3><p>A practical guide to pricing your tuition fairly and confidently.</p><div class="meta">Dec 2025 · 4 min read</div></div>
      </article>

      <article class="post-card" data-cat="news">
        <div class="thumb"><img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80&auto=format&fit=crop" alt="Students" loading="lazy" /></div>
        <div class="post-body"><span class="cat">Announcements</span><h3>New: Free Demo Classes Now Available Everywhere</h3><p>Every parent can now try a tutor with zero commitment. Here's how.</p><div class="meta">Nov 2025 · 3 min read</div></div>
      </article>

      <article class="post-card" data-cat="tips">
        <div class="thumb"><img src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80&auto=format&fit=crop" alt="Reading" loading="lazy" /></div>
        <div class="post-body"><span class="cat">Study Tips</span><h3>How to Build a Study Routine That Actually Works</h3><p>Small daily habits that compound into exam results.</p><div class="meta">Nov 2025 · 5 min read</div></div>
      </article>
    </div>
  </div>
</section>

<!-- WhatsApp subscribe CTA -->
<section class="section section-dark">
  <div class="container" style="text-align:center;">
    <p class="eyebrow">Stay updated</p>
    <h2 style="margin-top:8px;">Get study tips on WhatsApp</h2>
    <p style="color:rgba(255,255,255,0.7);margin-top:12px;max-width:480px;margin-left:auto;margin-right:auto;">Join our parents' broadcast for weekly tips and tutor updates.</p>
    <a class="btn btn-cream" style="margin-top:24px;" href="https://wa.me/917301214552?text=Hi!%20I%27d%20like%20to%20receive%20study%20tips%20and%20updates%20from%20Raj%20Home%20Tuition." target="_blank" rel="noopener">💬 Join on WhatsApp</a>
  </div>
</section>

<footer class="footer">
  <div class="container footer-grid">
    <div>
      <div class="logo light"><span class="logo-mark">R</span><span>Raj Home Tuition</span></div>
      <p class="footer-tagline">A better way to learn, right at home.</p>
      <div class="socials">
        <a href="#" aria-label="Instagram" target="_blank" rel="noopener">📸</a>
        <a href="#" aria-label="Facebook" target="_blank" rel="noopener">📘</a>
        <a href="#" aria-label="YouTube" target="_blank" rel="noopener">▶️</a>
        <a href="#" aria-label="WhatsApp Group" target="_blank" rel="noopener">💬</a>
      </div>
    </div>
    <div><h4>Quick Links</h4><ul><li><a href="index.html#programs">Programs</a></li><li><a href="index.html#estimator">Fee Estimator</a></li><li><a href="index.html#how-it-works">How It Works</a></li><li><a href="index.html#tutors">For Tutors</a></li><li><a href="updates.html">Updates</a></li></ul></div>
    <div><h4>Contact</h4><ul><li>📍 Patna, Bihar</li><li>✉️ <a href="mailto:hello@rajhometuition.in">hello@rajhometuition.in</a></li><li>💬 <a href="https://wa.me/917301214552">WhatsApp us</a></li></ul></div>
    <div><h4>Get in touch</h4><p class="footer-tagline">Have a question? Fill our quick contact form.</p><button class="btn btn-primary btn-block" onclick="openModal('contact-modal')">Contact via WhatsApp</button></div>
  </div>
  <div class="footer-bottom">© 2026 Raj Home Tuition. All rights reserved.</div>
</footer>

<!-- STICKY MOBILE BAR -->
<div class="mobile-bar">
  <button class="btn btn-primary" onclick="openModal('tutor-modal')">Join as Tutor</button>
  <button class="btn btn-outline" onclick="openModal('parent-modal')">Hire a Tutor</button>
</div>

<!-- MODALS (copied from index.html) -->
<div class="modal-backdrop" id="modalBackdrop">
  <!-- Paste the 3 modal-sheet blocks from index.html here -->
</div>

<script src="script.js"></script>
</body>
</html>