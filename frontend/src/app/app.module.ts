import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { HomeModule } from './website/home.module';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { RouterModule, RouterLink } from '@angular/router';

import { AppComponent } from './app.component';
import { AboutUsComponent } from './website/about-us/about-us.component';
import { NavBarComponent } from './core/layout/nav-bar/nav-bar.component';
import { FooterComponent } from './core/layout/footer/footer.component';
import { ContactUsComponent } from './website/contact-us/contact-us.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NotFoundComponent } from './website/not-found/not-found.component';
import { ResourcesComponent } from './website/resources/resources.component';
import { ResourcesModule } from './website/resources/resources.module';


@NgModule({
  declarations: [
    AppComponent,
    AboutUsComponent,
    NavBarComponent,
    FooterComponent,
    ContactUsComponent,
    NotFoundComponent,
  ],
  imports: [
    AppRoutingModule,
    BrowserAnimationsModule,
    BrowserModule,
    HomeModule,
    HttpClientModule,
    ReactiveFormsModule,
    RouterLink,
    RouterModule,
    ResourcesModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
