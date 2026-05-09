import { IsNotEmpty, IsNumber, IsUUID, IsString } from "class-validator";

export class DeudorDto {

  @IsNumber()
  monto: number;

  @IsString()
  estado: string;

  @IsUUID()
  usuarioId: string;
}