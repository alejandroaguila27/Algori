import { Injectable, computed, effect, signal } from '@angular/core';
import { CONTENT, Lang, SiteContent } from './translations';

const STORAGE_KEY = 'algori-lang';

@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly lang = signal<Lang>(readInitialLang());

  /** Contenido completo del sitio en el idioma activo. */
  readonly content = computed<SiteContent>(() => CONTENT[this.lang()]);

  constructor() {
    effect(() => {
      const lang = this.lang();
      const meta = CONTENT[lang].meta;

      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* almacenamiento no disponible */
      }

      document.documentElement.lang = lang;
      document.title = meta.title;
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute('content', meta.description);
    });
  }

  setLang(lang: Lang): void {
    this.lang.set(lang);
  }
}

function readInitialLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') {
      return stored;
    }
  } catch {
    /* almacenamiento no disponible */
  }

  return (navigator.language ?? 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
}
