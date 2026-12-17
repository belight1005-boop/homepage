// 모바일 메뉴
const btn = document.querySelector('.menu-btn');
if (btn) {
  btn.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    btn.setAttribute('aria-expanded', open);
  });
}

// 스크롤 등장 효과
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 })
  : null;
document.querySelectorAll('.reveal').forEach((el) => (io ? io.observe(el) : el.classList.add('is-in')));

// 작업물 필터 (글목록 페이지)
const filters = document.querySelectorAll('.filter');
filters.forEach((f) => {
  f.addEventListener('click', () => {
    filters.forEach((x) => x.classList.remove('is-active'));
    f.classList.add('is-active');
    const cat = f.dataset.filter;
    document.querySelectorAll('.works .work').forEach((w) => {
      w.classList.toggle('is-hidden', cat !== 'all' && !(w.dataset.cat || '').split(' ').includes(cat));
    });
  });
});

// 문의 폼 전송 (Web3Forms → belightcandle@naver.com)
const form = document.querySelector('#contact-form');
if (form) {
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '보내는 중…';
    const data = new FormData(form);
    // 여러 개 고른 '분야'를 한 줄로 합치기
    const fields = data.getAll('분야');
    data.delete('분야');
    data.append('분야', fields.length ? fields.join(', ') : '선택 안 함');
    if (data.get('botcheck')) return;
    data.delete('botcheck');
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' }, signal: ctrl.signal });
      clearTimeout(timer);
      const json = await res.json().catch(() => ({}));
      if (res.ok && String(json.success) === 'true') {
        form.reset();
        status.textContent = '문의가 접수되었습니다. 빠르게 연락드릴게요.';
      } else {
        status.textContent = '전송에 실패했어요. 잠시 후 다시 시도하시거나 belightcandle@naver.com 으로 메일 주세요.';
      }
    } catch {
      status.textContent = '전송이 지연되고 있어요. 네이버 톡톡이나 belightcandle@naver.com 으로 문의해 주세요.';
    }
  });
}

// 푸터 연도
document.querySelectorAll('[data-year]').forEach((el) => (el.textContent = new Date().getFullYear()));

// Class 하위 페이지에서도 메뉴의 Class 표시
if (location.pathname.startsWith('/class')) {
  document.querySelectorAll('.nav a[href="/class"]').forEach((a) => a.setAttribute('aria-current', 'page'));
}
