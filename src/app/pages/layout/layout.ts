import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Header } from '../header/header';
import { SideBar } from "../side-bar/side-bar";

@Component({
  selector: 'app-layout',
  imports: [RouterModule, Header, SideBar],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {

}
