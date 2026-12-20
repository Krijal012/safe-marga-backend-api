import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type UserDocument = HydratedDocument<User>;

@Schema({
    timestamps: true,
    collection: 'users'
})

export class User {

    @Prop({
        required: true,
        trim: true
    })
    fullName: string;

    @Prop({
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    })
    email: string;

    @Prop({
        required: true,
        unique: true,
        trim: true
    })
    phoneNumber: string;

    @Prop({
        required: true,
        minlength: 60,
        maxlength: 60,
        select: false
    })
    password: string;
}

export const UserSchema = SchemaFactory.createForClass(User);