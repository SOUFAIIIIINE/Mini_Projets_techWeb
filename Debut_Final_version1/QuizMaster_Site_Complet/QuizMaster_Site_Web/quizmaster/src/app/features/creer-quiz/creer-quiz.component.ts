import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { I18nService } from '../../core/services/i18n.service';
import { Quiz } from '../../shared/models/quiz.model';

function validBonneReponseValidator(control: AbstractControl): ValidationErrors | null {
  const val = Number(control.value);
  return [1, 2, 3, 4].includes(val) ? null : { invalidBonneReponse: true };
}

@Component({
  selector: 'app-creer-quiz',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './creer-quiz.component.html',
  styleUrl: './creer-quiz.component.scss'
})
export class CreerQuizComponent {
  private fb = inject(FormBuilder);
  private quizService = inject(QuizService);
  private router = inject(Router);
  i18n = inject(I18nService);

  quizForm: FormGroup = this.fb.group({
    titre: ['', [Validators.required, Validators.minLength(4)]],
    description: ['', [Validators.required, Validators.minLength(10)]],
    categorie: ['Informatique', Validators.required],
    difficulte: ['Moyen', Validators.required],
    tempsParQuestion: [20, [Validators.required, Validators.min(5), Validators.max(120)]],
    questions: this.fb.array([])
  });

  constructor() {
    // Minimum 5 questions obligatoires selon le cahier des charges
    for (let i = 0; i < 5; i++) {
      this.ajouterQuestion();
    }
  }

  get questions(): FormArray {
    return this.quizForm.get('questions') as FormArray;
  }

  creerQuestionGroup(): FormGroup {
    return this.fb.group({
      enonce: ['', [Validators.required, Validators.minLength(5)]],
      choix1: ['', Validators.required],
      choix2: ['', Validators.required],
      choix3: ['', Validators.required],
      choix4: ['', Validators.required],
      bonneReponseId: [1, [Validators.required, validBonneReponseValidator]],
      explication: ['']
    });
  }

  ajouterQuestion(): void {
    this.questions.push(this.creerQuestionGroup());
  }

  supprimerQuestion(index: number): void {
    if (this.questions.length > 5) {
      this.questions.removeAt(index);
    }
  }

  soumettre(): void {
    if (this.quizForm.invalid) {
      this.quizForm.markAllAsTouched();
      return;
    }

    const raw = this.quizForm.value;
    const nouveauQuiz: Quiz = {
      id: 'custom-' + Date.now(),
      titre: raw.titre,
      description: raw.description,
      categorie: raw.categorie,
      difficulte: raw.difficulte,
      tempsParQuestion: Number(raw.tempsParQuestion),
      questions: raw.questions.map((q: any, idx: number) => ({
        id: idx + 1,
        enonce: q.enonce,
        reponses: [
          { id: 1, texte: q.choix1 },
          { id: 2, texte: q.choix2 },
          { id: 3, texte: q.choix3 },
          { id: 4, texte: q.choix4 }
        ],
        bonneReponseId: Number(q.bonneReponseId),
        explication: q.explication
      }))
    };

    this.quizService.ajouterQuiz(nouveauQuiz);
    this.router.navigate(['/catalogue']);
  }
}
