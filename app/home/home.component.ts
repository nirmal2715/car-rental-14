import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DataSheringService } from '../shared/services/data-shering.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  activeSection = ''
  cradDataArray:any = []

  constructor(private activatedRoute: ActivatedRoute,private dataSer:DataSheringService) { 
    this.cradDataArray = this.dataSer.cradDataArray
  }

  ngOnInit(): void {
    this.activeSection = this.activatedRoute.snapshot.routeConfig?.path || '';
    console.log(this.activeSection);
    
  }
}
