import { Component, signal } from '@angular/core';

import { Encabezado } from './components/encabezado/encabezado';
import { FormularioEmpleado} from './components/formulario-empleado/formulario-empleado';
import { ListaEmpleados } from './components/lista-empleados/lista-empleados';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [

    Encabezado,
    FormularioEmpleado,
    ListaEmpleados
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('empleados-app');
}
