import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environment';
import { Observable } from 'rxjs';
import { Ronda } from '../models/ronda.model';

@Injectable({ providedIn: 'root' })
export class RondaService {

  private api = environment.apiUrl + '/ronda';

  constructor(private http: HttpClient) {}

  listar(): Observable<Ronda[]> {
    return this.http.get<Ronda[]>(this.api);
  }

  crear(data: Partial<Ronda>) {
    return this.http.post<Ronda>(this.api, data);
  }

  actualizar(id: string, data: Partial<Ronda>) {
    return this.http.put<Ronda>(`${this.api}/${id}`, data);
  }

  eliminar(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
