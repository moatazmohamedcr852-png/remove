'use client'

import { useEffect, useRef } from "react";

/**
 * useReveal — adds `is-visible` class to elements with `remove-reveal`
 * or `remove-reveal-stagger` when they enter the viewport.
 * Works for elements that get mounted later (e.g. when panel becomes active).
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const targets: Element[] = [];
    root.querySelectorAll('.remove-reveal, .remove-reveal-stagger, [data-split-chars]').forEach(el => targets.push(el));
    if (root.classList.contains('remove-reveal') || root.classList.contains('remove-reveal-stagger')) {
      targets.push(root);
    }

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.hasAttribute('data-split-chars')) {
              splitChars(entry.target as HTMLElement);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -10% 0px' }
    );

    targets.forEach(t => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return ref;
}

function splitChars(el: HTMLElement) {
  const text = el.dataset.text || el.textContent || '';
  if (!el.dataset.text) el.dataset.text = text;
  el.innerHTML = '';
  const chars = text.split('');
  chars.forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'remove-char';
    span.textContent = ch === ' ' ? '\u00A0' : ch;
    span.style.transitionDelay = `${i * 0.04}s`;
    el.appendChild(span);
  });
  // Force reflow then reveal
  requestAnimationFrame(() => {
    el.querySelectorAll('.remove-char').forEach(c => c.classList.add('is-visible'));
  });
}
