import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../services/usuario.service';
import { Usuario } from '../../models/usuario.model';

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuario.component.html',
  styleUrls: ['./usuario.component.css']
})
export class UsuarioComponent implements OnInit {

  usuarios: Usuario[] = [];
  usuarioId: string | null = null;
  form!: FormGroup;

  constructor(
    private usuarioService: UsuarioService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', Validators.required]
    });

    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.usuarioService.listar().subscribe({
      next: (res) => this.usuarios = res,
      error: (err) => console.error('Error al cargar usuarios', err)
    });
  }

  guardar(): void {
    if (this.form.invalid) return;

    if (this.usuarioId) {
      this.usuarioService.actualizar(this.usuarioId, this.form.value)
        .subscribe({
          next: () => {
            this.cancelar();
            this.cargarUsuarios();
          },
          error: (err) => console.error(err)
        });
    } else {
      this.usuarioService.crear(this.form.value)
        .subscribe({
          next: () => {
            this.form.reset();
            this.cargarUsuarios();
          },
          error: (err) => console.error(err)
        });
    }
  }

  editar(usuario: Usuario): void {
    this.usuarioId = usuario.id!;
    this.form.patchValue(usuario);
  }

  eliminar(id: string): void {
    this.usuarioService.eliminar(id)
      .subscribe({
        next: () => this.cargarUsuarios(),
        error: (err) => console.error(err)
      });
  }

  cancelar(): void {
    this.usuarioId = null;
    this.form.reset();
  }
}
