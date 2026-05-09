import { Controller, Get, Post, Put, Delete, Body, Param, Query } from "@nestjs/common";
import { DeudorService } from "./deudor.service";
import { DeudorDto } from "./dto/Deudor.dto";

@Controller('deudor')
export class DeudorController {

  constructor(private readonly deudorService:DeudorService){}

  @Get()
  findAll(
    @Query('page') page=1,
    @Query('limit') limit=10
  ){
    return this.deudorService.getAll(page,limit);
  }

  @Post()
  create(@Body() dto:DeudorDto){
    return this.deudorService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id:string,@Body() value:any){
    return this.deudorService.update(id,value);
  }

  @Delete(':id')
  remove(@Param('id') id:string){
    return this.deudorService.remove(id);
  }
}