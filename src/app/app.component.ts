import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { interval } from 'rxjs';

interface Reminder {
  text: string;
  time: string; // HH:mm
  crossed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  currentTime: Date = new Date();

  reminderText: string = '';
  reminderTime: string = '';

  reminders: Reminder[] = [];

  ngOnInit(): void {
    interval(1000).subscribe(() => {
      this.currentTime = new Date();
      this.checkReminders();
    });
  }

  addReminder(): void {
    if (!this.reminderText || !this.reminderTime) return;

    this.reminders.push({
      text: this.reminderText,
      time: this.reminderTime,
      crossed: false
    });

    this.reminderText = '';
    this.reminderTime = '';
  }

  checkReminders(): void {
    const now = this.currentTime.toTimeString().slice(0, 5);

    this.reminders.forEach(reminder => {
      if (now >= reminder.time) {
        reminder.crossed = true;
      }
    });
  }
}
