import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { GrupoService, Grupo } from '../../services/grupo.service';

@Component({
  selector: 'app-grupo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './grupo.component.html',
  styleUrls: ['./grupo.component.css']
})
export class GrupoComponent implements OnInit {

  grupos: Grupo[] = [];
  grupoId: string | null = null;
  form!: FormGroup;

  constructor(
    private grupoService: GrupoService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      descripcion: ['', Validators.required]
    });

    this.cargarGrupos();
  }

  cargarGrupos() {
    this.grupoService.listar()
      .subscribe(res => this.grupos = res);
  }

  guardar() {
    if (this.form.invalid) return;

    if (this.grupoId) {
      this.grupoService.actualizar(this.grupoId, this.form.value)
        .subscribe(() => {
          this.cancelar();
          this.cargarGrupos();
        });
    } else {
      this.grupoService.crear(this.form.value)
        .subscribe(() => {
          this.form.reset();
          this.cargarGrupos();
        });
    }
  }

  editar(grupo: Grupo) {
    this.grupoId = grupo.id!;
    this.form.patchValue(grupo);
  }

  eliminar(id: string) {
    this.grupoService.eliminar(id)
      .subscribe(() => this.cargarGrupos());
  }

  cancelar() {
    this.grupoId = null;
    this.form.reset();
  }
}
