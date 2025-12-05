// src/messages/messages.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Message } from './message.entity';
import { UsersModule } from 'src/users/user.module';
import { MessagesService } from './message.service';
import { MessagesGateway } from './message.gateaway';
import { MessagesController } from './message.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Message]), UsersModule],
    providers: [MessagesService, MessagesGateway],
    controllers: [MessagesController],
    exports: [MessagesService],
})
export class MessagesModule { }
