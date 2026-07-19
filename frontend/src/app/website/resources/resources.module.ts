import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResourcesComponent } from './resources.component';

@NgModule({
  declarations: [ResourcesComponent],
  imports: [CommonModule],
  exports: [ResourcesComponent], // para poder usar <app-resources> en otros módulos
})
export class ResourcesModule {}
