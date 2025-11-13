import { SideBarModel } from '../models';
import { Permissions } from './roles-permissions.enum';

export const sideBarData: SideBarModel = {
	groups: [
		{
			text: 'Administración',
			items: [

				{
					text: 'Estudiantes',
					icon: 'mdi mdi-account-group',
					permissions: [
						Permissions.AccessUsersModule,
						Permissions.AccessRolesModule,
						Permissions.AccessPermissionsModule,
						Permissions.AccessGroupsModule,
					],
					items: [
						{
							text: 'Lista de Cuestionarios',
							route: '/app/estudiantes/lista-estudiantes',
							permissions: [Permissions.AccessGroupsModule],
						},
						{
							text: 'Asesoria Grupal',
							route: '/app/estudiantes/tutoria-grupal',
							permissions: [Permissions.AccessGroupsModule],
						},
						{
							text: 'Asesoria Individual',
							route: '/app/estudiantes/tutoria-individual',
							permissions: [Permissions.AccessGroupsModule],
						},
						{
							text: 'Ver Tutorias Grupales',
							route: '/app/estudiantes/consultas',
							permissions: [Permissions.AccessGroupsModule],
						},
						{
							text: 'Tutoria Grupal',
							route: '/app/estudiantes/registro-tutorias',
							permissions: [Permissions.AccessGroupsModule],
						},
						{
							text: 'Ver Asesorias',
							route: '/app/estudiantes/ver-asesorias',
							permissions: [Permissions.AccessGroupsModule],
						},
						{
							text: 'Reportes de Seguimiento',
							route: '/app/estudiantes/reportes-seguimiento',
							permissions: [Permissions.AccessGroupsModule],
						},
						
						
						
						
					],
				},
			],
		},
		{
			text: 'Cerrar Sesión',
			items: [
				{
					text: 'Salir del Sistema',
					icon: 'fa fa-sign-out-alt',
					onClick: 'logout',
				},
			],
		},
	],
};
