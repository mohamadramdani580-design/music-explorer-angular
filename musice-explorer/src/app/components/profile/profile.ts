import { Component, OnInit } from '@angular/core';
import { MusicService } from '../../services/music';
import { CommonModule } from '@angular/common';
import { SessionService } from '../../services/session.service.ts';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class Profile implements OnInit {

  user: any = null;
  favorites: any[] = [];

  constructor(
    private musicService: MusicService,
    private session: SessionService
  ) {}

  ngOnInit(): void {
    this.user = this.session.getUser();
    this.loadFavorites();
  }

  loadFavorites() {
    this.favorites = this.musicService.getFavorites();
  }
}
