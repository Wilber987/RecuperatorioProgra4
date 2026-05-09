import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn
} from "typeorm";
import { GrupoEntity } from "../grupo/grupo";

@Entity('ronda')
export class RondaEntity {

  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  numero: number;

  @Column({ type: 'date' })
  fecha: Date;

  @ManyToOne(() => GrupoEntity, (grupo) => grupo.rondas)
  grupo: GrupoEntity;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}