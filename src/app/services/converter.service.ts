import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ConverterService {

  private BASE_URL = 'http://localhost:8080/api/convert';

  constructor(private http: HttpClient) {}

  wordToPdf(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.BASE_URL}/word-to-pdf`, formData);
  }

  download(fileName: string) {
    return `${this.BASE_URL}/download/${fileName}`;
  }

  imagesToPdf(files: File[]) {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    return this.http.post<any>(
      `${this.BASE_URL}/images-to-pdf`,
      formData
    );
  }

  mergePdf(files: File[]) {
  const formData = new FormData();
  files.forEach(f => formData.append('files', f));
  return this.http.post<any>(`${this.BASE_URL}/merge-pdf`, formData);
}

  splitPdf(file: File, from: number, to: number) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('fromPage', from.toString());
    formData.append('toPage', to.toString());
    return this.http.post<any>(`${this.BASE_URL}/split-pdf`, formData);
  }


}

