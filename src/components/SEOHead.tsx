import { useEffect } from 'react';
import { SITE_URL, type RouteSeoMeta } from '../data/seoConfig';
import { STUDIO_INFO } from '../data/studioData';

interface SEOHeadProps {
  meta: RouteSeoMeta;
  jsonLd?: Record<string, unknown> | null;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Zero-dependency React 19 head manager for per-route SEO, Open Graph,
 * Twitter Cards, canonical URLs, and dynamic JSON-LD structured data.
 */
export function SEOHead({ meta, jsonLd }: SEOHeadProps) {
  useEffect(() => {
    const canonicalUrl = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;

    document.title = meta.title;
    setCanonicalLink(canonicalUrl);

    setMetaTag('name', 'description', meta.description);
    setMetaTag('name', 'keywords', meta.keywords);
    setMetaTag(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );

    setMetaTag('property', 'og:type', meta.ogType ?? 'website');
    setMetaTag('property', 'og:site_name', STUDIO_INFO.fullName);
    setMetaTag('property', 'og:locale', 'en_IN');
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:image', meta.ogImage);
    setMetaTag('property', 'og:image:alt', meta.ogImageAlt);

    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);
    setMetaTag('name', 'twitter:image', meta.ogImage);
    setMetaTag('name', 'twitter:image:alt', meta.ogImageAlt);

    const existingRouteScript = document.head.querySelector<HTMLScriptElement>(
      'script[data-seo-jsonld="route"]'
    );
    if (jsonLd) {
      const script = existingRouteScript ?? document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-jsonld', 'route');
      script.textContent = JSON.stringify(jsonLd);
      if (!existingRouteScript) {
        document.head.appendChild(script);
      }
    } else if (existingRouteScript) {
      existingRouteScript.remove();
    }
  }, [meta, jsonLd]);

  return null;
}
