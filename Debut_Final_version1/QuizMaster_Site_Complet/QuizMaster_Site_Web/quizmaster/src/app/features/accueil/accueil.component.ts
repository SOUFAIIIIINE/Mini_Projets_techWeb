import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './accueil.component.html',
  styleUrl: './accueil.component.scss'
})
export class AccueilComponent {
  quizService = inject(QuizService);
  i18n = inject(I18nService);

  totalQuizzes = computed(() => this.quizService.quizzes().length);
  totalParties = computed(() => this.quizService.historique().length);
}
