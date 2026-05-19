export declare class RegisterDto {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class VerifyEmailDto {
    email: string;
    code: string;
}
export declare class RefreshDto {
    refreshToken: string;
}
