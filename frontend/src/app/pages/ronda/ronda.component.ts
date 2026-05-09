import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RondaService } from '../../services/ronda.service';
import { GrupoService } from '../../services/grupo.service';
import { Ronda } from '../../models/ronda.model';
import { Grupo } from '../../models/grupo.model';

@Component({
  selector: 'app-ronda',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './ronda.component.html',
  styleUrls: ['./ronda.component.css']
})
export class RondaComponent implements OnInit {

  rondas: Ronda[] = [];
  grupos: Grupo[] = [];
  rondaId: string | null = null;
  form!: FormGroup;

  constructor(
    private rondaService: RondaService,
    private grupoService: GrupoService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      numero: [null, Validators.required],
      fecha: ['', Validators.required],
      grupoId: ['', Validators.required]
    });

    this.cargarRondas();
    this.cargarGrupos();
  }

  cargarRondas() {
    this.rondaService.listar().subscribe({
      next: (res) => this.rondas = res,
      error: (err) => console.error('Error cargando rondas', err)
    });
  }

  cargarGrupos() {
    this.grupoService.listar().subscribe({
      next: (res) => this.grupos = res,
      error: (err) => console.error('Error cargando grupos', err)
    });
  }

  guardar() {
    if (this.form.invalid) return;

    const payload = {
      numero: Number(this.form.value.numero),
      fecha: this.form.value.fecha,
      grupo: { id: this.form.value.grupoId }
    };

    if (this.rondaId) {
      this.rondaService.actualizar(this.rondaId, payload)
        .subscribe(() => {
          this.cancelar();
          this.cargarRondas();
        });
    } else {
      this.rondaService.crear(payload)
        .subscribe(() => {
          this.form.reset();
          this.cargarRondas();
        });
    }
  }

  editar(r: Ronda) {
    this.rondaId = r.id!;
    this.form.patchValue({
      numero: r.numero,
      fecha: r.fecha ? new Date(r.fecha).toISOString().substring(0, 10) : '',
      grupoId: r.grupo?.id
    });
  }

  eliminar(id: string) {
    this.rondaService.eliminar(id)
      .subscribe(() => this.cargarRondas());
  }

  cancelar() {
    this.rondaId = null;
    this.form.reset();
  }
}
