(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  const isHome = document.body.dataset.page === 'home';
  const base = isHome ? '' : 'index.html';

  const linkClass = 'hover:text-[#ed1c24] focus-visible:ring-2 focus-visible:ring-[#ed1c24] transition-colors duration-200';

  const target = (t) => {
    const hash =
      /5g/i.test(t) ? '#5g' :
      /satspam/i.test(t) ? '#satspam' :
      /myim3|kios|undang/i.test(t) ? '#myim3' :
      /kenapa|digital/i.test(t) ? '#layanan' :
      /bantuan|care/i.test(t) ? '#bantuan' : '#paket';
    return `${base}${hash}`;
  };

  const makeLink = ([t, isNew]) =>
    `<li><a href="${target(t)}" class="block py-1 text-sm ${linkClass}">${t}${isNew ? ' <span class="ml-1 rounded bg-[#ed1c24] px-1 text-[9px] font-bold text-white">Baru</span>' : ''}</a></li>`;

  const makeCard = ([t, d, b]) =>
    `<div><p class="font-['Fredoka'] text-lg font-semibold">${t}</p><p class="mt-2 text-sm text-neutral-600">${d}</p><a href="${target(t)}" class="mt-3 inline-block text-sm font-bold text-[#ed1c24] hover:underline focus-visible:ring-2 focus-visible:ring-[#ed1c24]">${b}</a></div>`;

  const QA = ['Beli Kartu Perdana', 'Beli Paket Data', 'Isi Ulang Pulsa', 'Aktivasi Prabayar', 'Bayar Tagihan'];
  const qa = `<div class="rounded-xl bg-neutral-50 p-4"><p class="font-['Fredoka'] text-sm font-semibold">QUICK ACTION</p><ul class="mt-2">${QA.map((t) => makeLink([t])).join('')}</ul></div>`;
  const cat = (t, items) => `<div><p class="font-['Fredoka'] text-sm font-semibold text-[#ed1c24]">${t} &rsaquo;</p><ul class="mt-2">${items.map(makeLink).join('')}</ul></div>`;
  const grid = (colsClass, html) => `<div class="mx-auto grid max-w-[1140px] gap-6 px-4 py-6 lg:py-8 ${colsClass}">${html}</div>`;

  const MENUS = {
    hot: grid('lg:grid-cols-4', [
      ['ISTIMEWA', 'Kami memberikan sesuatu yang spesial untuk kamu semua yang ISTIMEWA!', 'Selengkapnya'],
      ['Indosat 5G', 'Indosat 5G siap bikin pengalaman kamu jadi lebih stabil, biar kamu bisa fokus ke hal yang penting.', 'Selengkapnya'],
      ['Adobe Express', 'Kami menghadirkan paket data IM3 dengan akses Adobe Express Premium selama 6 bulan.', 'Lihat detail'],
      ['eSIM', 'eSIM adalah teknologi baru yang memungkinkan Anda mengakses jaringan Indosat Ooredoo Hutchison tanpa menggunakan kartu SIM fisik.', 'Selengkapnya']
    ].map(makeCard).join('')),
    produk: grid('lg:grid-cols-6',
      cat('IM3', [['Kenapa IM3', 1], ['IM3 SATSPAM', 1], ['Indosat 5G', 1], ['eSIM'], ['IMPoin'], ['ISTIMEWA', 1]]) +
      cat('PRABAYAR', [['Kartu Perdana'], ['Freedom Internet', 1], ['Freedom Combo'], ['Freedom Apps'], ['Freedom U'], ['VoLTE'], ['Hot Promo']]) +
      cat('PASCABAYAR', [['Platinum', 1], ['Platinum Family', 1], ['Platinum SATU', 1], ['Platinum Club', 1]]) +
      cat('ROAMING INTERNASIONAL', [['Umroh Dan Haji'], ['Bepergian ke luar negeri'], ['Berkunjung ke Indonesia'], ['Telepon dan SMS Internasional']]) +
      cat('LAINNYA', [['Isi Pulsa'], ['Info Tariff'], ['Info UMB', 1]]) + qa),
    myim3: grid('lg:grid-cols-4', [
      ['Kios myIM3', 'Dapatkan penghasilan tambahan dengan berjualan pulsa dan paket data di Kios myIM3', 'Lihat detail'],
      ['Undang Teman & Dapatkan Bonus Kuota', 'Undang temanmu untuk install myIM3 dengan kode referral kamu dan dapatkan kuota hingga 3,75GB', 'Lihat detail']
    ].map(makeCard).join('') + qa),
    shop: grid('lg:grid-cols-4', [
      ['Pesan Kartu Perdana Online', 'Pesan kartu perdana ga perlu ribet, langsung dikirim ke rumah kamu', 'Lihat detail'],
      ['Belanja di e-Commerce', 'Cek official store kami di e-commerce favorit kamu', 'Lihat detail'],
      ['Upgrade ke eSIM Sekarang!', 'Maksimalkan Dual Sim Card tanpa kartu fisik', 'Upgrade Sekarang'],
      ['Pesan Kartu Perdana Umrah dan Haji', 'Pesan kartu perdana untuk perjalanan umrah dan haji ga perlu ribet, langsung dikirim ke rumahmu. Dapatkan juga nomor cantik!', 'Lihat detail']
    ].map(makeCard).join(''))
  };

  // Mega menu panels
  const items = $$('[data-menu]');
  items.forEach((li) => {
    const p = document.createElement('div');
    p.id = 'panel-' + li.dataset.menu;
    p.hidden = true;
    p.className = 'border-t border-neutral-200 bg-white lg:absolute lg:left-0 lg:right-0 lg:top-full lg:shadow-lg';
    p.innerHTML = MENUS[li.dataset.menu];
    li.append(p);
    $('button', li).setAttribute('aria-controls', p.id);
  });

  const closeMenus = () => items.forEach((li) => {
    $(':scope > div', li).hidden = true;
    $('button', li).setAttribute('aria-expanded', 'false');
  });

  const openMenu = (li) => {
    closeMenus();
    $(':scope > div', li).hidden = false;
    $('button', li).setAttribute('aria-expanded', 'true');
  };

  items.forEach((li) => {
    $('button', li).addEventListener('click', () =>
      innerWidth >= 1024 ? openMenu(li) : ($(':scope > div', li).hidden ? openMenu(li) : closeMenus())
    );
    li.addEventListener('mouseenter', () => innerWidth >= 1024 && openMenu(li));
    li.addEventListener('mouseleave', () => innerWidth >= 1024 && closeMenus());
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMenus();
      const searchEl = $('#search');
      if (searchEl && !searchEl.classList.contains('hidden')) {
        searchEl.classList.add('hidden');
        if ($('#search-btn')) $('#search-btn').focus();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('header')) closeMenus();
  });

  // Mobile / tablet hamburger menu
  const mb = $('#menu-btn');
  const menu = $('#menu');
  if (mb && menu) {
    mb.addEventListener('click', () => {
      const open = menu.classList.toggle('hidden') === false;
      mb.setAttribute('aria-expanded', String(open));
      mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });

    menu.addEventListener('click', (e) => {
      if (!e.target.closest('a')) return;
      closeMenus();
      if (innerWidth < 1024) {
        menu.classList.add('hidden');
        mb.setAttribute('aria-expanded', 'false');
        mb.setAttribute('aria-label', 'Open menu');
      }
    });
  }

  // Search modal
  const searchModal = $('#search');
  const searchBtn = $('#search-btn');
  const searchClose = $('#search-close');
  const searchInput = $('#q');
  const closeSearch = () => searchModal && searchModal.classList.add('hidden');

  const searchTarget = (q) => {
    if (/biodata|profil|profile|nim|daniel/i.test(q)) return 'biodata.html';
    if (/contact|hubungi|registrasi|form/i.test(q)) return 'contact_us.html';
    if (/post|api|fetch|json/i.test(q)) return 'posts.html';
    if (/free|poster|gallery|galeri|portfolio|musik|music/i.test(q)) return 'freepage.html';
    return target(q);
  };

  if (searchBtn && searchModal) {
    searchBtn.addEventListener('click', () => {
      searchModal.classList.remove('hidden');
      if (searchInput) searchInput.focus();
    });
  }
  if (searchClose) {
    searchClose.addEventListener('click', () => {
      closeSearch();
      if (searchBtn) searchBtn.focus();
    });
  }
  $$('.search-chips a').forEach((a) => a.addEventListener('click', closeSearch));
  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && searchInput.value.trim()) {
        e.preventDefault();
        closeSearch();
        window.location.href = searchTarget(searchInput.value.trim());
      }
    });
  }

  // Footer newsletter feedback
  const newsletterForm = $('#newsletter-form');
  const newsletterMsg = $('#newsletter-msg');
  if (newsletterForm && newsletterMsg) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = $('#email', newsletterForm);
      const val = emailInput ? emailInput.value.trim() : '';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        newsletterMsg.textContent = 'Please enter a valid email address.';
        newsletterMsg.className = 'mt-2 text-xs text-red-400';
        return;
      }
      newsletterMsg.textContent = 'Thank you! Newsletter subscription demo confirmed.';
      newsletterMsg.className = 'mt-2 text-xs text-emerald-400';
      newsletterForm.reset();
    });
  }

  // Footer accordion on mobile, expanded on desktop
  const mq = matchMedia('(min-width: 768px)');
  const syncFooter = () => $$('footer details').forEach((d) => { d.open = mq.matches; });
  mq.addEventListener('change', syncFooter);
  syncFooter();
})();
