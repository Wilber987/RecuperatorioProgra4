import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn
} from "typeorm";
import { UsuarioEntity } from "../usuario/usuario";

@Entity('deudor')
export class DeudorEntity {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'decimal' })
  monto: number;

  @Column()
  estado: string;

  @ManyToOne(() => UsuarioEntity, (usuario) => usuario.deudas)
  usuario: UsuarioEntity;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}