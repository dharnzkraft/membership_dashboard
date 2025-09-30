import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-data-growth',
  standalone: true,
  imports: [NgxChartsModule, CommonModule],
  templateUrl: './data-growth.component.html',
  styleUrl: './data-growth.component.scss'
})
export class DataGrowthComponent {
 colorScheme = {
  name: 'customScheme',
  selectable: true,
  group: ScaleType.Ordinal,
  domain: ['#3479E9', '#DCEBFE', '#C7B42C', '#AAAAAA']
};

  chartData = [
    {
      "name": "Jan",
      "series": [
        { "name": "Low", "value": 480 },
        { "name": "High", "value": 400 }
      ]
    },
    {
      "name": "Feb",
      "series": [
        { "name": "Low", "value": 530 },
        { "name": "High", "value": 470 }
      ]
    },
    {
      "name": "Mar",
      "series": [
        { "name": "Low", "value": 430 },
        { "name": "High", "value": 370 }
      ]
    },
    {
      "name": "Apr",
      "series": [
        { "name": "Low", "value": 480 },
        { "name": "High", "value": 420 }
      ]
    },
    {
      "name": "May",
      "series": [
        { "name": "Low", "value": 420 },
        { "name": "High", "value": 460 }
      ]
    },
    {
      "name": "Jun",
      "series": [
        { "name": "Low", "value": 510 },
        { "name": "High", "value": 460 }
      ]
    },
    {
      "name": "Jul",
      "series": [
        { "name": "Low", "value": 480 },
        { "name": "High", "value": 410 }
      ]
    },
    {
      "name": "Aug",
      "series": [
        { "name": "Low", "value": 490 },
        { "name": "High", "value": 430 }
      ]
    },
    {
      "name": "Sep",
      "series": [
        { "name": "Low", "value": 470 },
        { "name": "High", "value": 420 }
      ]
    },
    {
      "name": "Oct",
      "series": [
        { "name": "Low", "value": 500 },
        { "name": "High", "value": 430 }
      ]
    },
    {
      "name": "Nov",
      "series": [
        { "name": "Low", "value": 540 },
        { "name": "High", "value": 460 }
      ]
    },
    {
      "name": "Dec",
      "series": [
        { "name": "Low", "value": 470 },
        { "name": "High", "value": 390 }
      ]
    }
  ];
}
