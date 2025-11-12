import { Component } from '@angular/core';
import { FirebaseTSFirestore } from 'firebasets/firebasetsFirestore/firebaseTSFirestore';
import { FirebaseTSStorage} from 'firebasets/firebasetsStorage/firebaseTSStorage';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { FirebaseTSApp } from 'firebasets/firebasetsApp/firebaseTSApp';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-create-post',
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.css'
})
export class CreatePostComponent {

  selectedFile:File | undefined;

  constructor(private storage:FirebaseTSStorage, private auth:FirebaseTSAuth, private fstore:FirebaseTSFirestore, private diag:MatDialogRef<CreatePostComponent>){}

  photoSelected(selected: HTMLInputElement){

    if(selected.files==null) return;
    this.selectedFile = selected.files[0];
    let fileReader = new FileReader;
    fileReader.readAsDataURL(this.selectedFile);
    fileReader.addEventListener("loadend", ()=>{
      
      let img_url = fileReader.result?.toString();
      if(img_url){
        let imgCaster = <HTMLImageElement>document.getElementById("post-preview-image");
        imgCaster.src = img_url;
      }
      
    })
    
  }

  createPost(content:HTMLTextAreaElement){
    let comment = content.value;
    if(comment.length <= 0) return;
    if(this.selectedFile){
      this.uploadImage(comment);
    }else{
      this.uploadPost(comment);
    }
    
  }

  uploadImage(comment:string){
    let uid = this.fstore.genDocId();
    this.storage.upload({
      uploadName: "Post Image upload",
      path: ['Post', uid, 'image'],
      data:{
        data: this.selectedFile
      },
      onComplete:(downloadUrl)=>{
        this.fstore.create({
          path: ['ContentPost', uid],
          data:{
            user: this.auth.getAuth().currentUser?.uid,
            comment: comment,
            image_url: downloadUrl,
            time_stamp: FirebaseTSApp.getFirestoreTimestamp(),
          },
          onComplete:()=>{
            this.diag.close();
          }
        })
      }
    })
  }



  uploadPost(comment:string){
    this.fstore.create({
      path: ['ContentPost'],
      data:{
        user: this.auth.getAuth().currentUser?.uid,
        comment: comment,
        time_stamp: FirebaseTSApp.getFirestoreTimestamp(),
      },
      onComplete:()=>{
        this.diag.close();
      }
    })
  }

}
