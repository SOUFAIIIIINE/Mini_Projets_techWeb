import { Component, inject } from '@angular/core';
import { I18nService, Langue } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-langue-selector',
  standalone: true,
  templateUrl: './langue-selector.component.html',
  styleUrl: './langue-selector.component.scss'
})
export class LangueSelectorComponent {
  i18n = inject(I18nService);
  langues: { code: Langue; label: string }[] = [
    { code: 'fr', label: 'FR' },
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'AR' }
  ];

  changer(code: Langue): void {
    this.i18n.setLanguage(code);
  }
}
