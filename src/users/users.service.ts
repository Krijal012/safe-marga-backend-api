import {
  Injectable,
  ConflictException,
  NotFoundException
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import * as bcrypt from 'bcryptjs';
import { UpdateUserDto } from './dto/update-user.dto.js';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  // CRUD Operations
  async createUser(createUserDto: CreateUserDto) {

  await this.checkDuplicateUser(createUserDto);

  try {
    const hashedPassword = await bcrypt.hash(
      createUserDto.password,
      12
    );

    const newUser = await this.userModel.create({
      fullName: createUserDto.fullName,
      email: createUserDto.email,
      phoneNumber: createUserDto.phoneNumber,
      password: hashedPassword,
    });

    const responseUser = {
      id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
      password: hashedPassword,
    };

    return {
      message: 'User registered successfully',
      user: responseUser,
    };

  } catch (error: any) {

    if (error.code === 11000) {
      throw new ConflictException(
        'Email or phone number already exists'
      );
    }

    throw error;
  }
}

  async findAllUsers(){
    const users = await this.userModel.find();
    return {
      message: 'Users retrieved successfully',
      count: users.length,
      data: users,
    }
  }

  async findUserByEmail(email: string){
    const user = await this.userModel.findOne({
      email: email,
    });
    return user;
  }

  async checkDuplicateUser(createUserDto: CreateUserDto){

    const existingEmail = await this.findUserByEmail(
      createUserDto.email
    );

    if(existingEmail){
      throw new ConflictException('Email already exists');
    }

    const existingPhone = await this.userModel.findOne({
      phoneNumber: createUserDto.phoneNumber,
    });

    if(existingPhone){
      throw new ConflictException('Phone number already exists')
    }

    return true;
  }

  async findUserById(id: string){
    const user = await this.userModel.findById(id);

    if(!user){
      throw new NotFoundException('User not found');
    }
    return{
      message: 'User retreieved successfully',
      data: user,
    }
  }

  async updateUser(id: string, updateData: UpdateUserDto) {
    const updatedUser = await this.userModel.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      throw new NotFoundException('User not found');
    }

    return {
      message: 'User updated successfully',
      data: updatedUser,
    };
  }

  async deleteUser(id: string) {
  const deletedUser = await this.userModel.findByIdAndDelete(id);

  if (!deletedUser) {
    throw new NotFoundException('User not found');
  }

  return {
    message: 'User deleted successfully',
    data: {
      id: deletedUser._id,
      fullName: deletedUser.fullName,
      email: deletedUser.email,
    },
  };
}
}
