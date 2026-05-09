import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { GrupoEntity } from "src/models/grupo/grupo";
import { GrupoController } from "./grupo.controller";
import { GrupoService } from "./grupo.service";

@Module({
  imports:[TypeOrmModule.forFeature([GrupoEntity])],
  controllers:[GrupoController],
  providers:[GrupoService]
})
export class GrupoModule {}