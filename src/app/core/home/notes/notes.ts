import { Component, inject, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from "@angular/router";
import { NotesService } from '../../../services/notes.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notes',
  imports: [MatButtonModule, CommonModule, RouterLink],
  templateUrl: './notes.html',
  styleUrl: './notes.scss',
})
export class Notes implements OnInit {

  notesService = inject(NotesService)
  notesArr = signal<any>(null)

  ngOnInit(): void {
  
    this.notesService.getNotes().subscribe({
      next: (res: any) => {
        this.notesArr.set(res.quotes)
      }
    })
  }
}
