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


@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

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
