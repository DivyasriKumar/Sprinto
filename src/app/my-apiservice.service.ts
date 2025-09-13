import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class MyAPIServiceService {
  response: any;

  constructor(private http: HttpClient) { 
  }
  sendText(text: string) {
    this.http.post<{ reply: string }>(
    'https://127.0.0.1:4040', // ✅ Use actual ngrok public URL
    text,
    { headers: { 'Content-Type': 'text/plain' } }
  ).subscribe({
    next: (response) => {
      console.log('✅ API Response:', response);
      this.response = response; // Optional: store it if needed
    },
    error: (err) => {
      console.error('❌ API Error:', err);
    }
  });
}
}
