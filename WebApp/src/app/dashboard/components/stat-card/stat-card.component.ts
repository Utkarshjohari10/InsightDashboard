
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss'
})
export class StatCardComponent {

  @Input() title = '';
  @Input() value = '';
  @Input() change = '';
  @Input() description = '';
  @Input() icon = '';
  @Input() trend: 'up' | 'down' = 'up';
  @Input() iconClass = 'blue';

}
