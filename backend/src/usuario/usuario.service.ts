import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, IsNull, Like } from "typeorm";
import { UsuarioEntity } from "src/models/usuario/usuario";
import { UsuarioDto } from "./dto/Usuario.dto";

@Injectable()
export class UsuarioService {

  constructor(
    @InjectRepository(UsuarioEntity)
    private usuarioRepo: Repository<UsuarioEntity>
  ) {}

  async getAll(page=1,limit=10,search='') {

    const where:any = { deletedAt: IsNull() };

    if(search !== ''){
      where.nombre = Like(`%${search}%`);
    }

    const [data,total] = await this.usuarioRepo.findAndCount({
      where,
      skip:(page-1)*limit,
      take:limit,
      order:{createdAt:'DESC'}
    });

    return {
      data,
      total,
      page,
      limit,
      lastPage: Math.ceil(total/limit)
    };
  }

  async create(dto:UsuarioDto){
    const user = this.usuarioRepo.create(dto);
    return this.usuarioRepo.save(user);
  }

  async update(id:string,value:any){
    await this.usuarioRepo.update(id,value);
    return this.usuarioRepo.findOneBy({id});
  }

  async remove(id:string){
    return this.usuarioRepo.softDelete(id);
  }
}