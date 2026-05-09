import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuarioEntity } from "src/models/usuario/usuario";
import { UsuarioController } from "./usuario.controller";
import { UsuarioService } from "./usuario.service";

@Module({
  imports:[TypeOrmModule.forFeature([UsuarioEntity])],
  controllers:[UsuarioController],
  providers:[UsuarioService]
})
export class UsuarioModule {}