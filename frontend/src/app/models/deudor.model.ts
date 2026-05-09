export interface Deudor {
  id?: string;
  monto: number;
  estado: string;
  usuario: {
    id: string;
    nombre?: string;
    email?: string;
    telefono?: string;
  };
}
