import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/post.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
postArr:Array<Ipost>=[]
editpost!:Ipost
  constructor(
    private _postservice:PostService,
    private _matdialog:MatDialog,
    private _snackbar:SnackbarService

  ) { }

  ngOnInit(): void {
    this._postservice.fetchPost()
    .subscribe({
      next:data=>{
        this.postArr=data
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }

  trackByFun(index:string,item:Ipost){
    return item.id
  }

  OnRemove(removepost:string){
     let matconfig=new MatDialogConfig()
     matconfig.width='400px',
     matconfig.disableClose=true,
     matconfig.data=`Are you sure do you want to remove this post`
     let newpost=this._matdialog.open(GetConfirmComponent,matconfig)
     newpost.afterClosed()
     .subscribe(res=>{
       if(res){
        this._postservice.removepost(removepost)
        .subscribe({
          next:data=>{
            this._snackbar.openSnackBar(data.msg)
          },
          error:err=>{
            this._snackbar.openSnackBar(err)
          }
        })
       }
     })
  }

  OnEditPost(editpost:Ipost){
     this._postservice.editPost$.next(editpost)
  }

}
