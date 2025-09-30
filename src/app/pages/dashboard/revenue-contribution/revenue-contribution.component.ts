import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NgxChartsModule, ScaleType, PieChartModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-revenue-contribution',
  standalone: true,
  imports: [PieChartModule],
  templateUrl: './revenue-contribution.component.html',
  styleUrl: './revenue-contribution.component.scss'
})
export class RevenueContributionComponent {
   chartData = [
    { name: 'Sales training', value: 384.93 },
    { name: 'Membership Sales', value: 200 },
    { name: 'Income Sales', value: 200 },
    { name: 'Other expenses', value: 200 }
  ];

  colorScheme = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#3479E9', '#3479e9e2','#4882dee2', '#769edfe2', '#DCEBFE']
  };

  total = 1975.33;

 
}
