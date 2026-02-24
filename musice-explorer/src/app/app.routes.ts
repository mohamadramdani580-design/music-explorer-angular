import { Routes } from '@angular/router';

import { HomeComponent } from './components/home/home';
import { FavoritesComponent } from './components/favorites/favorites';
import { TrackDetailComponent } from './components/track-detail/track-detail';
import { Profile } from './components/profile/profile';
import { AboutComponent } from './components/about/about';
import { NotFoundComponent } from './components/not-found/not-found';



export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'track/:id', component: TrackDetailComponent },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'profile', component: Profile },
  { path: 'about', component: AboutComponent },
  { path: '**', component: NotFoundComponent }
];
