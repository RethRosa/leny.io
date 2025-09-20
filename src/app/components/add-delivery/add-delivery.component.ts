import { Component } from '@angular/core'; 
import { DeliveryService } from '../../services/delivery.service';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
@Component({
  selector: 'app-add-delivery',// show html tag that we want to display
  imports: [CommonModule, FormsModule], //to use ngModel,ngif & ngfor
  templateUrl: './add-delivery.component.html',//show html file
  styleUrl: './add-delivery.component.css',//css file
  standalone: true // for switch to other form back and forth 
})
export class AddDeliveryComponent { // declare variable for use
  selectedDrink = '';
  sugarLevel = '';
  drinkSize = '';
  name = '';
  phone = '';
  location = '';
  constructor(private deliveryService: DeliveryService) { }// to Insert the DeliveryService so the component can call its methods.

  add() {
    if (this.selectedDrink && this.sugarLevel && this.drinkSize && this.name && this.phone && this.location) { //check the form if id fill
      this.deliveryService.add({ //send the inputs to the display
        id: 0,
        
        drink: this.selectedDrink,
        sugar: this.sugarLevel,
        size: this.drinkSize,
        name: this.name,
        phone: this.phone,
        location: this.location,

      });
      this.selectedDrink = this.sugarLevel = this.drinkSize = this.name = this.phone = this.location = ''; //automatic clear the form
    }
  }
  clearForm() {
    this.selectedDrink = '';
    this.sugarLevel = '';
    this.drinkSize = '';
    this.name = '';
    this.phone = '';
    this.location = '';
  }
}

