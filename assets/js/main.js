
// Mobile menu toggle
const hb = document.getElementById('hamburger');
const menu = document.getElementById('menu');
hb?.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  hb.setAttribute('aria-expanded', String(open));
});

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('in'); });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Blog category filter (on blog.html)
function initBlogFilter(){
  const filterButtons = document.querySelectorAll('.filter-btn');
  const posts = document.querySelectorAll('.post-card');
  if (!filterButtons.length || !posts.length) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      posts.forEach(p => {
        if (cat === 'all' || p.dataset.cat === cat) {
          p.style.display = '';
        } else {
          p.style.display = 'none';
        }
      });
    });
  });
}
document.addEventListener('DOMContentLoaded', initBlogFilter);
