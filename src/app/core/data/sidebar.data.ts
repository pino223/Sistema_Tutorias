import { rolePermissionsChildGuard } from '../guards';
import { SideBarModel } from '../models';

export const sideBarData: SideBarModel = {
  groups: [
    {
      text: 'Administración',
      roles: ['tutor'], // Solo tutor ve esto
      items: [
        {
          text: 'Gestión de Tutorías',
          icon: 'mdi mdi-account-group',
          items: [
            
            {
              text: 'Pantalla Principal',
              icon: 'fas fa-home',
              route: '/app/tutores/reportar-alumno',
            },

            {
              text: 'Reportes y seguimiento',
              icon: 'mdi mdi-file-document',
              items: [
                { text: 'Reportar Alumno', route: '/app/tutores/reportar-alumno' },
                { text: 'Registro de Tutorías', route: '/app/tutores/registrar-tutoria' },
                { text: 'Listado de Tutorías', route: '/app/tutores/tutorias-grupales' }


              ]
            },
            {
              text: 'Registro de Tutorías',
              icon: 'mdi mdi-file-document-edit',
              items: [
                { text: 'Tutorías Individuales', route: '/app/tutores/tutorias-individuales' },
                { text: 'Tutorías Grupales', route: '/app/tutores/tutorias-grupales' },
                { text: 'Asesoría Individuales', route: '/app/tutores/asesoria-individual' },
                { text: 'Asesoría Grupal', route: '/app/tutores/asesoria-grupal' }


              ]
            },
            {
              text: 'Consultas',
              icon: 'mdi mdi-file-search',
              items: [
                { text: 'Ver tutorías Grupales', route: '/app/tutores/ver-tutorias-grupales' },
                { text: 'Ver Alumnos Reportados', route: '/app/tutores/ver-alumnos-reportados' },
                { text: 'Informe Grupal', route: '/app/maestros/tutorias-grupales' },
          
              ]
            },
          ]
        },
      ],
    },
    {
      text: 'Mis Actividades',
      roles: ['estudiante'], // Solo estudiante ve esto
      items: [
        {
          text: 'estudiantes',
          icon: 'mdi mdi-account-search',
          route: '/app/estudiantes/lista-estudiantes'
        },
        {
          text: 'Reportar Asistencia',
          icon: 'mdi mdi-file-document',
          route: '/app/estudiantes/asistencia'
        }
      ]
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