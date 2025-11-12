import { 
  IsString, 
  IsEmail, 
  IsNotEmpty, 
  MinLength,
  MaxLength 
} from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Le nom d\'utilisateur doit être une chaîne de caractères' })
  @IsNotEmpty({ message: 'Le nom d\'utilisateur est obligatoire' })
  @MinLength(3, { message: 'Le nom d\'utilisateur doit contenir au moins 3 caractères' })
  @MaxLength(20, { message: 'Le nom d\'utilisateur ne peut pas dépasser 20 caractères' })
  username: string;

  @IsEmail({}, { message: 'L\'email doit être une adresse email valide' })
  @IsNotEmpty({ message: 'L\'email est obligatoire' })
  email: string;
}