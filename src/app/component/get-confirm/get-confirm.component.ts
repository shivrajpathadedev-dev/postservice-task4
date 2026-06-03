import { Component, Inject, OnInit } from '@angular/core';
import { MatButtonModule } from "@angular/material/button";
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {
getmsg!:string
  constructor(
    private _matDialog:MatDialogRef<GetConfirmComponent>,
    @Inject(MAT_DIALOG_DATA) msg:string
  ) { }

  ngOnInit(): void {
  }

  OnClick(flag:boolean){
    this._matDialog.close(flag)
  }

}
