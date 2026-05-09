import { UsuarioEntity } from "src/models/usuario/usuario";
import { GrupoEntity } from "src/models/grupo/grupo";
import { RondaEntity } from "src/models/ronda/ronda";
import { DeudorEntity } from "src/models/deudor/deudor";

export const configDB = {
  type: (process.env.DATABASE_TYPE as 'mysql') || 'mysql',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '3306', 10),
  username: process.env.DATABASE_USER || 'root',
  password: process.env.DATABASE_PASSWORD || '',
  database: process.env.DATABASE_NAME || 'recuperatorioDB',
  entities: [
    UsuarioEntity,
    GrupoEntity,
    RondaEntity,
    DeudorEntity
  ],
  synchronize: false,
};