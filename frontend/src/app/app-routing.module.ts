import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './website/home/home.component';
import { AboutUsComponent } from './website/about-us/about-us.component';
import { ContactUsComponent } from './website/contact-us/contact-us.component';
import { PrivacyPolicyComponent } from './website/privacy-policy/privacy-policy.component';
import { TermsConditionsComponent } from './website/terms-conditions/terms-conditions.component';
import { NotFoundComponent } from './website/not-found/not-found.component';
import { ResourcesComponent } from './website/resources/resources.component';


const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'inicio', component: HomeComponent},
  {path: 'nosotros', component: AboutUsComponent},
  {path: 'contacto', component: ContactUsComponent},
  {path: 'recursos', component: ResourcesComponent},
  {path: 'politicas-de-privacidad', component: PrivacyPolicyComponent},
  {path: 'terminos-condiciones', component: TermsConditionsComponent},
  { path: 'not-found', component: NotFoundComponent },
  { path: '**', redirectTo: 'not-found' }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
