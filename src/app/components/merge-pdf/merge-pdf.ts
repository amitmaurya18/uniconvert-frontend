import { Component, signal } from '@angular/core';
import { DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { ConverterService } from '../../services/converter.service';

@Component({
  selector: 'app-merge-pdf',
  standalone: true,
  imports: [DragDropModule],
  templateUrl: './merge-pdf.html'
})
export class MergePdfComponent {

  files = signal<File[]>([]);
  loading = signal(false);
  progress = signal(0);
  resultFile = signal('');

  constructor(private service: ConverterService) {}

  select(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.files.set(Array.from(input.files));
    }
  }

  drop(event: any) {
    const arr = [...this.files()];
    moveItemInArray(arr, event.previousIndex, event.currentIndex);
    this.files.set(arr);
  }

  merge() {
    if (this.files().length < 2) return;
    this.loading.set(true);
    this.progress.set(10);
    this.resultFile.set('');

     const fakeInterval = setInterval(() => {
      if (this.progress() < 90) {
        this.progress.update(v => v + 10);
      }
    }, 300);

    this.service.mergePdf(this.files()).subscribe({
      next: (res) => {
        clearInterval(fakeInterval);
        this.progress.set(100);
        this.resultFile.set(res.downloadPath);
        setTimeout(() => this.loading.set(false), 400);
      },
      error: () => {
        clearInterval(fakeInterval);
        this.loading.set(false);
        alert('Conversion failed');
      }
    });
  }

  removeFile(index: number) {
  const updated = [...this.files()];
  updated.splice(index, 1);
  this.files.set(updated);
}

  download() {
    window.open(this.service.download(this.resultFile()), '_blank');
  }
}
