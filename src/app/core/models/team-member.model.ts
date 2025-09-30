export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email?: string;
  phone?: string;
  tags?: string[]; 
  status?: string;
  createdAt: string;
  updatedAt?: string;
}
