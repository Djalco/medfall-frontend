import { Component, signal } from '@angular/core';
import { HeaderLayout } from './layouts/header-layout/header-layout';

@Component({
  imports: [HeaderLayout],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}