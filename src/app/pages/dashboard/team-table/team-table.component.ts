import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Observable, map } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { TeamFormComponent } from '../../../components/team-form/team-form.component';
import { TeamMember } from '../../../core/models/team-member.model';
import { TeamService } from '../../../core/services/team.service';
import { TableAction, TableComponent } from "../../../components/table/table.component";

@Component({
  selector: 'app-team-table',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule, TeamFormComponent, TableComponent],
  templateUrl: './team-table.component.html',
  styleUrl: './team-table.component.scss'
})

export class TeamTableComponent implements OnInit {
  columns = [
    { field: 'name', header: 'Name' },
    { field: 'status', header: 'Status ↓', isStatus: true },
    { field: 'role', header: 'Role' },
    { field: 'email', header: 'Email' },
    { field: 'tags', header: 'Teams', isArray: true },
  ];

   actions: TableAction[] = [
    { label: 'assets/images/delete.svg', action: 'delete' },
    { label: 'assets/images/edit.svg', action: 'edit' },
  ];
  members$!: Observable<TeamMember[]>; 
  page = 1;
  pageSize = 6;
  total = 0;
  pageItems: TeamMember[] = [];
  colors = ['bg-purple-200  text-purple-500', 'bg-green-200  text-green-500', 'bg-blue-200  text-blue-500'];

  editing?: TeamMember | null = null;
  adding = false;
  search = '';

  constructor(private teamService: TeamService) {}

  ngOnInit() {
    this.members$ = this.teamService.members$;

    
    this.members$.subscribe(list => {
      this.total = list.length;
      this.renderPage(list);
    });
  }

  renderPage(list: TeamMember[]) {
    const filtered = this.filterList(list);
    this.total = filtered.length;
    const start = (this.page - 1) * this.pageSize;
    this.pageItems = filtered.slice(start, start + this.pageSize);

    console.log(this.pageItems, 'items')
  }

  filterList(list: TeamMember[]) {
    if (!this.search) return list;
    const q = this.search.toLowerCase();
    return list.filter(m => m.name.toLowerCase().includes(q) || (m.role || '').toLowerCase().includes(q) || (m.email || '').toLowerCase().includes(q));
  }

  onPageChange(newPage: number) {
    this.page = newPage;
    this.teamService.members$.pipe(map(list => list)).subscribe(list => this.renderPage(list)).unsubscribe();
  }

  onAdd() {
    this.adding = true;
    this.editing = null;
  }

  onEdit(item: TeamMember) {
    this.editing = item;
    this.adding = false;
  }

  onDelete(id: string) {
    if (!confirm('Delete member?')) return;
    this.teamService.delete(id);
  }

  onAction(event: { action: string; row: any }) {
    console.log('Action:', event.action, 'Row:', event.row);
    switch (event?.action) {
      case "edit":
        this.editing = event.row;
        this.adding = false;
        break;
      case "delete":
        if (!confirm('Delete member?')) return;
        this.teamService.delete(event.row.id);
    }
    return ;
  }

  onSaveFromForm(payload: Partial<TeamMember>) {
    if (this.editing) {
      const updated: TeamMember = { ...this.editing, ...payload, updatedAt: new Date().toISOString() };
      this.teamService.update(updated);
      this.editing = null;
    } else {
      const newMember: TeamMember = {
        id: (typeof crypto !== 'undefined' && 'randomUUID' in crypto) ? (crypto as any).randomUUID() : uuidv4(),
        name: payload.name || 'Anon',
        role: payload.role || 'Member',
        email: payload.email,
        phone: payload.phone,
        tags: payload.tags || [],
        status: payload.status || 'Inactive',
        createdAt: new Date().toISOString()
      };
      this.teamService.add(newMember);
      this.members$.subscribe(list => {
      this.total = list.length;
      this.renderPage(list);
    });
      this.adding = false;
    }
    this.page = 1;
  }

  onCancelForm() {
    this.adding = false;
    this.editing = null;
  }

  onSearchChange(term: string) {
    this.search = term;
    this.page = 1;
    this.teamService.members$.pipe(map(list => list)).subscribe(list => this.renderPage(list)).unsubscribe();
  }

}
