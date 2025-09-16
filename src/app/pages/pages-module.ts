import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient,HttpClientModule } from '@angular/common/http';
import { Services } from './Services/services';
import { PagesRoutingModule } from './pages-routing-module';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

import { MedicineList } from './Medicines/medinice-list/medinice-list';




@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    PagesRoutingModule,
    ConfirmDialogModule,
    ToastModule
  ],
  providers: [ConfirmationService, MessageService]
})
export class PagesModule { }
