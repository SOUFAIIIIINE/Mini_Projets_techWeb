import { Component, OnInit, OnDestroy, inject, signal, computed } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { QuizService } from '../../core/services/quiz.service';
import { TimerService } from '../../core/services/timer.service';
import { I18nService } from '../../core/services/i18n.service';
import { BarreProgressionComponent } from '../../shared/components/barre-progression/barre-progression.component';
import { Quiz, ModeQuiz, DetailReponseUtilisateur, Resultat } from '../../shared/models/quiz.model';

@Component({
  selector: 'app-passage-quiz',
  standalone: true,
  imports: [BarreProgressionComponent],
  templateUrl: './passage-quiz.component.html',
  styleUrl: './passage-quiz.component.scss'
})
export class PassageQuizComponent implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private quizService = inject(QuizService);
  timerService = inject(TimerService);
  i18n = inject(I18nService);

  quiz = signal<Quiz | undefined>(undefined);
  mode = signal<ModeQuiz>('test');
  pseudo = signal<string>('Étudiant');

  indexCourant = signal<number>(0);
  scoreCourant = signal<number>(0);
  reponseSelectionneeId = signal<number | null>(null);

  // États spécifiques pour la révélation (immédiate en Test, différée en Exam)
  enAttenteCorrection = signal<boolean>(false);
  correctionVisible = signal<boolean>(false);
  tempsExpiré = signal<boolean>(false);

  private detailsReponses: DetailReponseUtilisateur[] = [];
  private revealTimeout: ReturnType<typeof setTimeout> | null = null;

  questionCourante = computed(() => {
    const q = this.quiz();
    return q ? q.questions[this.indexCourant()] : undefined;
  });

  estDerniereQuestion = computed(() => {
    const q = this.quiz();
    return q ? this.indexCourant() === q.questions.length - 1 : false;
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    const modeParam = (this.route.snapshot.queryParamMap.get('mode') as ModeQuiz) || 'test';
    const pseudoParam = this.route.snapshot.queryParamMap.get('pseudo') || 'Étudiant';

    this.mode.set(modeParam === 'exam' ? 'exam' : 'test');
    this.pseudo.set(pseudoParam);

    const found = this.quizService.getQuizById(id);
    if (!found) {
      this.router.navigate(['/catalogue']);
      return;
    }
    this.quiz.set(found);
    this.lancerQuestion();
  }

  ngOnDestroy(): void {
    this.timerService.arreter();
    if (this.revealTimeout) clearTimeout(this.revealTimeout);
  }

  private lancerQuestion(): void {
    const q = this.quiz();
    if (!q) return;
    this.reponseSelectionneeId.set(null);
    this.enAttenteCorrection.set(false);
    this.correctionVisible.set(false);
    this.tempsExpiré.set(false);

    this.timerService.demarrer(q.tempsParQuestion || 20, () => {
      this.gererExpirationTemps();
    });
  }

  choisirReponse(reponseId: number): void {
    if (this.enAttenteCorrection() || this.correctionVisible()) return;
    this.timerService.arreter();
    this.reponseSelectionneeId.set(reponseId);
    this.traiterValidation(reponseId);
  }

  private gererExpirationTemps(): void {
    if (this.enAttenteCorrection() || this.correctionVisible()) return;
    this.tempsExpiré.set(true);
    this.reponseSelectionneeId.set(null);
    this.traiterValidation(null);
  }

  private traiterValidation(reponseId: number | null): void {
    const question = this.questionCourante();
    if (!question) return;

    const estCorrecte = reponseId === question.bonneReponseId;
    if (estCorrecte) {
      this.scoreCourant.update(s => s + 1);
    }

    const repChoisie = question.reponses.find(r => r.id === reponseId);
    const bonneRep = question.reponses.find(r => r.id === question.bonneReponseId);

    this.detailsReponses.push({
      questionId: question.id,
      enonce: question.enonce,
      reponseChoisieId: reponseId,
      reponseChoisieTexte: repChoisie ? repChoisie.texte : this.i18n.t('aucune_reponse'),
      bonneReponseId: question.bonneReponseId,
      bonneReponseTexte: bonneRep ? bonneRep.texte : '',
      estCorrecte
    });

    if (this.mode() === 'exam') {
      // En mode Quiz Exam : la solution n'apparaît pas vite, elle apparaît après un petit délai (1.8s)
      this.enAttenteCorrection.set(true);
      this.revealTimeout = setTimeout(() => {
        this.enAttenteCorrection.set(false);
        this.correctionVisible.set(true);
      }, 1800);
    } else {
      // En mode Quiz Test : correction immédiate
      this.correctionVisible.set(true);
    }
  }

  questionSuivante(): void {
    const q = this.quiz();
    if (!q) return;

    if (!this.estDerniereQuestion()) {
      this.indexCourant.update(i => i + 1);
      this.lancerQuestion();
    } else {
      this.terminerQuiz();
    }
  }

  private terminerQuiz(): void {
    const q = this.quiz();
    if (!q) return;
    this.timerService.arreter();

    const total = q.questions.length;
    const score = this.scoreCourant();
    const tauxReussite = Math.round((score / total) * 100);
    const noteSur20 = Math.round(((score / total) * 20) * 10) / 10;

    const resultat: Resultat = {
      id: 'res-' + Date.now(),
      quizId: q.id,
      quizTitre: q.titre,
      pseudo: this.pseudo(),
      mode: this.mode(),
      score,
      total,
      noteSur20,
      tauxReussite,
      date: new Date().toLocaleString(),
      details: this.detailsReponses
    };

    this.quizService.enregistrerResultat(resultat);
    this.router.navigate(['/resultats']);
  }
}
