import { Component } from '@angular/core';
import { Services } from '../../Services/services';
import { Router } from '@angular/router';
import { NgFor,CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-view-transactions',
  imports: [CommonModule, FormsModule],
  templateUrl: './view-transactions.html',
  styleUrl: './view-transactions.css'
})
export class ViewTransactions {
constructor(private service: Services,private router: Router) {}
  ngOnInit(): void {
    this.GetList()
}
SaleList: any[] = [];
PurchaseList: any[] = [];
  GetList() {
  this.service.GetMethod('/ViewTransactions').subscribe(
    (res: any) => {
      console.log(res);
      this.SaleList = res.result;
      this.PurchaseList = res.result1;
    },
    (err) => {
      console.error('Error:', err);
      alert('Failed to fetch medicine list');
    }
  );
}
}