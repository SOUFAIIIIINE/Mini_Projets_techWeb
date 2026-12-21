import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-historique',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './historique.component.html',
  styleUrl: './historique.component.scss'
})
export class HistoriqueComponent {
  quizService = inject(QuizService);
  i18n = inject(I18nService);
}
