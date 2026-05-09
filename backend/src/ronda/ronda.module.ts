import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RondaEntity } from "src/models/ronda/ronda";
import { GrupoEntity } from "src/models/grupo/grupo";
import { RondaController } from "./ronda.controller";
import { RondaService } from "./ronda.service";

@Module({
  imports:[TypeOrmModule.forFeature([RondaEntity,GrupoEntity])],
  controllers:[RondaController],
  providers:[RondaService]
})
export class RondaModule {}