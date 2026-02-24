import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';
import { MusicService } from '../../services/music';
import { RouterLink, Router } from "@angular/router";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [
    RouterLink,
    CommonModule,
    ReactiveFormsModule 
  ],
  standalone: true
})
export class HomeComponent implements OnInit {

  searchControl = new FormControl('');
  results: any[] = [];
  user: any = null;

  constructor(
    private musicService: MusicService,
    private router: Router
  ) {}

  ngOnInit(): void {

    // Load user
    const u = localStorage.getItem('user');
    this.user = u ? JSON.parse(u) : null;

    // Recherche musicale avec debounce
    this.searchControl.valueChanges
      .pipe(debounceTime(300))
      .subscribe(value => {
        if (value && value.length > 0) {
          this.musicService.searchTracks(value).subscribe((data: any) => {
            this.results = data.results || [];
          });
        } else {
          this.results = [];
        }
      });
  }

addToFavorites(track: any) {
  this.musicService.addToFavorites(track);
  alert(`${track.trackName} ajouté aux favoris !`);
}

}
