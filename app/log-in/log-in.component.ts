import { Component, OnInit } from '@angular/core';

import{enumSturc, helpingmethods, loginData, xyz} from '../shared/models/dataType'
import { from } from 'rxjs';
@Component({
  selector: 'app-log-in',
  templateUrl: './log-in.component.html',
  styleUrls: ['./log-in.component.css']
})
export class LogInComponent implements OnInit {
loginformdata:loginData = new loginData()
  constructor(private setergeter:helpingmethods) {
// this.setergeter.value = 'heiufhweijjhweijhfijdsh'
console.log(this.loginformdata);


   }

  ngOnInit(): void {
  }
  showFormData(){
    console.log(this.loginformdata);
    
  }
}
