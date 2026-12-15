
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Category {
  name: string;
  revenue: string;
  percentage: number;
  colorClass: string;
  orders: number;
}

@Component({
  selector: 'app-category-sales',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-sales.component.html',
  styleUrl: './category-sales.component.scss'
})
export class CategorySalesComponent {

  categories: Category[] = [
    {
      name: 'Electronics',
      revenue: '₹3,24,500',
      percentage: 38.5,
      colorClass: 'blue',
      orders: 428
    },
    {
      name: 'Fashion',
      revenue: '₹2,18,750',
      percentage: 26,
      colorClass: 'purple',
      orders: 356
    },
    {
      name: 'Home & Living',
      revenue: '₹1,65,400',
      percentage: 19.6,
      colorClass: 'green',
      orders: 245
    },
    {
      name: 'Beauty',
      revenue: '₹92,000',
      percentage: 10.9,
      colorClass: 'orange',
      orders: 156
    },
    {
      name: 'Others',
      revenue: '₹42,000',
      percentage: 5,
      colorClass: 'cyan',
      orders: 99
    }
  ];

  selectedView: 'revenue' | 'orders' = 'revenue';

  get totalRevenue(): string {
    return '₹8,42,650';
  }

  changeView(view: 'revenue' | 'orders'): void {
    this.selectedView = view;
  }

}
