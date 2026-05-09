import { Controller, Get, Post, Put, Delete, Body, Param, Query } from "@nestjs/common";
import { RondaService } from "./ronda.service";
import { RondaDto } from "./dto/Ronda.dto";

@Controller('ronda')
export class RondaController {

  constructor(private readonly rondaService:RondaService){}

  @Get()
  findAll(
    @Query('page') page=1,
    @Query('limit') limit=10
  ){
    return this.rondaService.getAll(page,limit);
  }

  @Post()
  create(@Body() dto:RondaDto){
    return this.rondaService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id:string,@Body() value:any){
    return this.rondaService.update(id,value);
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return this.rondaService.remove(id);
  }
}