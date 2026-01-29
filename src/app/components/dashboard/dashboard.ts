import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {

  tools = [
    {
      title: 'Word to PDF',
      desc: 'Convert Word documents to PDF',
      route: '/word-to-pdf',
      icon: '📄',
      color: 'bg-primary'
    },
    {
      title: 'Image to PDF',
      desc: 'Convert images into a PDF',
      route: '/image-to-pdf',
      icon: '🖼️',
      color: 'bg-success'
    },
    {
      title: 'Merge PDF',
      desc: 'Merge multiple PDFs into one',
      route: '/merge-pdf',
      icon: '📚',
      color: 'bg-warning'
    },
    {
      title: 'Split PDF',
      desc: 'Split PDF pages easily',
      route: '/split-pdf',
      icon: '✂️',
      color: 'bg-danger'
    }
  ];

  constructor(private router: Router) {}

  goTo(route: string) {
    this.router.navigate([route]);
  }
}
