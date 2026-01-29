import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html'
})
export class App implements OnInit {

  darkMode = signal(false);

  ngOnInit() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
      this.enableDarkMode();
    }
  }

  toggleDarkMode() {
    this.darkMode()
      ? this.disableDarkMode()
      : this.enableDarkMode();
  }

  enableDarkMode() {
    document.body.classList.add('dark-mode');
    this.darkMode.set(true);
    localStorage.setItem('darkMode', 'true');
  }

  disableDarkMode() {
    document.body.classList.remove('dark-mode');
    this.darkMode.set(false);
    localStorage.setItem('darkMode', 'false');
  }
}
