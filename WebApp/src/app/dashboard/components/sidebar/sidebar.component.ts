
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface NavigationItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  mainNavigation: NavigationItem[] = [
    { label: 'Overview', icon: '◫', route: '/' },
    { label: 'Analytics', icon: '▥', route: '/analytics' },
    { label: 'Orders', icon: '▤', route: '/orders' },
    { label: 'Products', icon: '◇', route: '/products' },
    { label: 'Customers', icon: '♙', route: '/customers' }
  ];

  generalNavigation: NavigationItem[] = [
    { label: 'Settings', icon: '⚙', route: '/settings' },
    { label: 'Help & Support', icon: '?', route: '/help' }
  ];

}
