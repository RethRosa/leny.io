import { Component, OnInit } from '@angular/core';// needed to define an Angular component and hook into its lifecycle.
import { DeliveryService } from '../../services/delivery.service';// manages delivery data (CRUD operations).
import { Delivery } from '../../models/delivery.model';// model/interface describing a delivery object.
import { CommonModule } from '@angular/common';// common Angular directives (ngIf, ngFor, etc.).
import { FormsModule } from '@angular/forms';// supports template-driven forms ([(ngModel)]).

@Component({
  selector: 'app-list-delivery',//name of the HTML tag you’ll use (<app-list-delivery>).
  templateUrl: './list-delivery.component.html',//points to the component’s HTML file.
  standalone: true, //means this component does not need to be declared in an Angular module.
  imports: [CommonModule, FormsModule] //lists the modules needed inside this component.
})


export class ListDeliveryComponent implements OnInit {
  deliveries: Delivery[] = []; // array that hold all delivery object
  editingId: number | null = null; // stores the id of the delivery currently being edit
  editModel: Delivery = { id: 0, drink: '', sugar: '', size: '', name: '', phone: '', location: '' };
  // object used to hold value during editing

  constructor(private deliveryService: DeliveryService) {} // to Insert the DeliveryService so the component can call its methods.

  // Runs when the component loads
  ngOnInit(): void { 
    this.refresh(); // call refresh to fetch the current delivery list
  }

  // delete a delivery by id and reload the list
  delete(id: number) {
    this.deliveryService.delete(id);
    this.refresh();
  }
  
  // enter edit
  edit(delivery: Delivery) {
    this.editingId = delivery.id;
    this.editModel = { ...delivery }; // copy all data into edit model
  }

  // select data from edit and update when save
  update() {
    this.deliveryService.update(this.editModel);
    this.editingId = null;
    this.refresh();
  }

  //cancel editing without saving
  cancelEdit() {
    this.editingId = null;
  }

  // refresh the list of delivery
  refresh() {
    this.deliveries = this.deliveryService.getAll();
  }
}
