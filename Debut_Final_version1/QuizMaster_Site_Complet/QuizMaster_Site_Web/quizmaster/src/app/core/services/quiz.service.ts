import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Quiz, Resultat, EntreeClassement } from '../../shared/models/quiz.model';

@Injectable({ providedIn: 'root' })
export class QuizService {
  private http = inject(HttpClient);

  private readonly QUIZZES_KEY = 'quizmaster_custom_quizzes';
  private readonly HISTORY_KEY = 'quizmaster_history';
  private readonly LEADERBOARD_KEY = 'quizmaster_leaderboard';
  private readonly LAST_RESULT_KEY = 'quizmaster_last_result';

  quizzes = signal<Quiz[]>([]);
  historique = signal<Resultat[]>(this.chargerHistorique());
  dernierResultat = signal<Resultat | null>(this.chargerDernierResultat());

  constructor() {
    this.chargerQuizzesInitiaux();
  }

  private chargerQuizzesInitiaux(): void {
    this.http.get<Quiz[]>('assets/quiz.json').subscribe({
      next: (statiques) => {
        const locaux = this.chargerQuizzesLocaux();
        this.quizzes.set([...statiques, ...locaux]);
      },
      error: () => {
        this.quizzes.set(this.chargerQuizzesLocaux());
      }
    });
  }

  private chargerQuizzesLocaux(): Quiz[] {
    try {
      const raw = localStorage.getItem(this.QUIZZES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  getQuizById(id: string): Quiz | undefined {
    return this.quizzes().find(q => q.id === id);
  }

  ajouterQuiz(quiz: Quiz): void {
    const locaux = [...this.chargerQuizzesLocaux(), quiz];
    localStorage.setItem(this.QUIZZES_KEY, JSON.stringify(locaux));
    this.quizzes.update(list => [...list, quiz]);
  }

  importerQuizJson(quiz: Quiz): boolean {
    if (!quiz.titre || !Array.isArray(quiz.questions) || quiz.questions.length < 1) {
      return false;
    }
    const nouveau: Quiz = {
      ...quiz,
      id: 'imp-' + Date.now()
    };
    this.ajouterQuiz(nouveau);
    return true;
  }

  exporterQuizJson(quiz: Quiz): void {
    const blob = new Blob([JSON.stringify(quiz, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${quiz.titre.toLowerCase().replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  enregistrerResultat(resultat: Resultat): void {
    // 1. Dernier résultat
    this.dernierResultat.set(resultat);
    localStorage.setItem(this.LAST_RESULT_KEY, JSON.stringify(resultat));

    // 2. Historique (10 dernières parties max)
    const majHistorique = [resultat, ...this.historique()].slice(0, 10);
    this.historique.set(majHistorique);
    localStorage.setItem(this.HISTORY_KEY, JSON.stringify(majHistorique));

    // 3. Classement Top 5 par quiz
    const allBoards = this.chargerTousClassements();
    const boardQuiz = allBoards[resultat.quizId] || [];
    const nouvelleEntree: EntreeClassement = {
      pseudo: resultat.pseudo || 'Anonyme',
      score: resultat.score,
      total: resultat.total,
      noteSur20: resultat.noteSur20,
      mode: resultat.mode,
      date: resultat.date
    };
    boardQuiz.push(nouvelleEntree);
    boardQuiz.sort((a, b) => b.score - a.score || b.noteSur20 - a.noteSur20);
    allBoards[resultat.quizId] = boardQuiz.slice(0, 5);
    localStorage.setItem(this.LEADERBOARD_KEY, JSON.stringify(allBoards));
  }

  getClassementQuiz(quizId: string): EntreeClassement[] {
    const all = this.chargerTousClassements();
    return all[quizId] || [];
  }

  effacerHistorique(): void {
    this.historique.set([]);
    localStorage.removeItem(this.HISTORY_KEY);
  }

  private chargerHistorique(): Resultat[] {
    try {
      const raw = localStorage.getItem(this.HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  private chargerDernierResultat(): Resultat | null {
    try {
      const raw = localStorage.getItem(this.LAST_RESULT_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  private chargerTousClassements(): Record<string, EntreeClassement[]> {
    try {
      const raw = localStorage.getItem(this.LEADERBOARD_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }
}
