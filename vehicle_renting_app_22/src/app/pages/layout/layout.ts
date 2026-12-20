import { Component, inject } from '@angular/core';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

interface NavLink {
  label: string;
  route: string;
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-layout',
  styleUrl: './layout.css',
  templateUrl: './layout.html',
})
export class Layout {
  loggedUserName: string = '';
  router = inject(Router);

  readonly navLinks: NavLink[] = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Veículos', route: '/veiculos' },
    { label: 'Reservas', route: '/reservas' },
    { label: 'Clientes', route: '/clientes' },
  ];

  constructor() {
    const localData = localStorage.getItem('cartUser');
    if (localData != null) {
      this.loggedUserName = localData;
    }
  }

  logOff() {
    localStorage.removeItem('cartUser');
    this.router.navigate(['/login']);
  }
}
