import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgFor, NgForOf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MedicineModel } from '../../../Models/medicine';
import { Services } from '../../Services/services';
import { Router } from '@angular/router';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';


@Component({
  selector: 'app-add-medicine',
  imports: [CommonModule, FormsModule,ToastModule,ButtonModule],
  templateUrl: './add-medicines.html',
  styleUrl: './add-medicines.css',
  providers:[MessageService]
})
export class AddMedicines {

  medicine:MedicineModel = new MedicineModel();
    constructor(private service:Services, private router: Router, private Messageservice: MessageService ){}

  showSuccess() {
    this.Messageservice.add({
      severity: 'success',
      summary: 'Success',
      detail: 'Medicine added successfully'
    });
  }
    msg='';
   errmsg='';
    addmedicine(){
      try
      {
      this.service.PostMethod('/EnterMedicine',this.medicine).subscribe((res=>{
        console.log(res);
        
        if(res.status=='ok'){
          this.msg=res.message;
        }
        else{
          this.errmsg=res.message;
        }
      }))
      }
      catch (error: any){
        alert ('error')
        
      }
    }
    
}