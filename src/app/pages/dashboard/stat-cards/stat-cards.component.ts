import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-stat-cards',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './stat-cards.component.html',
  styleUrl: './stat-cards.component.scss'
})
export class StatCardsComponent {

  statsData = [
    {name: 'Total Revenue', rate: +18, value: '$1,200,000', camparison: 'year' },
    {name: 'Active Users', rate: +5, value: '2500', camparison: 'month' },
    {name: 'Conversion Rate', rate: +0.3, value: '4.2%', camparison: 'month' },
    {name: 'New Signups', rate: -5.3, value: '8200', camparison: 'month' }
  ]

}
