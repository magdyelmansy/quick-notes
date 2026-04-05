import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-note-details',
  imports: [],
  templateUrl: './note-details.html',
  styleUrl: './note-details.scss',
})
export class NoteDetails {
  route = inject(ActivatedRoute)

  noteId = this.route.snapshot.params['id']
}
