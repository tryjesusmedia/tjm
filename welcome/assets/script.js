// Preserve signup conversion tracking when both pages share the same content.
if (window.location.pathname.replace(/\/$/, '') === '/signupcomplete') {
  !function(f,b,e,v,n,t,s)
  {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};
  if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
  n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];
  s.parentNode.insertBefore(t,s)}(window, document,'script',
  'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', '1819031611978353');
  window.fbq('track', 'PageView');
}

(() => {
  'use strict';

  const spanish = document.documentElement.lang.toLowerCase().startsWith('es') || /^\/es(?:\/|$)/.test(window.location.pathname);
  const menuToggle = document.getElementById('menuToggle');
  const siteNav = document.getElementById('siteNav');
  const progress = document.getElementById('pageProgress');
  const year = document.getElementById('currentYear');

  if (year) year.textContent = String(new Date().getFullYear());

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      menuToggle.setAttribute('aria-label', open ? (spanish ? 'Abrir navegación' : 'Open navigation') : (spanish ? 'Cerrar navegación' : 'Close navigation'));
      siteNav.classList.toggle('is-open', !open);
    });

    siteNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
        siteNav.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.focus();
      }
    });
  }

  const updateProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0}%`;
  };
  updateProgress();
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('resize', updateProgress);

  // Change only each data-youtube-url value in index.html.
  const getYouTubeId = (value) => {
    if (!value) return '';
    try {
      const url = new URL(value, window.location.href);
      if (url.hostname === 'youtu.be') return url.pathname.split('/').filter(Boolean)[0] || '';
      if (url.hostname.includes('youtube.com')) {
        if (url.searchParams.get('v')) return url.searchParams.get('v');
        const parts = url.pathname.split('/').filter(Boolean);
        const marker = parts.findIndex((part) => ['embed', 'shorts', 'live'].includes(part));
        if (marker >= 0 && parts[marker + 1]) return parts[marker + 1];
      }
    } catch (_) { return ''; }
    return '';
  };

  document.querySelectorAll('.js-youtube-card[data-youtube-url]').forEach((card) => {
    const url = card.dataset.youtubeUrl.trim();
    const id = getYouTubeId(url);
    if (!url || !id) return;
    card.querySelectorAll('.js-youtube-link').forEach((link) => {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
    const thumbnail = card.querySelector('.js-youtube-thumbnail');
    if (thumbnail) thumbnail.src = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
  });


  // One-time Zoom Bible discussion: January 7, 2027 at 8:00 PM Eastern.
  const countdownRoot = document.querySelector('[data-meeting-countdown]');

  if (countdownRoot) {
    const targetMeeting = new Date('2027-01-08T01:00:00Z');
    const daysElement = document.getElementById('countdownDays');
    const hoursElement = document.getElementById('countdownHours');
    const minutesElement = document.getElementById('countdownMinutes');
    const secondsElement = document.getElementById('countdownSeconds');
    const dateElement = document.getElementById('nextMeetingDate');
    const localDateElement = document.getElementById('localMeetingDate');
    const easternFormatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/New_York',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    });
    const localFormatter = new Intl.DateTimeFormat(undefined, {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short'
    });
    if (dateElement) dateElement.textContent = `Eastern time: ${easternFormatter.format(targetMeeting)}`;
    if (localDateElement) localDateElement.textContent = `Your local time: ${localFormatter.format(targetMeeting)}`;

    const twoDigits = (value) => String(value).padStart(2, '0');
    const updateCountdown = () => {
      const remaining = Math.max(0, targetMeeting.getTime() - Date.now());
      const totalSeconds = Math.floor(remaining / 1000);
      if (daysElement) daysElement.textContent = twoDigits(Math.floor(totalSeconds / 86400));
      if (hoursElement) hoursElement.textContent = twoDigits(Math.floor((totalSeconds % 86400) / 3600));
      if (minutesElement) minutesElement.textContent = twoDigits(Math.floor((totalSeconds % 3600) / 60));
      if (secondsElement) secondsElement.textContent = twoDigits(totalSeconds % 60);
    };

    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }


  const journeySets = document.querySelectorAll('.journey-card');
  journeySets.forEach((journey) => {
    journey.addEventListener('toggle', () => {
      if (!journey.open) return;
      journeySets.forEach((other) => {
        if (other !== journey) other.open = false;
      });
    });
  });

  const items = document.querySelectorAll('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    items.forEach((item) => observer.observe(item));
  }
})();
