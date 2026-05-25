/* =============================================
   menu.js — Menu category filter tabs
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const tabBtns  = document.querySelectorAll('.tab-btn');
  const menuItems = document.querySelectorAll('.menu-item');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {

      // Update active tab
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const selected = btn.dataset.tab;

      // Show/hide menu items
      menuItems.forEach(item => {
        const cat = item.dataset.cat;
        const show = selected === 'all' || cat === selected;

        if (show) {
          item.classList.remove('hidden');
          // Re-trigger fade-in animation
          item.classList.remove('visible');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => item.classList.add('visible'));
          });
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // Trigger "All" on load to set aria states
  const allBtn = document.querySelector('[data-tab="all"]');
  if (allBtn) allBtn.setAttribute('aria-selected', 'true');

});