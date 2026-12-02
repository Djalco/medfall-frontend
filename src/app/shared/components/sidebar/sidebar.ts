import { Component, input, signal } from '@angular/core';
import { MENU } from '../../../core/constants/navigation/menu';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';

@Component({
  imports: [RouterLink,RouterLinkActive,LucideDynamicIcon],
  selector: 'app-sidebar',
  styleUrl: './sidebar.css',
  templateUrl: './sidebar.html',
})
export class Sidebar {
  sidebarOpen = input(true);

  menu = MENU;

  menuItem = new Map<string, boolean>(this.menu.map((item) => [item.name!, false]));
  menuOpen = signal(this.menuItem)
  toggleMenu(item: string) {
    this.menuOpen.update((current) => {
      const selectedMenu = this.menu.find(m => m.name === item);

      if (selectedMenu?.subMenu && selectedMenu.subMenu.length > 0) {
        const copy = new Map(current);
        const currentState = copy.get(item) ?? false;
        copy.forEach((_, key: string) => {
          if (key !== item) {
            copy.set(key, false);
          }
        });
        return copy.set(item, !currentState);
      } else {
        return current;
      }
    });

    console.log(this.menuOpen());
  }

}
