import { Injectable } from "@angular/core";

export  interface xyz{
    firstname:string,
    lastname:string,
    email:string,
    password:number
}

export  enum enumSturc{
    firstname='firstname',
    lastname='lastname',
    email='test@gmail.com',
    password=234
}

export class loginData{
    firstname:string=''
    lastname:string=''
    email:string=''
    password:number=0
}
@Injectable({
    providedIn: 'root'
  })
export class helpingmethods{
    testingvalue = ''
  
   set value(v : string) {
    this.testingvalue = v
  }
  
   get value() : string {
    return this.testingvalue
  }
  
    
     set firstmehtod(v : string) {
       localStorage.setItem('key',v)
    }
    
    get firstmehtod(): string {
        
        return localStorage.getItem('key') ?? ''; 
      }
    
}