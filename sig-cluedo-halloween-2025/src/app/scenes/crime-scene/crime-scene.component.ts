import { Component } from '@angular/core';
import { ClueService } from '../../core/services/clue.service';
import { Clue } from '../../core/models/clue.model';
import { MatDialog } from '@angular/material/dialog';
import { CluePopupComponent } from '../../shared/components/clue-popup/clue-popup.component';

@Component({
  selector: 'app-crime-scene',
  standalone: true,
  imports: [],
  templateUrl: './crime-scene.component.html',
  styleUrl: './crime-scene.component.scss',
})
export class CrimeSceneComponent {
  clues: Clue[] = [];

  constructor(private clueService: ClueService, private dialog: MatDialog) {}
  ngOnInit(): void {
    this.clues = this.clueService.getClues();
  }

  openClue(clue: Clue) {
    this.dialog.open(CluePopupComponent, {
      data: clue,
      maxWidth: 'fit-content',
      maxHeight: 'fit-content',
    });
  }
}
