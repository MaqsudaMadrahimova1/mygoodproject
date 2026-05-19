import { IsEmail, IsString, MinLength, IsOptional, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'Ali Valiyev', description: 'Foydalanuvchining to\'liq ismi' })
  @IsString()
  fullName: string;

  @ApiProperty({ example: 'ali@email.com', description: 'Elektron pochta manzili' })
  @IsEmail({}, { message: 'Noto\'g\'ri email formati' })
  email: string;

  @ApiProperty({ example: '+998901234567', required: false })
  @IsOptional()
  @IsString()
  phone?: string;

  @ApiProperty({ 
    example: 'Password123!', 
    description: 'Kamida 8 belgi, 1 ta katta harf, 1 ta son va 1 ta maxsus belgi' 
  })
  @IsString()
  @MinLength(8, { message: 'Parol kamida 8 ta belgidan iborat bo\'lishi kerak' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/, {
    message: 'Parol juda oddiy! Unda kamida 1 ta katta harf, 1 ta kichik harf, 1 ta maxsus belgi va 1 ta son bo\'lishi shart.',
  })
  password: string;
} // <-- RegisterDto shu yerda yopildi

export class LoginDto {
  @ApiProperty({ example: 'ali@email.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'Password123!' })
  @IsString()
  password: string;
}

export class VerifyEmailDto {
  @ApiProperty({ example: 'ali@email.com' })
  @IsEmail({}, { message: 'Noto\'g\'ri email formati' })
  email: string;

  @ApiProperty({ example: '123456' })
  @IsString()
  @MinLength(6, { message: 'Kod 6 ta belgidan iborat bo\'lishi kerak' })
  code: string;
}

export class RefreshDto {
  @ApiProperty({ description: 'Yangilash tokeni (Refresh Token)' })
  @IsString()
  refreshToken: string;
}