import { Component, signal  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConverterService } from '../../services/converter.service';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.html',
  styleUrls: ['./upload.css']
})

export class UploadComponent {

  selectedFile: File | null = null;

  loading = signal(false);
  progress = signal(0);
  resultFileName = signal('');

  constructor(private converterService: ConverterService) {}

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files?.length) {
      this.selectedFile = input.files[0];
    }
  }

  convertWordToPdf() {
    if (!this.selectedFile) return;

    this.loading.set(true);
    this.progress.set(10);
    this.resultFileName.set('');

    const fakeInterval = setInterval(() => {
      if (this.progress() < 90) {
        this.progress.update(v => v + 10);
      }
    }, 300);

    this.converterService.wordToPdf(this.selectedFile).subscribe({
      next: (res: any) => {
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

  download() {
    window.open(
      this.converterService.download(this.resultFileName()),
      '_blank'
    );
  }
}
