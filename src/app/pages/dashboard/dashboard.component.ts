import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
	standalone: true,
	template: `<h1>Bienvenido</h1>`,
	changeDetection: ChangeDetectionStrategy.OnPush
})
export class DashboardComponent {
	constructor () {}
}
