import { Injectable } from '@angular/core';
import { Clue } from '../models/clue.model';
import cluesData from '../../../assets/data/clues.json';

@Injectable({ providedIn: 'root' })
export class ClueService {
  private clues: Clue[] = cluesData;

  getClues(): Clue[] {
    return this.clues;
  }

  getClueById(id: string): Clue | undefined {
    return this.clues.find((c) => c.id === id);
  }
}
