import { Component, signal } from '@angular/core';
import { DragDropModule, CdkDragDrop, moveItemInArray } from '@angular/cdk/drag-drop';
import { ConverterService } from '../../services/converter.service';

@Component({
  selector: 'app-image-to-pdf',
  standalone: true,
  imports: [DragDropModule],
  templateUrl: './image-to-pdf.html',
  styleUrls: ['./image-to-pdf.css']
})
export class ImageToPdfComponent {

  selectedFiles = signal<File[]>([]);

  loading = signal(false);
   progress = signal(0);
  resultFileName = signal('');

  constructor(private converterService: ConverterService) {}

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.selectedFiles.set(Array.from(input.files));
    }
  }

  drop(event: CdkDragDrop<File[]>) {
    const files = [...this.selectedFiles()];
    moveItemInArray(files, event.previousIndex, event.currentIndex);
    this.selectedFiles.set(files);
  }

  convert() {
    if (this.selectedFiles().length === 0) return;

    this.loading.set(true);
    this.progress.set(10);
    this.resultFileName.set('');

     const fakeInterval = setInterval(() => {
      if (this.progress() < 90) {
        this.progress.update(v => v + 10);
      }
    }, 300);

    this.converterService.imagesToPdf(this.selectedFiles()).subscribe({
      next: (res) => {
        clearInterval(fakeInterval);
        this.progress.set(100);
        this.resultFileName.set(res.downloadPath);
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
  const updated = [...this.selectedFiles()];
  updated.splice(index, 1);
  this.selectedFiles.set(updated);
}

  download() {
    window.open(
      this.converterService.download(this.resultFileName()),
      '_blank'
    );
  }
}
