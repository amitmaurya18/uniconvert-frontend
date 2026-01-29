import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { UploadComponent } from './components/upload/upload';
import { ImageToPdfComponent } from './components/image-to-pdf/image-to-pdf';
import { MergePdfComponent } from './components/merge-pdf/merge-pdf';
import { SplitPdfComponent } from './components/split-pdf/split-pdf';

export const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'word-to-pdf', component: UploadComponent },
  { path: 'image-to-pdf', component: ImageToPdfComponent },
  { path: 'merge-pdf', component: MergePdfComponent },
  { path: 'split-pdf', component: SplitPdfComponent },
  { path: '**', redirectTo: '' }
];

