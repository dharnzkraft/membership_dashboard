import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { TeamMember } from '../../core/models/team-member.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-team-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './team-form.component.html',
  styleUrl: './team-form.component.scss'
})
export class TeamFormComponent implements OnInit {
  @Input() initial?: TeamMember | null; 
  @Output() save = new EventEmitter<Partial<TeamMember>>();
  @Output() cancel = new EventEmitter<void>();

  form!: FormGroup;
  get isEdit() { return !!this.initial; }

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.form = this.fb.group({
      name: [this.initial?.name ?? '', [Validators.required, Validators.minLength(2)]],
      role: [this.initial?.role ?? '', Validators.required],
      email: [this.initial?.email ?? '', [Validators.email]],
      phone: [this.initial?.phone ?? ''],
      tags: [this.initial?.tags?.join(', ') ?? ''],
      status: [this.initial?.status ?? '', [Validators.required] ]
    });
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }

    const val = this.form.value;
    const payload: Partial<TeamMember> = {
      name: val.name.trim(),
      role: val.role.trim(),
      email: val.email?.trim(),
      phone: val.phone?.trim(),
      status: val.status?.trim(),
      tags: (val.tags || '').split(',').map((t: string) => t.trim()).filter(Boolean),
    };
    this.save.emit(payload);
  }

  onCancel() {
    this.cancel.emit();
  }
}
