
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Order {
  orderId: string;
  customer: string;
  initials: string;
  email: string;
  product: string;
  date: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Cancelled';
  avatarClass: string;
}

@Component({
  selector: 'app-recent-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-orders.component.html',
  styleUrl: './recent-orders.component.scss'
})
export class RecentOrdersComponent {

  selectedFilter = 'All Orders';

  filters = ['All Orders', 'Completed', 'Pending', 'Cancelled'];

  orders: Order[] = [
    {
      orderId: '#ORD-7841',
      customer: 'Aarav Sharma',
      initials: 'AS',
      email: 'aarav.sharma@example.com',
      product: 'Wireless Headphones',
      date: '14 Dec 2026',
      amount: '₹12,499',
      status: 'Completed',
      avatarClass: 'blue'
    },
    {
      orderId: '#ORD-7840',
      customer: 'Priya Verma',
      initials: 'PV',
      email: 'priya.verma@example.com',
      product: 'Smart Watch Pro',
      date: '13 Dec 2026',
      amount: '₹8,999',
      status: 'Pending',
      avatarClass: 'purple'
    },
    {
      orderId: '#ORD-7839',
      customer: 'Rohan Mehta',
      initials: 'RM',
      email: 'rohan.mehta@example.com',
      product: 'Running Shoes',
      date: '13 Dec 2026',
      amount: '₹4,500',
      status: 'Completed',
      avatarClass: 'green'
    },
    {
      orderId: '#ORD-7838',
      customer: 'Ananya Gupta',
      initials: 'AG',
      email: 'ananya.gupta@example.com',
      product: 'Skin Care Kit',
      date: '12 Dec 2026',
      amount: '₹2,750',
      status: 'Cancelled',
      avatarClass: 'orange'
    },
    {
      orderId: '#ORD-7837',
      customer: 'Kabir Singh',
      initials: 'KS',
      email: 'kabir.singh@example.com',
      product: 'Bluetooth Speaker',
      date: '12 Dec 2026',
      amount: '₹3,299',
      status: 'Completed',
      avatarClass: 'cyan'
    }
  ];

  get filteredOrders(): Order[] {
    if (this.selectedFilter === 'All Orders') {
      return this.orders;
    }

    return this.orders.filter(
      order => order.status === this.selectedFilter
    );
  }

  changeFilter(filter: string): void {
    this.selectedFilter = filter;
  }

  viewAllOrders(): void {
    console.log('View all orders requested');
  }

}
