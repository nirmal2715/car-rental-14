import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  profilePopup = false
  constructor(private router: Router) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        if(this.profilePopup){
          this.profilePopup = !this.profilePopup
        }
        console.log('Route changed to:', event.urlAfterRedirects);
      }
    });
  }

  ngOnInit(): void {
  }
  toglePopup(){
    this.profilePopup = !this.profilePopup
  }
}
