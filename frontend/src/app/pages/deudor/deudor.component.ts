import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DeudorService } from '../../services/deudor.service';
import { UsuarioService } from '../../services/usuario.service';
import { Deudor } from '../../models/deudor.model';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-deudor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './deudor.component.html',
  styleUrls: ['./deudor.component.css']
})
export class DeudorComponent implements OnInit {

  deudores: Deudor[] = [];
  usuarios: Usuario[] = [];
  deudorId: string | null = null;
  form!: FormGroup;

  constructor(
    private deudorService: DeudorService,
    private usuarioService: UsuarioService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      monto: [null, Validators.required],
      estado: ['', Validators.required],
      usuarioId: ['', Validators.required]
    });

    this.cargarDeudores();
    this.cargarUsuarios();
  }

  cargarDeudores() {
    this.deudorService.listar().subscribe({
      next: (res) => this.deudores = res,
      error: (err) => console.error('Error cargando deudores', err)
    });
  }

  cargarUsuarios() {
    this.usuarioService.listar().subscribe({
      next: (res) => this.usuarios = res,
      error: (err) => console.error('Error cargando usuarios', err)
    });
  }

  guardar() {
    if (this.form.invalid) return;

    const payload = {
      monto: Number(this.form.value.monto),
      estado: this.form.value.estado,
      usuario: { id: this.form.value.usuarioId }
    };

    if (this.deudorId) {
      this.deudorService.actualizar(this.deudorId, payload)
        .subscribe(() => {
          this.cancelar();
          this.cargarDeudores();
        });
    } else {
      this.deudorService.crear(payload)
        .subscribe(() => {
          this.form.reset();
          this.cargarDeudores();
        });
    }
  }

  editar(d: Deudor) {
    this.deudorId = d.id!;
    this.form.patchValue({
      monto: d.monto,
      estado: d.estado,
      usuarioId: d.usuario?.id
    });
  }

  eliminar(id: string) {
    this.deudorService.eliminar(id)
      .subscribe(() => this.cargarDeudores());
  }

  cancelar() {
    this.deudorId = null;
    this.form.reset();
  }
}
