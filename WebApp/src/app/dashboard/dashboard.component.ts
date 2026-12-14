import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { TopbarComponent } from './components/topbar/topbar.component';
import { DashboardFiltersComponent } from './components/dashboard-filters/dashboard-filters.component';
import { StatCardComponent } from './components/stat-card/stat-card.component';
import { RevenueChartComponent } from './components/revenue-chart/revenue-chart.component';
import { CategorySalesComponent } from './components/category-sales/category-sales.component';
import { RecentOrdersComponent } from './components/recent-orders/recent-orders.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SidebarComponent,
    TopbarComponent,
    DashboardFiltersComponent,
    StatCardComponent,
    RevenueChartComponent,
    CategorySalesComponent,
    RecentOrdersComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

  selectedDateRange = '30';

  onDateRangeChange(value: string): void {
    this.selectedDateRange = value;
  }

  statCards = [
  {
    title: 'Total Revenue',
    value: '₹8,42,650',
    change: '+12.8%',
    description: 'vs previous period',
    icon: '₹',
    trend: 'up' as const,
    iconClass: 'blue'
  },
  {
    title: 'Total Orders',
    value: '1,284',
    change: '+8.2%',
    description: 'vs previous period',
    icon: '▤',
    trend: 'up' as const,
    iconClass: 'green'
  },
  {
    title: 'Total Customers',
    value: '856',
    change: '+5.4%',
    description: 'vs previous period',
    icon: '♙',
    trend: 'up' as const,
    iconClass: 'purple'
  },
  {
    title: 'Total Products',
    value: '248',
    change: '-2.1%',
    description: 'vs previous period',
    icon: '◇',
    trend: 'down' as const,
    iconClass: 'orange'
  }
];

}
