import { Injectable } from '@angular/core';
import { IEmpleado } from '../interfaces/empleado';

@Injectable({
  providedIn: 'root'
})
export class EmpleadoService {

  empleados:IEmpleado[]=[
    {
      numEmpleado:1,
      nombre:'Eduardo Contreras',
      correo:'eduardo@gmail.com',
      telefono:'477837465',
      fechaNacimiento:'12/03/00',
      sexo:'Masculino'
    },
    {
      numEmpleado:2,
      nombre:'Ana Torres',
      correo:'ana@gmail.com',
      telefono:'477093615',
      fechaNacimiento:'10/02/03',
      sexo:'Femenino'
    },
    {
      numEmpleado:3,
      nombre:'Diana Medina',
      correo:'diana@gmail.com',
      telefono:'478937482',
      fechaNacimiento:'03/06/02',
      sexo:'Femenino'
    }
  ];

}
