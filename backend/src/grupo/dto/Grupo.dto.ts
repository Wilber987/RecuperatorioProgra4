import { IsNotEmpty, IsString } from "class-validator";

export class GrupoDto {

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsString()
  descripcion: string;
}