/**
 * Maurya Ethnic Wear Landing Page - Controller
 * 
 * Ingests brandConfig, initializes interactive controls, handles safe empty-link states,
 * normalizes URLs (including wa.me links), and manages keyboard accessibility.
 */

import { brandConfig } from './brandConfig.js';

document.addEventListener('DOMContentLoaded', () => {
  initBrand();
  initLinks();
});

/**
 * Initialize brand identity elements from configuration
 */
function initBrand() {
  // 1. Logo / Emblem
  const logoEl = document.getElementById('brand-logo');
  if (logoEl && brandConfig.logoSrc) {
    logoEl.src = brandConfig.logoSrc;
    logoEl.alt = `${brandConfig.name || 'Maurya Ethnic Wear'} Emblem`;
  }

  // 2. Wordmark
  const wordmarkEl = document.getElementById('brand-wordmark');
  if (wordmarkEl && brandConfig.wordmark) {
    wordmarkEl.textContent = brandConfig.wordmark;
  }

  // 3. Descriptor
  const descriptorEl = document.getElementById('brand-descriptor');
  if (descriptorEl && brandConfig.descriptor) {
    descriptorEl.textContent = brandConfig.descriptor;
  }

  // 4. CTA Label
  const ctaLabelEl = document.getElementById('cta-label');
  if (ctaLabelEl && brandConfig.ctaLabel) {
    ctaLabelEl.textContent = brandConfig.ctaLabel;
  }
}

/**
 * Normalize WhatsApp URL to accept phone numbers, wa.me paths, or full URLs
 */
function normalizeWhatsAppUrl(input) {
  if (!input || typeof input !== 'string') return '';
  const trimmed = input.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed;
  }
  if (trimmed.startsWith('wa.me/')) {
    return `https://${trimmed}`;
  }
  // Strip non-numeric characters for raw phone number
  const cleanPhone = trimmed.replace(/[^0-9]/g, '');
  return `https://wa.me/${cleanPhone}`;
}

/**
 * Configure interactive controls for social links and website CTA
 */
function initLinks() {
  const linkMappings = [
    {
      id: 'link-googleReview',
      url: brandConfig.links?.googleReview,
      name: 'Google Review',
      actionVerb: 'Write a Google Review for',
    },
    {
      id: 'link-instagram',
      url: brandConfig.links?.instagram,
      name: 'Instagram',
      actionVerb: 'Follow on Instagram -',
    },
    {
      id: 'link-whatsapp',
      url: normalizeWhatsAppUrl(brandConfig.links?.whatsapp),
      name: 'WhatsApp',
      actionVerb: 'Chat on WhatsApp with',
    },
    {
      id: 'link-website',
      url: brandConfig.links?.website,
      name: 'Website',
      actionVerb: 'Visit official website of',
    },
  ];

  linkMappings.forEach(({ id, url, name, actionVerb }) => {
    const el = document.getElementById(id);
    if (!el) return;

    const brandName = brandConfig.name || 'Maurya Ethnic Wear';
    const hasValidUrl = typeof url === 'string' && url.trim().length > 0;

    if (hasValidUrl) {
      // Active Link State
      el.href = url.trim();
      el.target = '_blank';
      el.rel = 'noopener noreferrer';
      el.setAttribute('aria-label', `${actionVerb} ${brandName} (opens in new tab)`);
      el.removeAttribute('role');
      el.removeAttribute('aria-disabled');
      el.removeAttribute('tabindex');
    } else {
      // Empty Link State: Preserve visual style, avoid dead links or page jumps
      el.removeAttribute('href');
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', `${name} - ${brandName}`);
      el.setAttribute('aria-disabled', 'true');

      // Prevent page jumping, hash changes, or form submissions
      el.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
      });

      // Handle keyboard accessibility for role="button"
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
        }
      });
    }
  });
}
