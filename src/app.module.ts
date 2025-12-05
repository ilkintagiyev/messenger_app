import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/user.module';
import { User } from './users/users.entity';
import { Message } from './messages/message.entity';
import { MessagesModule } from './messages/message.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'ilkin3719',
      database: 'messenger_app',
      entities: [User,Message],
      synchronize: true,
    }),
    UsersModule,
    MessagesModule
  ],
})
export class AppModule { }
