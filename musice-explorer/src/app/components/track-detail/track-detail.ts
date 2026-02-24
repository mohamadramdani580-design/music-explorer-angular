import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MusicService } from '../../services/music';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-track-detail',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './track-detail.html',
  styleUrls: ['./track-detail.css']
})
export class TrackDetailComponent implements OnInit {

  track: any;

  constructor(
    private route: ActivatedRoute,
    private musicService: MusicService
  ) {}

  ngOnInit(): void {
    // Récupérer l'id depuis la route
    const trackId = this.route.snapshot.paramMap.get('id');
    if (trackId) {
      this.musicService.getTrackById(trackId).subscribe((data: any) => {
        this.track = data.results?.[0] || null;
      });
    }
  }

  // Ajouter aux favoris
  addToFavorites(track: any) {
    this.musicService.addToFavorites(track);
    alert(`${track.trackName} ajouté aux favoris !`);
  }
}
