import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DialogService } from 'primeng/dynamicdialog';
import { AuthService } from '../../core/services';
import { PageTextsPipe } from '../../shared/pipes';
import { InputComponent } from '../../shared/components';
import { ContactInfoComponent } from './contact-info/contact-info.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, PageTextsPipe, InputComponent],
  providers: [DialogService],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  credential: string = '';
  password: string = '';
  dialogService = inject(DialogService);

  constructor(private _auth: AuthService, public router: Router) {}

  ngOnInit(): void {}

  loginSimulated() {
    if (this._auth.loginSimulado(this.credential, this.password)) {
      const role = this._auth.getRole();
      if (role === 'tutor') {
        this.router.navigate(['/app/tutor-dashboard']);
      } else {
        this.router.navigate(['/app/estudiante-dashboard']);
      }
    } else {
      alert('Credenciales incorrectas');
    }
  }

  openContactInfo() {
    this.dialogService.open(ContactInfoComponent, { header: 'Información de contacto', width: '500px' });
  }
}