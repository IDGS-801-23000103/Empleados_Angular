import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IEmpleado } from '../../interfaces/empleado';
import { EmpleadoService } from '../../services/empleado';

@Component({
  selector: 'app-lista-empleados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-empleados.html',
  styleUrls: ['./lista-empleados.css']
})
export class ListaEmpleados {

  constructor(
    public servicio: EmpleadoService,
    private cd: ChangeDetectorRef
  ) {}

  eliminar(index: number) {
    const empleadoAEliminar = this.servicio.empleados[index];

    if (this.servicio.empleadoEditar?.numEmpleado === empleadoAEliminar?.numEmpleado) {
      this.servicio.empleadoEditar = null;
    }

    this.servicio.eliminar(index);
    alert('Empleado eliminado correctamente 🗑️');
    this.cd.detectChanges();
  }

  editar(emp: IEmpleado) {
    this.servicio.empleadoEditar = { ...emp };
    this.cd.detectChanges();
  }
}
