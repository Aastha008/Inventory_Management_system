/*import { Component, OnInit } from '@angular/core';
import { SaleModel } from '../../../Models/sales';

import { Services } from '../../Services/services';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './sales.html',
  styleUrl: './sales.css'
})
export class Sales implements OnInit {
  sale: SaleModel = new SaleModel();
  medicines: any[] = [];
   purchases: any[] = [];
  selectedPurchase: any = null;

  constructor(private service: Services, private router: Router) {}

  ngOnInit() {
    this.service.GetMethod('/GetMedicineList').subscribe((res: any) => {
      if (res.status === 'ok') {
        this.medicines = res.result;
      }
    });
    this.service.GetMethod('/GetPurchaseList').subscribe((res: any) => {
      if (res.status === 'ok') {
        this.purchases = res.result;
      }
    });
  }
  

  onMedicineChange() {
    this.selectedPurchase = this.purchases.find(p => p.medid === this.sale.medid);

    if (this.selectedPurchase) {
      this.sale.saleprice = this.selectedPurchase.purchaseprice;
    }
  }

  addSale() {
    try {
      this.service.PostMethod('/EnterSalesData', this.sale).subscribe((res: any) => {
        if (res.status == 'ok') {
          alert('Purchase successful');
        }
      });
    } catch (error: any) {
      alert('Error');
    }
  }
}




import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SaleModel } from '../../../Models/sales';
import { Services } from '../../Services/services';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sales',
  imports: [CommonModule, FormsModule],
  templateUrl: './sales.html',
  styleUrl: './sales.css'
})
export class Sales {
sale: SaleModel = new SaleModel();
MedicineList : any[] = [];
  Medicine: any;
  constructor(private service: Services,private router: Router) {}

  ngOnInit() {
    this.service.GetMethod('/GetPurchaseList').subscribe((res) => {
    this.MedicineList = res;
  });
}


  addSale() {

    const selected = this.MedicineList.find(m => m.purchaseid == this.sale.purchaseid);
  if (!selected) {
    alert('Please select a valid medicine');
    return;
  }
  this.sale.medid = selected.medid;
  try {

      this.service.PostMethod('/EnterSalesData', this.sale).subscribe((res => {
        console.log(res)
        if(res.status =='ok'){
          alert('Sales successfull')
        }
      }))
    } catch (error: any) {
      alert('res.message')
    }
  }
}  */


  import { Component, OnInit } from '@angular/core';
import { Services } from '../../Services/services';
import { SaleModel } from '../../../Models/sales';
import { NgFor,CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sales',
  imports:[FormsModule,CommonModule],
  templateUrl: './sales.html',
  styleUrls: ['./sales.css']
})
export class Sales implements OnInit {
  PurchaseListList: any[] = [];
  sale: SaleModel = new SaleModel();
  constructor(private service: Services) {}
  purchase: any[] = [];

  ngOnInit() {
    this.GetPurchase();
    this.sale = new SaleModel();

  }

  GetPurchase() {
    this.service.GetMethod('/GetPurchaseList').subscribe((res: any) => {
      if (res.status === 'ok') {
        this.purchase = res.result;
        console.log('Medicines:', this.purchase);  }
    });
  }
  msg='';
  errmsg='';
  addSale() {
    debugger
  console.log("Purchase object:", this.sale);
  this.service.PostMethod('/EnterSalesData', this.sale).subscribe((res: any) => {
    console.log(res);
    if (res.status === 'ok') {
      this.msg=res.message;
    } else {
     this.errmsg=res.message;
    }

  });
}

}