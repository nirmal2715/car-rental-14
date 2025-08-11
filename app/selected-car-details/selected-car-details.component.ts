import { Component, OnInit } from '@angular/core';
import { DataSheringService } from '../shared/services/data-shering.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-selected-car-details',
  templateUrl: './selected-car-details.component.html',
  styleUrls: ['./selected-car-details.component.css']
})
export class SelectedCarDetailsComponent implements OnInit {
  mainImg = ''
  subImges:any = []
  selectedData:any=[]
  constructor(private datasher:DataSheringService,private route:ActivatedRoute) {
     this.route.params.subscribe(params => {
      let id = params['id']
      this.selectedData= this.datasher.cradDataArray.filter(item=> item.id == id)[0]
      this.mainImg = this.selectedData.carImg
      this.subImges = this.selectedData.subImges
      // console.log(this.selectedData);
      
      // console.log(params['id']) 
    });
    // this.route.params.subscribe(params => {
    //   const id = +params['id']; // Convert to a number if `item.id` is numeric
    //   let searchData = this.datasher.cradDataArray.filter(item => item.id === id);
    //   console.log(searchData);
    //   console.log(id);
    // });
   }

  ngOnInit(): void {
  }
  chnagePic(item: string) {
    this.mainImg = item
  }
}
