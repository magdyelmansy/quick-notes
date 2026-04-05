import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class NotesService {
  private http = inject(HttpClient)

  getNotes(): any {
    return this.http.get('https://dummyjson.com/quotes')
  }
}
