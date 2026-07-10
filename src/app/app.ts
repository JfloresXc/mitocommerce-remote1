import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SharedTitleService } from 'shared-library';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly titleModel = signal('mitocommerce-remote1');
  sharedTitleService = inject(SharedTitleService)

  updateTitle() {
    this.sharedTitleService.setTitle(this.titleModel());
  }


}
