import { Component, signal } from '@angular/core';
import { Header } from '../../shared/components/header/header';
import { Sidebar } from '../../shared/components/sidebar/sidebar';

@Component({
  imports: [Header,Sidebar],
  selector: 'app-header-layout',
  styleUrl: './header-layout.css',
  templateUrl: './header-layout.html',
})
export class HeaderLayout {
  sidebarOpen = signal(true);

  toggleSidebar() : void {
    this.sidebarOpen.update((current) => !current);
  }
}
