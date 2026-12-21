export type Difficulte = 'Facile' | 'Moyen' | 'Difficile';
export type ModeQuiz = 'test' | 'exam';

export interface Reponse {
  id: number;
  texte: string;
}

export interface Question {
  id: number;
  enonce: string;
  reponses: Reponse[];
  bonneReponseId: number;
  explication?: string;
}

export interface Quiz {
  id: string;
  titre: string;
  description: string;
  categorie: string;
  difficulte: Difficulte;
  tempsParQuestion: number; // en secondes
  questions: Question[];
}

export interface DetailReponseUtilisateur {
  questionId: number;
  enonce: string;
  reponseChoisieId: number | null;
  reponseChoisieTexte: string;
  bonneReponseId: number;
  bonneReponseTexte: string;
  estCorrecte: boolean;
}

export interface Resultat {
  id: string;
  quizId: string;
  quizTitre: string;
  pseudo: string;
  mode: ModeQuiz;
  score: number;
  total: number;
  noteSur20: number;
  tauxReussite: number;
  date: string;
  details: DetailReponseUtilisateur[];
}

export interface EntreeClassement {
  pseudo: string;
  score: number;
  total: number;
  noteSur20: number;
  mode: ModeQuiz;
  date: string;
}
