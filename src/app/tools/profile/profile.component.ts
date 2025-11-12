import { Component, Input } from '@angular/core';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { FirebaseTSFirestore } from 'firebasets/firebasetsFirestore/firebaseTSFirestore'; 

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {

  @Input() show:boolean | undefined;

  constructor(private auth:FirebaseTSAuth, private fstore:FirebaseTSFirestore){};

  create(uname: HTMLInputElement, desc: HTMLTextAreaElement) {
    let name = uname.value;
    let des = desc.value;
  
    const user = this.auth.getAuth().currentUser;
    if (user != null) {
      this.fstore.create({
        path: ["Users", user.uid],
        data: { "username": name, "description": des },
        onComplete: () => {
          alert("Information saved!");
          uname.value = "";
          desc.value = "";
        },
        onFail: (err) => {
          alert(err);
        }
      });
    } else {
      alert("No user is currently signed in.");
    }
  }
  

}
