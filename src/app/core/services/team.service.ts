import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { TeamMember } from '../models/team-member.model';

const STORAGE_KEY = 'lendastack_team_v1';

@Injectable({ providedIn: 'root' })
export class TeamService {
  private _members$ = new BehaviorSubject<TeamMember[]>(this.loadFromStorage());

  readonly members$: Observable<TeamMember[]> = this._members$.asObservable();

  private loadFromStorage(): TeamMember[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return JSON.parse(raw) as TeamMember[];
    } catch (err) {
      console.error('Failed to load team from localStorage', err);
      return [];
    }
  }

  private saveToStorage(members: TeamMember[]) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    } catch (err) {
      console.error('Failed to save team to localStorage', err);
    }
  }

  getAll(): TeamMember[] {
    return this._members$.getValue();
  }

  add(member: TeamMember) {
    const current = this.getAll();
    const next = [...current, member];
    this._members$.next(next);
    this.saveToStorage(next);
  }

  update(updated: TeamMember) {
    const next = this.getAll().map(m => m.id === updated.id ? { ...updated, updatedAt: new Date().toISOString() } : m);
    this._members$.next(next);
    this.saveToStorage(next);
  }

  delete(id: string) {
    const next = this.getAll().filter(m => m.id !== id);
    this._members$.next(next);
    this.saveToStorage(next);
  }


  clear() {
    this._members$.next([]);
    localStorage.removeItem(STORAGE_KEY);
  }
}
