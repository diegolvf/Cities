import { Component } from '@angular/core';
import { City } from '../models/city';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-cities-component',
  standalone: false,
  templateUrl: './cities-component.html',
  styleUrl: './cities-component.css'
})
export class CitiesComponent {
  cities: City[] = [];
  formGroupCity: FormGroup;

  constructor(private formBuilder:FormBuilder) {
    this.formGroupCity = formBuilder.group({
      id: [''],
      name: [''],
      population: [''],
      country: [''],
      state: ['']
    });
  }
}
