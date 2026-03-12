import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';
import { timeout } from 'rxjs';
import { EmailService } from 'src/app/services/email.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent {

  contactForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private emailService: EmailService
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      message: ['', Validators.required],
      honeypot: [''] // Hidden field for spam bots
    });
  }

  submitEmail() {
    if (this.contactForm.valid) {
      const formValue = this.contactForm.value;

      // Verificación antispam
      if (formValue.honeypot) {
        this.emailFailure();
        setTimeout(() => {
          this.contactForm.reset();
        }, 2500);
        return;
      }

      // Enviar al backend
      this.emailService.sendEmail({
        name: formValue.name,
        email: formValue.email,
        message: formValue.message
      }).subscribe({
        next: () => this.emailSuccess(),
        error: () => this.emailFailure()
      });

    } else {
      this.emailFailure();
    }
  }

  emailSuccess() {
    Swal.fire({
      position: 'top-end',
      title: `Gracias! ${this.contactForm.value.name}`,
      text: "Tu mensaje fué enviado exitosamente!",
      icon: "success",
      showConfirmButton: false,
      timer: 2500
    });
    setTimeout(() => {
      this.contactForm.reset();
    }, 2500);
  }

  emailFailure() {
    Swal.fire({
      position: 'top-end',
      title: "Oops!",
      text: "Hubo un error al enviar tu mensaje.",
      icon: "error",
      showConfirmButton: false,
      timer: 2500
    });
  }

}
