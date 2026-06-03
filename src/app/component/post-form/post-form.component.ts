import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from 'src/app/model/post';
import { PostService } from 'src/app/service/post.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
isInEditMode:boolean=false
postArr:Array<Ipost>=[]
  editpost!:Ipost

@ViewChild('cardform') cardform!:NgForm
  constructor(
    private _postserviec:PostService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.onedit()
  }
  onsubmit(){
    if(this.cardform.valid){
      let add_obj={
        ...this.cardform.value,
        id:Date.now().toString()
      }
      this._postserviec.createpost(add_obj)
      .subscribe({
        next:data=>{
          this.cardform.reset()
          this._snackbar.openSnackBar(data.msg)
        },
        error:err=>{
          this._snackbar.openSnackBar(err)
        }
      })

    }
  }

  onedit(){
    this._postserviec.editPost$.subscribe({
      next:data=>{
        this.editpost=data
        this.isInEditMode=true
        this.cardform.form.patchValue(data)
      }
    })
  }
  OnUpadetPost(){
    if(this.cardform.valid){
      let upd_Obj={
        ...this.cardform.value,
        id:this.editpost.id
      }
       this._postserviec.updatePost(upd_Obj)
      this.cardform.reset()
      this.isInEditMode=false
    }
  }
}
