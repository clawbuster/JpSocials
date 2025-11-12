import { Component } from '@angular/core';
import { AuthenticatorComponent } from '../../tools/authenticator/authenticator.component';
import { MatBottomSheet } from '@angular/material/bottom-sheet';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  constructor(private loginSheet:MatBottomSheet){}


  getAuth(){
    console.log("pressed");
    this.loginSheet.open(AuthenticatorComponent);
  }

}
