import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideBar } from "./pages/side-bar/side-bar";
import { PrimeNG } from 'primeng/config';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'MedicalStoreeeeeeee';
  constructor(private primeng: PrimeNG){
     this.primeng.ripple.set(true);
  }
}
                                                      