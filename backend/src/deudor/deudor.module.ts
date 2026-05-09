import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DeudorEntity } from "src/models/deudor/deudor";
import { UsuarioEntity } from "src/models/usuario/usuario";
import { DeudorController } from "./deudor.controller";
import { DeudorService } from "./deudor.service";

@Module({
  imports:[TypeOrmModule.forFeature([DeudorEntity,UsuarioEntity])],
  controllers:[DeudorController],
  providers:[DeudorService]
})
export class DeudorModule {}