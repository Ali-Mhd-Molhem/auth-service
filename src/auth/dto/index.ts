export class RegisterDto {
  email: string;
  password: string;
}

export class LoginDto {
  email: string;
  password: string;
}

export class ValidateTokenDto {
  token: string;
}

export class UserResponseDto {
  id: string;
  email: string;
  createdAt: Date;
}

export class AuthResponseDto {
  message: string;
  user: UserResponseDto;
  accessToken: string;
  refreshToken: string;
}

export class ValidateResponseDto {
  valid: boolean;
  user?: UserResponseDto;
}

export class UserExistsResponseDto {
  exists: boolean;
  user?: UserResponseDto;
}
