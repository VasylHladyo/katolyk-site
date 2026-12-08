const catalog = document.querySelector('[data-catalog]');
const categoryLinks = [...catalog.querySelectorAll('[data-category]')];
const products = [...catalog.querySelectorAll('figure[data-product]')];
const results = catalog.querySelector('.catalog-results');

function updateCategory() {
  const slug = location.hash.slice(1);
  const active = categoryLinks.find(link => link.dataset.category === slug);
  const category = active?.dataset.category || 'all';

  categoryLinks.forEach(link => {
    if (link === active || (!active && link.dataset.category === 'all')) {
      link.setAttribute('aria-current', 'true');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  products.forEach(product => {
    product.hidden = category !== 'all' && product.dataset.product !== category;
  });

  if (active) {
    results.setAttribute('aria-label', active.textContent.trim());
  } else {
    results.setAttribute('aria-label', 'Усі товари');
  }
}

window.addEventListener('hashchange', updateCategory);
updateCategory();
