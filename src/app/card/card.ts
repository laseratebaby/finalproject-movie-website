import { Component, Input } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-card',
  templateUrl: './card.html',
  styleUrl: './card.css',
  imports: [RouterLink]
})
export class CardComponent {

  @Input() product:any;

}