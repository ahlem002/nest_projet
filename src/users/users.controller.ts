import { Controller , Get, Post, Put, Delete, Param, Query, Body, Headers, HttpCode, HttpStatus,NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './create-user.dto';

export interface User {
  id: number;
  username: string;
  email: string;
  status: string;
}
@Controller('users')
export class UsersController {
    private users: User[] = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];
@Get()
  findAll(@Query() query: any): User[] {
    if (query && query.status) {
      return this.users.filter(user => user.status === query.status);
    }
    return this.users;
  }

   @Get('active/:status')
  findByStatus(@Param('status') status: string): User[] {
    return this.users.filter(user => user.status === status);
  }
  @Get(':id')
  findOne(@Param('id') id: string): User {
    const user = this.users.find(user => user.id === parseInt(id));
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return user;
  }
     @Post()
  @HttpCode(201)
  create(
    @Body() createUserDto: CreateUserDto,
    @Headers('Authorization') auth: string
  ): User {
    console.log('Authorization header:', auth);
    
    const newUser: User = {
      id: this.users.length + 1,
      username: createUserDto.username,
      email: createUserDto.email,
      status: 'active'
    };
    
    this.users.push(newUser);
    return newUser;
  }

  @Put(':id')
  update(
    @Param('id') id: string, 
    @Body() updateUserDto: CreateUserDto
  ): User {
    const userIndex = this.users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    
    this.users[userIndex] = { 
      ...this.users[userIndex], 
      username: updateUserDto.username,
      email: updateUserDto.email
    };
    
    return this.users[userIndex];
  }
  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string): { success: boolean } {
    const userIndex = this.users.findIndex(user => user.id === parseInt(id));
    if (userIndex === -1) {
      return { success: false };
    }
    
    this.users.splice(userIndex, 1);
    return { success: true };
  }

}
