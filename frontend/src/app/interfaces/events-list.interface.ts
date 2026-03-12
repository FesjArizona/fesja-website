export interface Evento {
  titulo: string;
  fecha: [
    diaNumber: string | number,
    diaName: string,
    mes: string,
    anio: number,
  ];
  categoria: number;
  locacion: string;
  descripcion: string;
}
