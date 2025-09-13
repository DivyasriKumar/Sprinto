import { Component } from '@angular/core';
import { MyAPIServiceService } from '../my-apiservice.service';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  constructor(private apiService: MyAPIServiceService) {}
  messages: { sender: 'user' | 'bot'; text: string }[] = [];

  handleMessage(query: string) {
   
    this.messages.push({ sender: 'user', text: query });
    this.apiService.sendText('Hi');
 // need answer from API
    setTimeout(() => {
      this.messages.push({ sender: 'bot', text: `You said: "${query}"` });
    }, 1000);
  }
}
