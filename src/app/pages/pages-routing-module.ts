import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Layout } from './layout/layout';
import { MedicineList } from './Medicines/medinice-list/medinice-list';
import { Dashboard } from './dashboard/dashboard';
import { Purchase } from './Transactions/purchase/purchase';
import { SupplierList } from './Supplier/supplier-list/supplier-list';
import { AddSupplier } from './Supplier/add-supplier/add-supplier';
import { Sales } from './Transactions/sales/sales';
import { LowStockAlerts } from '../Alert/low-stock-alerts/low-stock-alerts';
import { ExpiryAlerts } from '../Alert/expiry-alerts/expiry-alerts';
import { ViewTransactions } from './Transactions/view-transactions/view-transactions';
import { AddMedicines } from './Medicines/add-medicines/add-medicines';



const routes: Routes = [
  {
    path: '',
    component : Layout,
    children: [
      {path : '' , component : Dashboard},
      {path : 'dashboard' , component : Dashboard},
      {path : 'add-medicines' , component : AddMedicines},
      {path : 'medicine-list' , component : MedicineList},
      { path: 'add-supplier', component: AddSupplier },
      { path: 'supplier-list', component: SupplierList },
       {path : 'purchase' ,   component : Purchase},
      { path: 'sales', component: Sales },
      {path: 'view-transactions', component:ViewTransactions},
      { path: 'expiry-alerts', component: ExpiryAlerts },
      { path: 'low-stock-alerts', component: LowStockAlerts },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PagesRoutingModule { }
