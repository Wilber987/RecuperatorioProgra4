import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environment';
import { Observable } from 'rxjs';
import { Deudor } from '../models/deudor.model';

@Injectable({ providedIn: 'root' })
export class DeudorService {

  private api = environment.apiUrl + '/deudor';

  constructor(private http: HttpClient) {}

  listar(): Observable<Deudor[]> {
    return this.http.get<Deudor[]>(this.api);
  }

  crear(data: Partial<Deudor>) {
    return this.http.post<Deudor>(this.api, data);
  }

  actualizar(id: string, data: Partial<Deudor>) {
    return this.http.put<Deudor>(`${this.api}/${id}`, data);
  }

  eliminar(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
