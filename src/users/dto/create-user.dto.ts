import {
    IsString,
    IsNotEmpty,
    IsEmail,
    Matches,
    MinLength,
    MaxLength,
    validate,
    Validate
} from 'class-validator';

import { Expose } from 'class-transformer';
import { MatchPassword } from '../validators/match-password.validator.js';

export class CreateUserDto {

    @IsString()
    @IsNotEmpty()
    @Matches(/.*\S.*/, {
        message: "Full name cannot contain only whitespace",
    })
    @Expose()
    fullName: string;

    @IsString()
    @IsNotEmpty()
    @IsEmail()
    @Expose()
    email: string;

    @IsString()
    @IsNotEmpty()
    @Matches(/^(\+977|977)?9[78]\d{8}$/, {
    message: 'Please enter a valid Nepal mobile number',
    })
    phoneNumber: string;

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
    @Expose()
    password: string;

    @IsString()
    @IsNotEmpty()
    @Validate(MatchPassword)
    confirmPassword: string;
}
