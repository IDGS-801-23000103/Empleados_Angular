import { Injectable } from '@angular/core';
import { IEmpleado } from '../interfaces/empleado';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {
  private empleadosSubject = new BehaviorSubject<IEmpleado[]>([
    { numEmpleado: 1, nombre: 'Eduardo Contreras', correo: 'eduardo@gmail.com', telefono: '477837465', fechaNacimiento: '2000-03-12', sexo: 'Masculino' },
    { numEmpleado: 2, nombre: 'Ana Torres', correo: 'ana@gmail.com', telefono: '477093615', fechaNacimiento: '2003-02-10', sexo: 'Femenino' },
    { numEmpleado: 3, nombre: 'Diana Medina', correo: 'diana@gmail.com', telefono: '478937482', fechaNacimiento: '2002-06-03', sexo: 'Femenino' }
  ]);

  empleados$ = this.empleadosSubject.asObservable();
  private _empleados: IEmpleado[] = this.empleadosSubject.getValue();

  private empleadoEditarSubject = new BehaviorSubject<IEmpleado | null>(null);
  empleadoEditar$ = this.empleadoEditarSubject.asObservable();

  get empleados(): IEmpleado[] {
    return this._empleados;
  }

  get empleadoEditar(): IEmpleado | null {
    return this.empleadoEditarSubject.getValue();
  }

  set empleadoEditar(val: IEmpleado | null) {
    this.empleadoEditarSubject.next(val);
  }

  agregar(empleado: IEmpleado) {
    this._empleados = [...this._empleados, empleado];
    this.empleadosSubject.next(this._empleados);
  }

  actualizar(empleado: IEmpleado) {
    const index = this._empleados.findIndex(e => e.numEmpleado === empleado.numEmpleado);
    if (index !== -1) {
      this._empleados[index] = { ...empleado };
      this.empleadosSubject.next([...this._empleados]);
    }
  }

  eliminar(index: number) {
    this._empleados.splice(index, 1);
    this.empleadosSubject.next([...this._empleados]);
  }
}
