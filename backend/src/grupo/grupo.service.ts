import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, IsNull, Like } from "typeorm";
import { GrupoEntity } from "src/models/grupo/grupo";
import { GrupoDto } from "./dto/Grupo.dto";

@Injectable()
export class GrupoService {

  constructor(
    @InjectRepository(GrupoEntity)
    private grupoRepo: Repository<GrupoEntity>
  ) {}

  async getAll(page=1,limit=10,search=''){

    const where:any = { deletedAt: IsNull() };

    if(search !== ''){
      where.nombre = Like(`%${search}%`);
    }

    const [data,total] = await this.grupoRepo.findAndCount({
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

  async findOne(id:string){
    return this.grupoRepo.findOne({
      where:{id},
      relations:['rondas']
    });
  }

  async create(dto:GrupoDto){
    const grupo = this.grupoRepo.create(dto);
    return this.grupoRepo.save(grupo);
  }

  async update(id:string,value:any){
    await this.grupoRepo.update(id,value);
    return this.findOne(id);
  }

  async remove(id:string){
    return this.grupoRepo.softDelete(id);
  }

  async restore(id:string){
    return this.grupoRepo.restore(id);
  }
}