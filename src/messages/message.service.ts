import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Message } from './message.entity';
import { User } from 'src/users/users.entity';

@Injectable()
export class MessagesService {
    constructor(
        @InjectRepository(Message)
        private messagesRepo: Repository<Message>,
    ) { }

    async createMessage(sender: User, receiver: User, content: string) {
        const message = this.messagesRepo.create({
            content,
            sender,
            receiver,
        });

        const saved = await this.messagesRepo.save(message);

        const fullMessage = await this.messagesRepo.findOne({
            where: { id: saved.id },
            relations: ['sender', 'receiver'],
        });

        return fullMessage;
    }

    async getMessagesBetweenUsers(user1Id: number, user2Id: number) {
        return this.messagesRepo.find({
            where: [
                { sender: { id: 1 }, receiver: { id: 2 } },
                { sender: { id: 2 }, receiver: { id: 1 } },
            ],
            relations: ['sender', 'receiver'],
            order: { created_at: 'ASC' },
        });
    }
}
