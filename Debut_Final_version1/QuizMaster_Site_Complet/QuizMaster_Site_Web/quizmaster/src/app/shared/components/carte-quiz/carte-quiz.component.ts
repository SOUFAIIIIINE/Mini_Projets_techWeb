import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { Quiz, ModeQuiz, EntreeClassement } from '../../models/quiz.model';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-carte-quiz',
  standalone: true,
  templateUrl: './carte-quiz.component.html',
  styleUrl: './carte-quiz.component.scss'
})
export class CarteQuizComponent {
  @Input({ required: true }) quiz!: Quiz;
  @Input() topClassement: EntreeClassement[] = [];
  @Output() lancer = new EventEmitter<{ quiz: Quiz; mode: ModeQuiz }>();
  @Output() exporter = new EventEmitter<Quiz>();

  i18n = inject(I18nService);
  voirTop = false;

  getBadgeClass(): string {
    switch (this.quiz.difficulte) {
      case 'Facile': return 'badge-facile';
      case 'Moyen': return 'badge-moyen';
      default: return 'badge-difficile';
    }
  }
}
