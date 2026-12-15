
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard-filters',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-filters.component.html',
  styleUrl: './dashboard-filters.component.scss'
})
export class DashboardFiltersComponent {

  selectedPeriod = 'Last 30 days';

  selectedDateRange = '30';

  @Output() dateRangeChange = new EventEmitter<string>();

  periods = [
    { label: 'Last 7 days', value: '7' },
    { label: 'Last 30 days', value: '30' },
    { label: 'Last 90 days', value: '90' },
    { label: 'This year', value: 'year' }
  ];

  onPeriodChange(value: string): void {
    this.selectedDateRange = value;

    const selected = this.periods.find(period => period.value === value);

    this.selectedPeriod = selected?.label ?? 'Last 30 days';

    this.dateRangeChange.emit(value);
  }

  exportReport(): void {
    console.log('Export report requested');
  }

}
