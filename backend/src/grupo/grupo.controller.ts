import { Controller, Get, Post, Put, Delete, Body, Param, Query } from "@nestjs/common";
import { GrupoService } from "./grupo.service";
import { GrupoDto } from "./dto/Grupo.dto";

@Controller('grupo')
export class GrupoController {

  constructor(private readonly grupoService:GrupoService){}

  @Get()
  findAll(
    @Query('page') page=1,
    @Query('limit') limit=10,
    @Query('search') search=''
  ){
    return this.grupoService.getAll(page,limit,search);
  }

  @Post()
  create(@Body() dto:GrupoDto){
    return this.grupoService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id:string,@Body() value:any){
    return this.grupoService.update(id,value);
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return this.grupoService.remove(id);
  }
}