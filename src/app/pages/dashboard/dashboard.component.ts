import { Component } from '@angular/core';
import { TeamTableComponent } from './team-table/team-table.component';
import { StatCardsComponent } from './stat-cards/stat-cards.component';
import { DataGrowthComponent } from "./data-growth/data-growth.component";
import { RevenueContributionComponent } from "./revenue-contribution/revenue-contribution.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [TeamTableComponent, StatCardsComponent, DataGrowthComponent, RevenueContributionComponent, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

}
