import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado';
import { IEmpleado } from '../../interfaces/empleado';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-formulario-empleado',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './formulario-empleado.html',
  styleUrls: ['./formulario-empleado.css']
})
export class FormularioEmpleado implements OnInit, OnDestroy {

  numEmpleado: number = 0;
  nombre: string = '';
  correo: string = '';
  telefono: string = '';
  fechaNacimiento: string = '';
  sexo: string = '';

  private sub!: Subscription;

  constructor(
    public servicio: EmpleadoService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.sub = this.servicio.empleadoEditar$.subscribe(empleado => {
      if (empleado) {
        this.numEmpleado = empleado.numEmpleado;
        this.nombre = empleado.nombre;
        this.correo = empleado.correo;
        this.telefono = empleado.telefono;
        this.fechaNacimiento = empleado.fechaNacimiento;
        this.sexo = empleado.sexo;
      } else {
        this.limpiar();
      }
      this.cd.detectChanges();
    });
  }

  agregarEmpleado() {
    if (!this.numEmpleado || !this.nombre) {
      alert('Por favor, rellena los campos principales.');
      return;
    }

    const datosEmpleado: IEmpleado = {
      numEmpleado: this.numEmpleado,
      nombre: this.nombre,
      correo: this.correo,
      telefono: this.telefono,
      fechaNacimiento: this.fechaNacimiento,
      sexo: this.sexo
    };

    if (this.servicio.empleadoEditar) {
      this.servicio.actualizar(datosEmpleado);
      this.servicio.empleadoEditar = null;
      alert('Empleado actualizado correctamente ✅');
    } else {
      this.servicio.agregar(datosEmpleado);
      alert('Empleado agregado correctamente ✅');
      this.limpiar();
    }
  }

  limpiar() {
    this.numEmpleado = 0;
    this.nombre = '';
    this.correo = '';
    this.telefono = '';
    this.fechaNacimiento = '';
    this.sexo = '';
  }

  ngOnDestroy() {
    if (this.sub) this.sub.unsubscribe();
  }
}
