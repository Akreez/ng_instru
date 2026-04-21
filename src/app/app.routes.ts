import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Note } from './features/note/note';
import { Instrument } from './features/instrument/instrument';
import { About } from './features/about/about';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'home', component: Home},
    {path: 'note', component: Note},
    {path: 'instrument', component: Instrument},
    {path: 'about', component: About}
];
