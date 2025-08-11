import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LogInComponent } from './log-in/log-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { ForgetPasswordComponent } from './forget-password/forget-password.component';
import { OtpVeryComponent } from './otp-very/otp-very.component';
import { CreatePasswordComponent } from './create-password/create-password.component';
import { NgOtpInputModule } from 'ng-otp-input';
import { HeaderComponent } from './shared/components/header/header.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { HomeComponent } from './home/home.component';
import { CardsComponent } from './shared/components/cards/cards.component';
import { VehicleListingComponent } from './vehicle-listing/vehicle-listing.component';
import { SelectedCarDetailsComponent } from './selected-car-details/selected-car-details.component';
import { BookCarComponent } from './book-car/book-car.component';
import { HistoryComponent } from './history/history.component';
import { ContacUsComponent } from './contac-us/contac-us.component';
import { FvrtComponent } from './fvrt/fvrt.component';
import { ProfileComponent } from './profile/profile.component';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    LogInComponent,
    SignUpComponent,
    ForgetPasswordComponent,
    OtpVeryComponent,
    CreatePasswordComponent,
    HeaderComponent,
    FooterComponent,
    HomeComponent,
    CardsComponent,
    VehicleListingComponent,
    SelectedCarDetailsComponent,
    BookCarComponent,
    HistoryComponent,
    ContacUsComponent,
    FvrtComponent,
    ProfileComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgOtpInputModule,
    CommonModule,FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
