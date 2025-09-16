import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

interface MenuItem {
  label: string;
  route?: string;
  children?: MenuItem[];
}
@Component({
  selector: 'app-side-bar',
  imports: [RouterModule, CommonModule],
  templateUrl: './side-bar.html',
  styleUrl: './side-bar.css'
})
export class SideBar {
   menu: MenuItem[] = [
    { label: 'Dashboard', route: '/pages/dashboard' },
    {
      label: 'Medicine',
      children: [
        { label: 'Add Medicine', route: '/pages/add-medicines' },
        { label: 'Medicine List', route: '/pages/medicine-list' }
      ]
    },
    {
      label: 'Supplier',
      children: [
        { label: 'Add Supplier', route: '/pages/add-supplier' },
        { label: 'Supplier List', route: '/pages/supplier-list' }
      ]
    },
    { label: 'Purchase', route: '/pages/purchase' },
    { label: 'Sale', route: '/pages/sales' },
    { label: 'View Transactions', route: '/pages/view-transactions' },
    {
      label: 'Alert List',
      children: [
        { label: 'Expiry List', route: '/pages/expiry-alerts' },
        { label: 'Low Stock List', route: '/pages/low-stock-alerts' }
      ]
    }
  ];
  openedMenu: MenuItem | null = null;

  toggleMenu(item: MenuItem) {
    this.openedMenu = this.openedMenu === item ? null : item;
  }
  constructor(private router: Router) {}

  logout() {
    sessionStorage.removeItem('token');
    this.router.navigate(['/auth/login']);
}

}
