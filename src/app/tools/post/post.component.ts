import { Component, Input, OnInit } from '@angular/core';
import { Data } from 'src/app/pages/postfeed/postfeed.component';
import { FirebaseTSFirestore } from 'firebasets/firebasetsFirestore/firebaseTSFirestore';
import { MatDialog } from '@angular/material/dialog';
import { ReplyComponent } from '../reply/reply.component';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {

  @Input() postData: Data | undefined; 

  username: string | undefined;
  desc: string | undefined;
  isFavorite: boolean = false

  constructor(private fstore: FirebaseTSFirestore, private diag: MatDialog) {}
  
  ngOnInit(): void {
    this.getUserInfor();
  }

  getUserInfor() {
    if (this.postData) {
      this.fstore.getDocument({
        path: ["Users", this.postData.user], // Removed optional chaining
        onComplete: (result) => {
          let userData = result.data();
          if (userData) { // Check if userData exists
            this.username = userData['username'];
            this.desc = userData['description'];
          }
        }
      });
    }
  }

  toggleFavorite() {
    this.isFavorite = !this.isFavorite;
  }

  goToReply(){
    this.diag.open(ReplyComponent, {data: this.postData?.post_id});
  }



}
