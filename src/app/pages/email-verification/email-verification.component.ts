import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';

@Component({
  selector: 'app-email-verification',
  templateUrl: './email-verification.component.html',
  styleUrl: './email-verification.component.css'
})
export class EmailVerificationComponent {

  constructor(private fireAuth:FirebaseTSAuth, private router:Router){}

  ngOnInit(): void {
    if(this.fireAuth.isSignedIn() && !this.fireAuth.isEmailVerified()){
      this.fireAuth.sendVerificationEmail();
    }else{
      this.router.navigate([""]);
    }
  }

  Resend(){
    this.fireAuth.sendVerificationEmail();
  }

}
