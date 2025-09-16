import { Component } from '@angular/core';
import { SupplierList } from '../supplier-list/supplier-list';
import { SupplierModel } from '../../../Models/supplier';
import { Router } from '@angular/router';
import { Services } from '../../Services/services';
import { NgForm,FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-supplier',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-supplier.html',
  styleUrl: './add-supplier.css'
})
export class AddSupplier {
supplier: SupplierModel = new SupplierModel();
  constructor(private service: Services,private router: Router) {}
  msg='';
  errmsg='';
  login() {
    try {
      this.service.PostMethod('/EnterSupplier', this.supplier).subscribe((res => {
        console.log(res)
        if(res.status =='ok'){
          this.msg=res.message;
        }
        else{
          this.errmsg=res.message;
        }
      }))
    } catch (error: any) {
      alert('Error')
    }
  }

}

