import { Component } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';

@Component({
  selector: 'app-authenticator',
  templateUrl: './authenticator.component.html',
  styleUrl: './authenticator.component.css'
})
export class AuthenticatorComponent {

  constructor(private firebaseAuth: FirebaseTSAuth, private sheet:MatBottomSheet){}
  

  resetView:boolean = false;
  loginView:boolean = true;
  signView:boolean = false;

  onReset(){
    this.resetView = true;
    this.loginView = false;
    this.signView= false;
  }

  onSign(){
    this.resetView = false;
    this.loginView = false;
    this.signView= true;
  }

  onLogin(){
    this.resetView = false;
    this.loginView = true;
    this.signView= false;
  }

  getCurrentState(){
    if(this.resetView){
      return "Change Password";
    }else if(this.loginView){
      return "Login";
    }else{
      return "Register!";
    }
  }

  register(registerEmail:HTMLInputElement, registerPass:HTMLInputElement, registerPassConfirm:HTMLInputElement){
    let email = registerEmail.value;
    let pass = registerPass.value;
    let cPass = registerPassConfirm.value;
    if(email!=null && pass!=null && cPass!=null &&(pass==cPass)){
      this.firebaseAuth.createAccountWith(
        {"email":email,
          "password": pass,
          "onComplete": ()=>{
            alert("You have registered!");
            this.sheet.dismiss();
            registerEmail.value = "";
            registerPass.value = "";
            registerPassConfirm.value = "";
          },
          "onFail": ()=>{
            alert("Couldn't register");
          },
        }
      )
    }
  }

  login(loginEmail:HTMLInputElement, loginPass:HTMLInputElement){
    let email = loginEmail.value;
    let pass = loginPass.value;

    if(email != null && pass.length > 6){
      this.firebaseAuth.signInWith({
        email: email,
        password: pass,
        onComplete: ()=>{
          alert("You logged in");
          this.sheet.dismiss();
        },
        onFail: (err)=>{
          alert(err);
        }
      })
    }
  }

  reset(resetEmail:HTMLInputElement){
    let email = resetEmail.value;
    this.firebaseAuth.sendPasswordResetEmail({
      email: email,
      onComplete: ()=>{
        alert("Password changed!")
        this.sheet.dismiss();
      },
    })
  }

}
