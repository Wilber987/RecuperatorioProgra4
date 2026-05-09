export interface Ronda {
  id?: string;
  numero: number;
  fecha: Date;
  grupo: {
    id: string;
    nombre?: string;
    descripcion?: string;
  };
}
