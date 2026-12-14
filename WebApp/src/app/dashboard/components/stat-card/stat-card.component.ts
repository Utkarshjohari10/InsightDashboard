
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [],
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
