import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UsuarioModule } from './usuario/usuario.module';
import { GrupoModule } from './grupo/grupo.module';
import { RondaModule } from './ronda/ronda.module';
import { DeudorModule } from './deudor/deudor.module';

import { configDB } from './config/database.ts';

@Module({
  imports: [
    TypeOrmModule.forRoot(configDB),
    UsuarioModule,
    GrupoModule,
    RondaModule,
    DeudorModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}