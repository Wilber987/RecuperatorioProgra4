import { Controller, Get, Post, Put, Delete, Body, Param, Query } from "@nestjs/common";
import { UsuarioService } from "./usuario.service";
import { UsuarioDto } from "./dto/Usuario.dto";

@Controller('usuario')
export class UsuarioController {

  constructor(private readonly usuarioService:UsuarioService){}

  @Get()
  findAll(
    @Query('page') page=1,
    @Query('limit') limit=10,
    @Query('search') search=''
  ){
    return this.usuarioService.getAll(page,limit,search);
  }

  @Post()
  create(@Body() dto:UsuarioDto){
    return this.usuarioService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id:string,@Body() value:any){
    return this.usuarioService.update(id,value);
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return this.usuarioService.remove(id);
  }
}