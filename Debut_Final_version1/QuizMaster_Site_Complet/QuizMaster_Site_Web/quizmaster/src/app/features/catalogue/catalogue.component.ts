import { Component, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { QuizService } from '../../core/services/quiz.service';
import { I18nService } from '../../core/services/i18n.service';
import { CarteQuizComponent } from '../../shared/components/carte-quiz/carte-quiz.component';
import { Quiz, ModeQuiz } from '../../shared/models/quiz.model';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [FormsModule, CarteQuizComponent],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.scss'
})
export class CatalogueComponent {
  quizService = inject(QuizService);
  i18n = inject(I18nService);
  private router = inject(Router);

  filtreCategorie = signal<string>('Toutes');
  filtreDifficulte = signal<string>('Toutes');
  recherche = signal<string>('');

  // Modal Pseudo avant lancement
  quizSelectionne = signal<Quiz | null>(null);
  modeSelectionne = signal<ModeQuiz>('test');
  pseudoJoueur = signal<string>(localStorage.getItem('quizmaster_pseudo') || '');
  messageImport = signal<string>('');

  categories = computed(() => {
    const cats = new Set(this.quizService.quizzes().map(q => q.categorie));
    return ['Toutes', ...Array.from(cats)];
  });

  quizzesFiltres = computed(() => {
    return this.quizService.quizzes().filter(q => {
      const matchCat = this.filtreCategorie() === 'Toutes' || q.categorie === this.filtreCategorie();
      const matchDiff = this.filtreDifficulte() === 'Toutes' || q.difficulte === this.filtreDifficulte();
      const term = this.recherche().toLowerCase().trim();
      const matchSearch = !term || q.titre.toLowerCase().includes(term) || q.description.toLowerCase().includes(term);
      return matchCat && matchDiff && matchSearch;
    });
  });

  ouvrirModalLancement(event: { quiz: Quiz; mode: ModeQuiz }): void {
    this.quizSelectionne.set(event.quiz);
    this.modeSelectionne.set(event.mode);
  }

  fermerModal(): void {
    this.quizSelectionne.set(null);
  }

  demarrerPartie(): void {
    const q = this.quizSelectionne();
    if (!q) return;
    const pseudo = this.pseudoJoueur().trim() || 'Étudiant';
    localStorage.setItem('quizmaster_pseudo', pseudo);
    this.router.navigate(['/passage', q.id], {
      queryParams: { mode: this.modeSelectionne(), pseudo }
    });
  }

  importerFichier(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    const file = input.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        const ok = this.quizService.importerQuizJson(parsed);
        this.messageImport.set(ok ? '✅ Quiz importé avec succès !' : '❌ Format JSON invalide.');
      } catch {
        this.messageImport.set('❌ Erreur de lecture du fichier JSON.');
      }
      setTimeout(() => this.messageImport.set(''), 3500);
    };
    reader.readAsText(file);
  }
}
