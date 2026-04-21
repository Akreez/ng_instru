import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-instrument',
  imports: [ReactiveFormsModule],
  templateUrl: './instrument.html',
  styleUrl: './instrument.css',
})
export class Instrument {

  private readonly builder = inject(FormBuilder);
  private readonly router = inject(Router);

  instrumentForm: any;

  ngOnInit(){
    this.instrumentForm = this.builder.group({
      name: '',
      type: '',
      itemNumber: '',
      price: '',
      category: ''
    })
  }

  save(){
    console.log(this.instrumentForm.value);
    this.router.navigate(['/note'])
  }
}
