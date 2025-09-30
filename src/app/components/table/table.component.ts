import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

export interface TableColumn {
  field: string;
  header: string;
  isArray?: boolean;
  isStatus?: boolean;
}

export interface TableAction {
  label: string;
  icon?: string;
  colorClass?: string;
  action: string; 
}

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})



export class TableComponent {
   @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() actions: TableAction[] = []; 
  @Input() pageSize: number = 5;
  @Input() currentPage: number = 1;
  @Output() actionClick = new EventEmitter<{ action: string; row: any }>();
  colors = ['bg-purple-200  text-purple-500', 'bg-green-200  text-green-500', 'bg-blue-200  text-blue-500'];

  get paginatedData() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.data.slice(start, start + this.pageSize);
  }

  onActionClick(action: string, row: any) {
    this.actionClick.emit({ action, row });
  }


   getArrayPreview(array: string[]): string[] {
    if (!array || array.length === 0) return [];
    if (array.length <= 3) {
      return array;
    } else {
      return [...array.slice(0, 3), `+${array.length - 3}`];
    }
  }

  getStatusClasses(status: string): string {
    if (status?.toLowerCase() === 'active') {
      return 'bg-green-100 text-green-700 px-2 py-1 rounded-full text-sm font-medium';
    }
    if (status?.toLowerCase() === 'inactive') {
      return 'bg-red-100 text-red-700 px-2 py-1 rounded-full text-sm font-medium';
    }
    return 'bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-sm font-medium';
  }

  get totalPages(): number {
    return Math.ceil(this.data.length / this.pageSize);
  }

  get pages(): number[] {
    return Array(this.totalPages).fill(0).map((_, i) => i + 1);
  }
}
