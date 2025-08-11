import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LogInComponent } from './log-in/log-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { HomeComponent } from './home/home.component';
import { OtpVeryComponent } from './otp-very/otp-very.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { CreatePasswordComponent } from './create-password/create-password.component';
import { VehicleListingComponent } from './vehicle-listing/vehicle-listing.component';
import { ProfileComponent } from './profile/profile.component';
import { HistoryComponent } from './history/history.component';
import { FvrtComponent } from './fvrt/fvrt.component';
import { ContacUsComponent } from './contac-us/contac-us.component';
import { BookCarComponent } from './book-car/book-car.component';
import { SelectedCarDetailsComponent } from './selected-car-details/selected-car-details.component';

const routes: Routes = [
  {path:"",component:LogInComponent,data:{headerFoter:false}},
  {path:"sign-up",component:SignUpComponent,data:{headerFoter:false}},

  {path:"home",component:HomeComponent,data:{headerFoter:true}},
  {path:"vehicle-listing",component:VehicleListingComponent,data:{headerFoter:true}},

  {path:"profile",component:ProfileComponent,data:{headerFoter:true}},

  {path:"histroy",component:HistoryComponent,data:{headerFoter:true}},
  {path:"fvrt",component:FvrtComponent,data:{headerFoter:true}},
  {path:"contact-us",component:ContacUsComponent,data:{headerFoter:true}},
  {path:"book-car",component:BookCarComponent,data:{headerFoter:true}},
  {path:"selected-car/:id",component:SelectedCarDetailsComponent,data:{headerFoter:true}},






  {path:"otp-verify",component:OtpVeryComponent,data:{headerFoter:false}},

  {path:"reset-password",component:ForgetPasswordComponent,data:{headerFoter:false}},
  {path:"set-new-passowrd",component:CreatePasswordComponent,data:{headerFoter:false}},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
