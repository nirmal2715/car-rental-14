import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-otp-very',
  templateUrl: './otp-very.component.html',
  styleUrls: ['./otp-very.component.css']
})
export class OtpVeryComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }
  onOtpChange(val:any){
console.log(val);

  }
}
