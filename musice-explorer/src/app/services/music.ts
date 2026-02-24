import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MusicService {

  constructor(private http: HttpClient) {}

  // Recherche de musique par terme
  searchTracks(term: string): Observable<any> {
    return this.http.get(`https://itunes.apple.com/search?term=${term}&entity=song`);
  }

  // Récupérer détails d'une musique par ID
  getTrackById(id: string): Observable<any> {
    return this.http.get(`https://itunes.apple.com/lookup?id=${id}`);
  }

  // Ajouter un track aux favoris
  addToFavorites(track: any) {
    const stored = localStorage.getItem('favorites');
    const favorites = stored ? JSON.parse(stored) : [];
    if (!favorites.find((t: any) => t.trackId === track.trackId)) {
      favorites.push(track);
      localStorage.setItem('favorites', JSON.stringify(favorites));
    }
  }

  // Supprimer un track des favoris
  removeFromFavorites(trackId: number) {
    const stored = localStorage.getItem('favorites');
    let favorites = stored ? JSON.parse(stored) : [];
    favorites = favorites.filter((t: any) => t.trackId !== trackId);
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }

  // Récupérer tous les favoris
  getFavorites(): any[] {
    const stored = localStorage.getItem('favorites');
    return stored ? JSON.parse(stored) : [];
  }
}
