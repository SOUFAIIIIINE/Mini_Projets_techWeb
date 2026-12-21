import { Injectable, signal, computed, effect } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TimerService {
  private intervalId: ReturnType<typeof setInterval> | null = null;

  tempsRestant = signal<number>(30);
  dureeInitiale = signal<number>(30);
  estActif = signal<boolean>(false);

  pourcentageRestant = computed(() => {
    const total = this.dureeInitiale();
    if (total <= 0) return 0;
    return Math.max(0, Math.round((this.tempsRestant() / total) * 100));
  });

  estCritique = computed(() => this.tempsRestant() <= 5 && this.tempsRestant() > 0);

  constructor() {
    effect(() => {
      if (!this.estActif() && this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    });
  }

  demarrer(secondes: number, onExpire?: () => void): void {
    this.arreter();
    this.dureeInitiale.set(secondes);
    this.tempsRestant.set(secondes);
    this.estActif.set(true);

    this.intervalId = setInterval(() => {
      const actuel = this.tempsRestant();
      if (actuel > 1) {
        this.tempsRestant.set(actuel - 1);
      } else {
        this.tempsRestant.set(0);
        this.arreter();
        if (onExpire) onExpire();
      }
    }, 1000);
  }

  arreter(): void {
    this.estActif.set(false);
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}
