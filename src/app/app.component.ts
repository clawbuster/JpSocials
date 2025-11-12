import { Component } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { Router } from '@angular/router';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { FirebaseTSFirestore } from 'firebasets/firebasetsFirestore/firebaseTSFirestore';
import { AuthenticatorComponent } from './tools/authenticator/authenticator.component';
import { PostfeedComponent } from './pages/postfeed/postfeed.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'jpSocial';

  isLogIn:boolean = false;
  hasProfile:boolean = false;
  static userDocument: UserDocument | null = null;

  

  constructor(private loginSheet: MatBottomSheet, private router: Router, private firebaseAuth:FirebaseTSAuth, private fstore:FirebaseTSFirestore) {
    this.firebaseAuth.listenToSignInStateChanges(
      (user) => {
        this.firebaseAuth.checkSignInState({
          whenSignedIn:(user)=>{
            this.isLogIn = true;
          },
          whenSignedOut:(user)=>{
            AppComponent.userDocument = null;
            this.isLogIn = false;
          },
          whenSignedInAndEmailNotVerified:(user)=>{
            router.navigate(["emailVerify"]);

          },
          whenSignedInAndEmailVerified: (user)=>{
            this.getUserProfile();
          },
          whenChanged:()=>{
            
          }

        })
      }
    );
  }

  getAuth() {
    this.loginSheet.open(AuthenticatorComponent);
  }

  clickLogOut() {
    this.firebaseAuth.signOut();
  }

  isLoggedIn() {
    return this.firebaseAuth.isSignedIn();
  }



  public static getUserDoc(){
    return AppComponent.userDocument;
  }

  getUserName(){
    try{
      return AppComponent.userDocument?.username || "Unknown";
    }catch(err){
      console.log(err);
      return;
    }
    
  }

  getUserProfile(){
    const user = this.firebaseAuth.getAuth().currentUser;
    if(user){
      this.fstore.listenToDocument({
        name: "Get Information back",
        path: ["Users", user.uid],
        onUpdate:(result)=>{
          this.hasProfile = result.exists;
          AppComponent.userDocument = <UserDocument>result.data();
          AppComponent.userDocument.userId = user.uid;
          if(this.hasProfile){
            this.router.navigate(["postFeed"]);
          }
        }
      })
    }else{
      alert("no user has signed in")
    }
    
  }

  
}


export interface UserDocument{
  username:string;
  description:string;
  userId:string;
}
