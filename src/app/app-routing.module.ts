import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { EmailVerificationComponent } from './pages/email-verification/email-verification.component';
import { PostfeedComponent } from './pages/postfeed/postfeed.component';
import { CreatePostComponent } from './tools/create-post/create-post.component';

const routes: Routes = [
  {path:"", component:HomeComponent},
  {path:"*", component:HomeComponent},
  {path:"emailVerify", component:EmailVerificationComponent},
  {path:"postFeed", component:PostfeedComponent},
  {path:"createPost", component: CreatePostComponent},
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
