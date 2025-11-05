import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogContent,
  MatDialogActions,
  MatDialogClose,
} from '@angular/material/dialog';
import { Clue } from '../../../core/models/clue.model';

@Component({
  selector: 'app-clue-popup',
  standalone: true,
  templateUrl: './clue-popup.component.html',
  styleUrls: ['./clue-popup.component.scss'],
  imports: [MatDialogContent, MatDialogActions, MatDialogClose],
})
export class CluePopupComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public clue: Clue) {}
}
