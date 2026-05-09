import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, IsNull } from "typeorm";
import { RondaEntity } from "src/models/ronda/ronda";
import { GrupoEntity } from "src/models/grupo/grupo";
import { RondaDto } from "./dto/Ronda.dto";

@Injectable()
export class RondaService {

  constructor(
    @InjectRepository(RondaEntity)
    private rondaRepo: Repository<RondaEntity>,

    @InjectRepository(GrupoEntity)
    private grupoRepo: Repository<GrupoEntity>
  ){}

  async getAll(page=1,limit=10){

    const [data,total] = await this.rondaRepo.findAndCount({
      where:{ deletedAt:IsNull() },
      relations:['grupo'],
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

  async create(dto:RondaDto){

    const grupo = await this.grupoRepo.findOneBy({id:dto.grupoId});

    const ronda = this.rondaRepo.create({
      numero:dto.numero,
      fecha:dto.fecha,
      grupo:grupo!
    });

    return this.rondaRepo.save(ronda);
  }

  async update(id:string,value:any){
    await this.rondaRepo.update(id,value);
    return this.rondaRepo.findOne({
      where:{id},
      relations:['grupo']
    });
  }

  async remove(id:string){
    return this.rondaRepo.softDelete(id);
  }
}