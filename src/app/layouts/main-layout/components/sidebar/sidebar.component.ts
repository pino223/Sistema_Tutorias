import { AfterViewInit, Component, OnInit } from '@angular/core';
import { AuthService } from '../../../../core/services';
import { RemoveHostDirective } from '../../../../shared/directives';
import { SidebarItemComponent } from '../../components';
import { sideBarData } from '../../../../core/data/sidebar.data';
import { SideBarModel, SideBarItem } from '../../../../core/models';

declare const $: any;

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [SidebarItemComponent, RemoveHostDirective],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, AfterViewInit {
  items: SideBarModel = { groups: [] };
  role: string | null = null;

  constructor(private _auth: AuthService) {}

  ngOnInit(): void {
  this.role = this._auth.getRole();

  this.items.groups = sideBarData.groups
    .filter(group => !group.roles || group.roles.includes(this.role!))
    .map(group => ({
      ...group,
      items: this.filterItems(group.items)
    }));

  setTimeout(() => {
    $('.menu-item.has-sub:has(.active) .menu-link').click();
    $('.app-sidebar .menu > .menu-item > .menu-link').on('click', function(this: any) {
      const otherMenu = $('.app-sidebar .menu > .menu-item.has-sub.expand > .menu-link').not($(this));
      $(otherMenu).click();
    });
  }, 1000);
}
  private filterItems(items: SideBarItem[]): SideBarItem[] {
  return items
    .filter(item => !item.roles || item.roles.includes(this.role!))
    .map(item => ({
      ...item,
      items: item.items ? this.filterItems(item.items) : undefined
    }));
}

  ngAfterViewInit(): void {
    $('.menu-header:not(:has(+ .menu-item))').remove();
  }

  onClickItem(item: SideBarItem) {
    if (item.onClick === 'logout') {
      this._auth.logoutSimulado();
    }
  }
}