import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MusicService } from '../../services/music';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, ], 
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.css']
})
export class FavoritesComponent implements OnInit {

  favorites: any[] = [];

  constructor(private musicService: MusicService, private router: Router) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites() {
    this.favorites = this.musicService.getFavorites() || [];
  }

  removeFavorite(trackId: number) {
    this.musicService.removeFromFavorites(trackId);
    this.loadFavorites(); // refresh la liste
  }

  viewDetails(trackId: number) {
    this.router.navigate(['/track', trackId]);
  }
}
 