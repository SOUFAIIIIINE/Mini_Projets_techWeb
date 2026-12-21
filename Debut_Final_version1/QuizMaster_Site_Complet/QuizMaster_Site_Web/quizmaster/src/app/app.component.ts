import { Component, inject, signal, effect } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from './core/services/i18n.service';
import { LangueSelectorComponent } from './shared/components/langue-selector/langue-selector.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LangueSelectorComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  i18n = inject(I18nService);
  darkMode = signal<boolean>(localStorage.getItem('quizmaster_dark') === 'true');

  constructor() {
    effect(() => {
      const isDark = this.darkMode();
      localStorage.setItem('quizmaster_dark', String(isDark));
      document.body.classList.toggle('dark-theme', isDark);
    });
  }

  toggleDarkMode(): void {
    this.darkMode.update(d => !d);
  }
}
