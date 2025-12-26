import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { skillsData } from '../../data/skills';
import { experienceData } from '../../data/experience';

@Component({
  selector: 'app-chat-bot',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './chat-bot.html',
  styleUrl: './chat-bot.css'
})
export class ChatBot {

  isOpen = signal(false);
  inputMessage = '';
  messages = signal<{ from: 'user' | 'bot', text: string }[]>([
    { from: 'bot', text: "Hi! I'm Pranav's assistant. Ask me about experience, projects, skills or contact details." }
  ]);

  constructor(private http: HttpClient) {}


  toggleChat() {
    this.isOpen.update(v => !v);
  }

sendMessage() {
  const question = (this.inputMessage || '').trim();
  if (!question) return;

  // Push user message
  this.messages.update(msgs => [...msgs, { from: 'user', text: question }]);
  this.inputMessage = '';

  // Temporary typing indicator
  this.messages.update(msgs => [...msgs, { from: 'bot', text: '🤖 typing...' }]);

  this.generateReply(question);
}

  generateReply(message: string) {
    // If an external API key is provided in environment, try calling it. Otherwise use a local fallback.
    const apiKey = environment?.ai?.apiKey || '';

    const finalize = (reply: string) => {
      // Replace typing indicator (don't mutate original msgs)
      this.messages.update(msgs => {
        const withoutTyping = msgs.slice(0, msgs.length - 1);
        return [...withoutTyping, { from: 'bot', text: reply }];
      });
      this.scrollMessagesToBottom();
    };

    // Local rule-based replies for offline mode
    const localReply = (text: string) => {
      const q = text.toLowerCase();
      if (q.includes('experience') || q.includes('work')) {
        const exp = experienceData()[0];
        return `I work as ${exp.role} at ${exp.company} (${exp.duration}). ${exp.description[0]}`;
      }
      if (q.includes('skills') || q.includes('technologies')) {
        const cats = skillsData();
        const top = cats.slice(0, 2).map(c => `${c.category}: ${c.skills.slice(0,4).map(s=>s.name).join(', ')}`).join(' | ');
        return `My core skills include: ${top}. For details, check the Skills section on the site.`;
      }
      if (q.includes('projects') || q.includes('work') || q.includes('portfolio')) {
        return `I have built projects like NAVYOJNA, Missile, and MyTutor. Visit the Projects page for live demos and GitHub links.`;
      }
      if (q.includes('contact') || q.includes('email') || q.includes('hire')) {
        return `You can reach me via the Contact page or email me at the address on my resume. I respond quickly to collaboration requests.`;
      }
      if (q.includes('resume') || q.includes('cv')) {
        return `You can download my resume from the Resume/Contact section. It lists experience, education, and projects.`;
      }
      // default fallback
      return `Sorry, I don't have a precise answer offline. Ask about experience, skills, projects, or contact details.`;
    };

    if (!apiKey) {
      // No API key configured — respond locally
      setTimeout(() => finalize(localReply(message)), 700 + Math.random() * 800);
      return;
    }

    // If API key exists, attempt generative API call (Google Gemini example)
    const body = {
      contents: [{ role: 'user', parts: [{ text: message }] }]
    };

    this.http.post(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, body)
      .subscribe((result: any) => {
        const reply = result?.candidates?.[0]?.content?.parts?.[0]?.text || localReply(message);
        finalize(reply);
      }, _err => {
        // On error fallback to local reply
        finalize(localReply(message));
      });
  }

  private scrollMessagesToBottom() {
    try {
      const el = document.getElementById('chat-messages');
      if (el) {
        setTimeout(() => {
          el.scrollTop = el.scrollHeight;
        }, 30);
      }
    } catch (e) { /* ignore */ }
  }


}
