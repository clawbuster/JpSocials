import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FirebaseTSFirestore, Limit, OrderBy } from 'firebasets/firebasetsFirestore/firebaseTSFirestore';
import { CreatePostComponent } from 'src/app/tools/create-post/create-post.component';

@Component({
  selector: 'app-postfeed',
  templateUrl: './postfeed.component.html',
  styleUrl: './postfeed.component.css'
})
export class PostfeedComponent implements OnInit {

  PostsArr: Data[] = []; // Initialize as an empty array


  constructor(private diag: MatDialog, private fstore:FirebaseTSFirestore){}


  ngOnInit(): void {
    this.getPosts();
  }

  

  addPost(){
    this.diag.open(CreatePostComponent)
  }


  getPosts(){
    this.fstore.getCollection({
      path: ["ContentPost"],
      where: [
        new OrderBy("time_stamp", "desc"),
        new Limit(10)
      ],
      onComplete:(result)=>{
        result.docs.forEach((doc)=>{
          let interDoc = <Data>doc.data();
          interDoc.post_id = doc.id;
          this.PostsArr?.push(interDoc);
        })
      },
      onFail:(err)=>{
        alert(err);
      }

    })
  }


}

export interface Data{
  comment: string;
  time_stamp: string;
  user: string;
  image_url: string;
  post_id:string;
}
