import { Injectable, signal, inject, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export type Langue = 'fr' | 'en' | 'ar';

@Injectable({ providedIn: 'root' })
export class I18nService {
  private http = inject(HttpClient);
  private readonly STORAGE_KEY = 'quizmaster_lang';

  currentLang = signal<Langue>((localStorage.getItem(this.STORAGE_KEY) as Langue) || 'fr');
  translations = signal<Record<string, string>>({});

  constructor() {
    effect(() => {
      const lang = this.currentLang();
      localStorage.setItem(this.STORAGE_KEY, lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      this.loadTranslations(lang);
    });
  }

  setLanguage(lang: Langue): void {
    this.currentLang.set(lang);
  }

  private loadTranslations(lang: Langue): void {
    this.http.get<Record<string, string>>(`assets/i18n/${lang}.json`).subscribe({
      next: (data) => this.translations.set(data),
      error: () => console.warn(`Impossible de charger assets/i18n/${lang}.json`)
    });
  }

  t(key: string): string {
    return this.translations()[key] || key;
  }
}
