import { Routes } from '@angular/router';
import { Permissions } from '../../core/data';
import { ListaEstudiantesComponent } from './lista-cuestionarios/lista-estudiantes.component';
import { EvaluacionTutorComponent } from './evaluacion-tutor/evaluacion-tutor.component';
import { AspectosPersonalesComponent } from './aspectos-personales/aspectos-personales.component';
import { SolicitudIngresoComponent } from './solicitud-ingreso/solicitud-ingreso.component';
import { AlumnosVulnerablesComponent } from './alumnos-vulnerables/alumnos-vulnerables.component';
import { MecasutComponent } from './mecasut/mecasut.component';
import { InformeTutoriasGrupoComponent } from './informe-tutorias-grupo/informe-tutorias-grupo.component';
import { tutoriagrupalComponent } from './asesoria-grupal/tutoria-grupal.component';
import { TutoriaIndividualComponent } from './asesoria-individual/tutoria-individual.component';
import { VerAsesoriasComponent } from './ver-asesorias/ver-asesorias.component';
import { RegistroTutoriasComponent } from './registro-tutorias/registro-tutorias.component';
import { ConsultasComponent } from './consultas/consultas.component';
import { ReportesSeguimientoComponent } from './reportes-seguimiento/reportes-seguimiento.component';

export const estudiantesRoutes: Routes = [
    {
        path: '',
        children: [
            {
                path: 'lista-estudiantes',
                component: ListaEstudiantesComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'evaluacion-tutor',
                component: EvaluacionTutorComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'aspectos-personales',
                component: AspectosPersonalesComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'solicitud-ingreso',
                component: SolicitudIngresoComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
             {
                path: 'alumnos-vulnerables',
                component: AlumnosVulnerablesComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'mecasut',
                component: MecasutComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
             {
                path: 'informe-tutorias-grupo',
                component: InformeTutoriasGrupoComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'tutoria-grupal',
                component: tutoriagrupalComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'tutoria-individual',
                component: TutoriaIndividualComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'ver-asesorias',
                component: VerAsesoriasComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'registro-tutorias',
                component: RegistroTutoriasComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'consultas',
                component: ConsultasComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
            {
                path: 'reportes-seguimiento',
                component: ReportesSeguimientoComponent,
                data: { permissions: [Permissions.AccessRolesModule] },
            },
        ]
    }
];