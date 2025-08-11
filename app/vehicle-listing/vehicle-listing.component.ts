import { Component, ElementRef, HostListener, OnInit, ViewChild } from '@angular/core';

@Component({
  selector: 'app-vehicle-listing',
  templateUrl: './vehicle-listing.component.html',
  styleUrls: ['./vehicle-listing.component.css']
})
export class VehicleListingComponent implements OnInit {
  @ViewChild('filerDive') filerDive!: ElementRef
  constructor() { }

  ngOnInit(): void {
  }
  checkFilter = true
  cradDataArray = [

    {
      carNmae: 'Swift',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4,
      btnText: 'okkk'
    },
    {
      carNmae: 'bmw',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4
    },
    {
      carNmae: 'Swift',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4
    },
    {
      carNmae: 'Swift',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4
    },
    {
      carNmae: 'Swift',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4
    },
    {
      carNmae: 'Swift',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4
    },
    {
      carNmae: 'Swift',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4
    },
    {
      carNmae: 'Swift',
      carType: 'sport',
      carImg: '../../../../assets/car.png',
      carPrice: "4000",
      carMilage: 90,
      carEngType: 'manual',
      carPersonsSeats: 4
    },
  ]
  @HostListener('window:resize', []) onResize() {
     this.checkInerWidt();
    } // Har resize par screen width check karna }
  checkInerWidt(){
    const width = window.innerWidth
    this.checkFilter = width >1200
  }
  togleFilter() {
   this.checkFilter = !this.checkFilter
    
  }
}
