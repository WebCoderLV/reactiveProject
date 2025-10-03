import { JsonPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-array',
  standalone: true,
  imports: [ReactiveFormsModule, JsonPipe],
  templateUrl: './form-array.html',
  styleUrl: './form-array.css',
})
export class FormArray {
  fb = inject(FormBuilder);

  private createFormGroup() {
    return this.fb.group({
      name: [''],
      quantity: [0],
      price: [0],
    });
  }

  itemArray = this.fb.array([this.createFormGroup()]);

  reactiveForm = this.fb.group({
    items: this.itemArray,
  });

  itemControls = signal(this.itemArray.controls);

  submit() {
    console.log(this.reactiveForm.value);
  }
  addItem() {
    this.itemArray.push(this.createFormGroup());
    this.itemControls.set([...this.itemArray.controls]);
  }
  removeItem(index: number) {
    this.itemArray.removeAt(index);
    this.itemControls.set([...this.itemArray.controls]);
  }
}
