import { Component, Inject, Injectable, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FirebaseTSFirestore, OrderBy } from 'firebasets/firebasetsFirestore/firebaseTSFirestore';
import { FirebaseTSApp } from 'firebasets/firebasetsApp/firebaseTSApp';
import { AppComponent } from 'src/app/app.component';

@Component({
  selector: 'app-reply',
  templateUrl: './reply.component.html',
  styleUrl: './reply.component.css'
})
export class ReplyComponent implements OnInit{

  comments: comment[] = [];

  constructor(@Inject(MAT_DIALOG_DATA) private post_id:string, private fstore:FirebaseTSFirestore){}

  ngOnInit(): void {
    this.getComment();
  }

  sendComment(commentInput:HTMLInputElement){
    if(commentInput.value.length<=0) return;
    this.fstore.create({
      path: ["ContentPost", this.post_id, "PostComments"],
      data:{
        "comment" : commentInput.value,
        "userId" : AppComponent.userDocument?.userId,
        "userName" : AppComponent.userDocument?.username,
        "time_stamp": FirebaseTSApp.getFirestoreTimestamp(),
      },
      onComplete:()=>{
        commentInput.value = "";
      },
      onFail:()=>{}
    })
  }

  getComment(){
    this.fstore.listenToCollection({
      name: "Retrieving comments",
      path: ["ContentPost", this.post_id, "PostComments"],
      where: [new OrderBy("time_stamp", "desc")],
      onUpdate: (result)=>{
        result.docChanges().forEach((PostDoc)=>{
          if(PostDoc.type=="added"){
            this.comments.unshift(<comment>PostDoc.doc.data());
          }
        })
      }
    })
  }

}

export interface comment{
  comment:string;
  userId:string;
  userName:string;
  time_stamp: firebase.default.firestore.Timestamp;
}
