import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: 'app-resultats',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './resultats.component.html',
  styleUrl: './resultats.component.scss'
})
export class ResultatsComponent {
  quizService = inject(QuizService);
  i18n = inject(I18nService);
  private router = inject(Router);

  rejouer(): void {
    const res = this.quizService.dernierResultat();
    if (!res) return;
    this.router.navigate(['/passage', res.quizId], {
      queryParams: { mode: res.mode, pseudo: res.pseudo }
    });
  }
}
