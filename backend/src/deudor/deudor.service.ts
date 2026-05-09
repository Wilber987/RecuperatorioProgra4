import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository, IsNull } from "typeorm";
import { DeudorEntity } from "src/models/deudor/deudor";
import { UsuarioEntity } from "src/models/usuario/usuario";
import { DeudorDto } from "./dto/Deudor.dto";

@Injectable()
export class DeudorService {

  constructor(
    @InjectRepository(DeudorEntity)
    private deudorRepo: Repository<DeudorEntity>,

    @InjectRepository(UsuarioEntity)
    private usuarioRepo: Repository<UsuarioEntity>
  ){}

  async getAll(page=1,limit=10){

    const [data,total] = await this.deudorRepo.findAndCount({
      where:{ deletedAt:IsNull() },
      relations:['usuario'],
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

  async create(dto:DeudorDto){

    const usuario = await this.usuarioRepo.findOneBy({id:dto.usuarioId});

    const deudor = this.deudorRepo.create({
      monto:dto.monto,
      estado:dto.estado,
      usuario:usuario!
    });

    return this.deudorRepo.save(deudor);
  }

  async update(id:string,value:any){
    await this.deudorRepo.update(id,value);
    return this.deudorRepo.findOne({
      where:{id},
      relations:['usuario']
    });
  }

  async remove(id:string){
    return this.deudorRepo.softDelete(id);
  }
}