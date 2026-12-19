import {
  Injectable,
  NotFoundException,
  ConflictException
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './entities/user.entity.js';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  // CRUD Operations

  async createUser(createUserDto: CreateUserDto){
    
    await this.checkDuplicateUser(createUserDto);

    const hashedPassword = await bcrypt.hash(
      createUserDto.password, 12
    );

    const newUser = await this.userModel.create({
      fullName: createUserDto.fullName,
      email: createUserDto.email,
      phoneNumber: createUserDto.phoneNumber,
      password: hashedPassword,
    });

    const safeUser = {
      id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      phoneNumber: newUser.phoneNumber,
    }

    return {
      message: 'User registered successfully',
      user: safeUser,
    };
  }

  async findAllUsers(){
    const users = await this.userModel.find();
    return users;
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
    const userById = await this.userModel.findById(id);
    return userById;
  }

  async updateUser(id: string, updateData: any) {
    const updatedUser = await this.userModel.findByIdAndUpdate(
      id,
      updateData,
      { new: true } //updated document
    );

    return updatedUser;
  }

  async deleteUser(id: string){
    const deletedUser = await this.userModel.findByIdAndDelete(id)
    return deletedUser
  }

  // Temp Sample Users
  private users = [
    {
      id: 1,
      fullName: 'Alex Smith',
      email: 'alex@example.com',
    },
    {
      id: 2,
      fullName: 'Sam Lee',
      email: 'sam@example.com',
    },
  ];

  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return `This action returns all users`;
  }

  register(createUserDto: CreateUserDto){
    const existingUser = this.users.find(
      (user) => user.email === createUserDto.email
    );

    if(existingUser){
      throw new ConflictException('Email already exists');
    }

    return 'User registered successfully';
  }

  findOne(id: number) {
    const user = this.users.find((user) => user.id === id);

    if(!user){
      throw new NotFoundException('User not found');
    }

    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
