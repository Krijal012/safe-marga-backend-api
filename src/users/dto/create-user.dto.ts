import {
    IsString,
    IsNotEmpty,
    IsEmail,
    Matches,
    MinLength,
    MaxLength
} from 'class-validator';

export class CreateUserDto {

    @IsString()
    @IsNotEmpty()
    @Matches(/.*\S.*/, {
        message: "Full name cannot contain only whitespace",
    })
    fullName: string;

    @IsString()
    @IsNotEmpty()
    @IsEmail()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @MaxLength(32)
    @Matches(/[A-Z]/, {
        message: "Password must contain at least one uppercase letter",
    })
    @Matches(/[a-z]/, {
        message: "Password must contain at least one lowercase letter",
    })
    @Matches(/[0-9]/, {
        message: "Password must contain at least one number",
    })
    @Matches(/[^A-Za-z0-9\s]/, {
    message: "Password must contain at least one special character",
    })
    password: string;
}
