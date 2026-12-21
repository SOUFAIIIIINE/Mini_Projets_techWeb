import { Component, Input, computed, signal } from '@angular/core';

@Component({
  selector: 'app-barre-progression',
  standalone: true,
  templateUrl: './barre-progression.component.html',
  styleUrl: './barre-progression.component.scss'
})
export class BarreProgressionComponent {
  @Input({ required: true }) set actuel(val: number) { this._actuel.set(val); }
  @Input({ required: true }) set total(val: number) { this._total.set(val); }

  _actuel = signal(1);
  _total = signal(1);

  pourcentage = computed(() => {
    const t = this._total();
    return t > 0 ? Math.min(100, Math.round((this._actuel() / t) * 100)) : 0;
  });
}
