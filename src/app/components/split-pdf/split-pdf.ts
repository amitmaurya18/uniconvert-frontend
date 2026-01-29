import { Component, signal } from '@angular/core';
import { ConverterService } from '../../services/converter.service';

@Component({
  selector: 'app-split-pdf',
  standalone: true,
  templateUrl: './split-pdf.html'
})
export class SplitPdfComponent {

  file!: File;

  from = signal(1);
  to = signal(1);
  loading = signal(false);
  progress = signal(0);
  resultFile = signal('');

  constructor(private service: ConverterService) {}

  select(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files) this.file = input.files[0];
  }

  split() {
    this.loading.set(true);
    this.progress.set(10);
    this.resultFile.set('');

    const fakeInterval = setInterval(() => {
      if (this.progress() < 90) {
        this.progress.update(v => v + 10);
      }
    }, 300);


    // this.service.splitPdf(this.file, this.from(), this.to())
    //   .subscribe(res => this.resultFile.set(res.downloadPath));

    this.service.splitPdf(this.file, this.from(), this.to()).subscribe({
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

  download() {
    window.open(this.service.download(this.resultFile()), '_blank');
  }
}
