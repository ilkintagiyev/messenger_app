import { Controller, Get, Param } from '@nestjs/common';
import { MessagesService } from './message.service';

@Controller('messages')
export class MessagesController {
  constructor(private messagesService: MessagesService) {}

  // 2 user arasında bütün mesajları gətiririk
  @Get(':user1Id/:user2Id')
  async getMessages(
    @Param('user1Id') user1Id: number,
    @Param('user2Id') user2Id: number,
  ) {
    return this.messagesService.getMessagesBetweenUsers(user1Id, user2Id);
  }
}
