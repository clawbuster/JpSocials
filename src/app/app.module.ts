import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FirebaseTSApp } from 'firebasets/firebasetsApp/firebaseTSApp';
import { FirebaseTSAuth } from 'firebasets/firebasetsAuth/firebaseTSAuth';
import { FirebaseTSFirestore } from 'firebasets/firebasetsFirestore/firebaseTSFirestore'; 
import { FirebaseTSStorage } from 'firebasets/firebasetsStorage/firebaseTSStorage';
import { environment } from '../environments/environment';
import { HomeComponent } from './pages/home/home.component';
import { AuthenticatorComponent } from './tools/authenticator/authenticator.component';
import { MatBottomSheetModule } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardHeader, MatCardTitle, MatCardContent, MatCardImage, MatCardSubtitle } from '@angular/material/card';
import { EmailVerificationComponent } from './pages/email-verification/email-verification.component';
import { ProfileComponent } from './tools/profile/profile.component';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { PostfeedComponent } from './pages/postfeed/postfeed.component';
import { CreatePostComponent } from './tools/create-post/create-post.component';
import { PostComponent } from './tools/post/post.component';
import { ReplyComponent } from './tools/reply/reply.component';


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AuthenticatorComponent,
    EmailVerificationComponent,
    ProfileComponent,
    PostfeedComponent,
    CreatePostComponent,
    PostComponent,
    ReplyComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatBottomSheetModule,
    MatButtonModule,
    MatCard,
    MatCardActions,
    MatCardHeader,
    MatCardTitle,
    MatCardImage,
    MatCardContent,
    MatIconModule, 
    MatDialogModule,
    MatCardSubtitle
  ],
  providers: [
    provideAnimationsAsync(),
    FirebaseTSAuth,
    FirebaseTSFirestore,
    FirebaseTSStorage
  ],
  bootstrap: [AppComponent]
})
export class AppModule { 

  constructor(){
    FirebaseTSApp.init(environment.firebaseConfig);
  }
}
