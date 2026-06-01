import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { IStd } from 'src/app/models/student';
import { SnakbarService } from 'src/app/services/snakbar.service';
import { StudentService } from 'src/app/services/student.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-std-list',
  templateUrl: './std-list.component.html',
  styleUrls: ['./std-list.component.scss']
})
export class StdListComponent implements OnInit {

  stddata!: Array<IStd>
  constructor(
    private todoservice: StudentService,
    private snakbar: SnakbarService,
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
    this.todoservice.Getdata().subscribe(res => {
      this.stddata = res
    })
  }

  trackbyfun(index: number, std: IStd) {
    return std.stdId
  }

  onRemove(id: string) {
    this.matdilog.open(GetconfirmComponent,{
      width : '500px',
      disableClose : true,
      data : `Are you sure do you want to remove this student with id ${id}`
    }).afterClosed().subscribe({
      next : res => {
        if(res){
          this.todoservice.RemoveStudent(id)
           .subscribe({
            next: res => {
              this.snakbar.OpenSnakbar(res.msg)
            },
            error: err => {
              console.log(err);
            }
           })
        }
      }
    })
  }

  onEdit(std : IStd){
    this.todoservice.editstd$.next(std)
  }
}
