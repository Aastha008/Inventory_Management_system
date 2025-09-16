import { Component } from '@angular/core';
import { Services } from '../Services/services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
  constructor(private service:Services,private router:Router) {}
  count=0;
  count1=0;
  count2=0;
   count3=0;
    count4=0;
  msg= '';
  ngOnInit(): void {
    this.MedCount();
    this.SupCount();
    this.TransCount();
    this.SaleCount();
    this.PurchaseCount();
    
  }
  MedCount() {
  this.service.GetMethod('/GetMedCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count = res.result;
      console.log(this.count);
      if(res.status =='ok'){
          this.msg=res.message;
          //this.router.navigate(['pages/medicine-list']);
        }
       else{
        this.msg=res.message;
       }
    }
  );
}
  MedDisplay() {
  this.service.GetMethod('/GetMedCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count = res.result;
      console.log(this.count);
      if(res.status =='ok'){
          this.msg=res.message;
          this.router.navigate(['pages/medicine-list']);
        }
       else{
        this.msg=res.message;
       }
    }
  );
}
TransDisplay() {
  this.service.GetMethod('/GetTransactionCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count = res.result;
      console.log(this.count);
      if(res.status =='ok'){
          this.msg=res.message;
          this.router.navigate(['pages/view-transactions']);
        }
       else{
        this.msg=res.message;
       }
    }
  );
}
SupDisplay() {
  this.service.GetMethod('/GetSupCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count = res.result;
      console.log(this.count);
      if(res.status =='ok'){
          this.msg=res.message;
          this.router.navigate(['pages/supplier-list']);
        }
       else{
        this.msg=res.message;
       }
    }
  );
}
SupCount() {
  this.service.GetMethod('/GetSupCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count1 = res.result;
      console.log(this.count1);
      if(res.status =='ok'){
          this.msg=res.message;
        }
       else{
        this.msg=res.message;
       }
    }
  );
}
TransCount() {
  this.service.GetMethod('/GetTransactionCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count2 = res.result;
      console.log(this.count2);
      if(res.status =='ok'){
          this.msg=res.message;
        }
       else{
        this.msg=res.message;
       }
    }
  );
}
SaleCount() {
  this.service.GetMethod('/SaleCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count3 = res.result;
      console.log(this.count2);
      if(res.status =='ok'){
          this.msg=res.message;
        }
       else{
        this.msg=res.message;
       }
    }
  );
}
PurchaseCount() {
  this.service.GetMethod('/PurchaseCount').subscribe(
    (res: any) => {
      console.log(res);
      this.count4 = res.result;
      console.log(this.count2);
      if(res.status =='ok'){
          this.msg=res.message;
        
        }
       else{
        this.msg=res.message;
       }
    }
  );
}


}
