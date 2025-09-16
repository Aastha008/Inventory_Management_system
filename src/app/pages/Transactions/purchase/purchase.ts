import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Services } from '../../Services/services';
import { PurchaseModel } from '../../../Models/purchase';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-purchase',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './purchase.html',
  styleUrls: ['./purchase.css']
})
export class Purchase implements OnInit {
  purchase: PurchaseModel = new PurchaseModel();

  medicines: any[] = [];
  suppliers: any[] = [];

  constructor(private service: Services) {}

  ngOnInit(): void {
    this.loadMedicines();
    this.loadSuppliers();
    this.purchase = new PurchaseModel();
  }

  loadMedicines() {
    this.service.GetMethod('/GetMedicineList').subscribe((res: any) => {
      if (res.status === 'ok') {
        this.medicines = res.result;
        console.log('Medicines:', this.medicines);  // make sure the result has medid & medname
      }
    });
  }

  loadSuppliers() {
    this.service.GetMethod('/GetSupplierList').subscribe((res: any) => {
      if (res.status === 'ok') {
        this.suppliers = res.result; 
        console.log('Suppliers:', this.suppliers);// should have supid & supname
      }
    });
  }
  msg='';
  errmsg='';
  addpurchase() {
  console.log("Purchase object:", this.purchase); 
  const selectedMedicine = this.medicines.find(m => m.MEDID == Number(this.purchase.medid));
this.purchase.medname = selectedMedicine ? selectedMedicine.MEDNAME : '';

const selectedMedicine1 = this.suppliers.find(m => m.SUPID == Number(this.purchase.supid));
this.purchase.supname = selectedMedicine1 ? selectedMedicine1.SUPNAME : '';
  this.service.PostMethod('/PurchaseMedicine', this.purchase).subscribe((res: any) => {
    console.log(res);
    if (res.status === 'ok') {
      this.msg=res.message;
    } else {
      this.errmsg=res.message;
    }

  });
}

}
