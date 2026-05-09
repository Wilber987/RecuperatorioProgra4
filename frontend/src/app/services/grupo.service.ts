import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environment';
import { Observable } from 'rxjs';

export interface Grupo {
  id?: string;
  nombre: string;
  descripcion: string;
}

@Injectable({ providedIn: 'root' })
export class GrupoService {

  private api = environment.apiUrl + '/grupo';

  constructor(private http: HttpClient) {}

  listar(): Observable<Grupo[]> {
    return this.http.get<Grupo[]>(this.api);
  }

  crear(data: Grupo) {
    return this.http.post(this.api, data);
  }

  actualizar(id: string, data: Grupo) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  eliminar(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
