
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ChartPeriod {
  label: string;
  value: string;
}

@Component({
  selector: 'app-revenue-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './revenue-chart.component.html',
  styleUrl: './revenue-chart.component.scss'
})
export class RevenueChartComponent {

  selectedPeriod = '30D';

  periods: ChartPeriod[] = [
    { label: '7D', value: '7D' },
    { label: '30D', value: '30D' },
    { label: '90D', value: '90D' },
    { label: '1Y', value: '1Y' }
  ];

  chartData: Record<string, {
    revenue: string;
    growth: string;
    revenuePoints: string;
    orderPoints: string;
    labels: string[];
  }> = {
    '7D': {
      revenue: '₹1,84,250',
      growth: '+8.4%',
      revenuePoints: '0,125 100,105 200,115 300,75 400,90 500,45 600,55',
      orderPoints: '0,150 100,140 200,145 300,125 400,135 500,110 600,115',
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    },
    '30D': {
      revenue: '₹8,42,650',
      growth: '+12.8%',
      revenuePoints: '0,130 100,110 200,120 300,75 400,90 500,45 600,55',
      orderPoints: '0,155 100,145 200,150 300,125 400,135 500,105 600,115',
      labels: ['01 Dec', '05 Dec', '10 Dec', '15 Dec', '20 Dec', '25 Dec', '30 Dec']
    },
    '90D': {
      revenue: '₹24,68,900',
      growth: '+15.6%',
      revenuePoints: '0,145 100,125 200,105 300,115 400,75 500,65 600,35',
      orderPoints: '0,165 100,150 200,145 300,135 400,120 500,110 600,95',
      labels: ['Oct', 'Mid Oct', 'Nov', 'Mid Nov', 'Dec', 'Mid Dec', 'Today']
    },
    '1Y': {
      revenue: '₹96,42,500',
      growth: '+21.3%',
      revenuePoints: '0,155 100,140 200,125 300,105 400,115 500,65 600,30',
      orderPoints: '0,170 100,160 200,150 300,140 400,125 500,105 600,90',
      labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Dec']
    }
  };

  get currentData() {
    return this.chartData[this.selectedPeriod];
  }

  selectPeriod(period: string): void {
    this.selectedPeriod = period;
  }

}
