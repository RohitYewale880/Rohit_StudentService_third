import { Injectable, OnInit } from '@angular/core';
import { Ires, IStd } from '../models/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService implements OnInit{

  stdarr! :IStd[]
  editstd$ : Subject<IStd> = new Subject<IStd>()
  constructor() { }
  ngOnInit(): void {
   this.Getdata()
  }

  Getdata(){
    if(localStorage.getItem('stdArr')){
      this.stdarr = JSON.parse(localStorage.getItem('stdArr') || '[]')
    }
    else{
      this.stdarr = []
    }
    return of(this.stdarr)
  }

  AddStudent(std : IStd) : Observable<Ires<IStd>>{
    this.stdarr.push(std)
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))

    return of({
      msg : `The student with id ${std.stdId} is added succesffully!!!`,
      data : std
    })
  }

  RemoveStudent(id : string){
    let getindex = this.stdarr.findIndex(ele => ele.stdId === id)
    let std = this.stdarr.splice(getindex, 1)
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))

    return of({
      msg : `The student with id ${std[0].stdId} is removed succesffully!!!`,
      data : std[0]
    })
  }

  Updatestudent(std : IStd){
    let getindex = this.stdarr.findIndex(ele => ele.stdId === std.stdId)
    this.stdarr[getindex] = std
    localStorage.setItem('stdArr', JSON.stringify(this.stdarr))

    return of({
      msg : `The student with id ${std.stdId} is Updated succesffully!!!`,
      data : std
    })
  }
}
