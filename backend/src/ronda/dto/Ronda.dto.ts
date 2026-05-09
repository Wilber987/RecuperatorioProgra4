import { IsNotEmpty, IsNumber, IsUUID, IsDateString } from "class-validator";

export class RondaDto {

  @IsNumber()
  numero: number;

  @IsDateString()
  fecha: Date;

  @IsUUID()
  grupoId: string;
}