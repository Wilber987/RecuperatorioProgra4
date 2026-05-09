import { IsNotEmpty, IsString, IsEmail } from "class-validator";

export class UsuarioDto {

  @IsString()
  @IsNotEmpty()
  nombre: string;

  @IsEmail()
  email: string;

  @IsString()
  telefono: string;
}