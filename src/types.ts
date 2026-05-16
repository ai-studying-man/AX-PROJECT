/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type DutyStatus = 'OFFICE' | 'LEAVE' | 'TRIP' | 'OUTING' | 'OTHERS';

export interface Member {
  id: string;
  name: string;
  rank: string;
  team: string;
  status: DutyStatus;
  statusMessage?: string;
  lastUpdate: string;
  location?: string;
  profileImage?: string;
}

export interface Team {
  id: string;
  name: string;
  members: string[]; // Member IDs
}

export interface Department {
  id: string;
  name: string;
  teams: Team[];
}

export interface Division {
  id: string;
  name: string;
  departments: Department[];
}

export const STATUS_CONFIG: Record<DutyStatus, { label: string; color: string; icon: string }> = {
  OFFICE: { label: '사무실', color: 'bg-status-office', icon: 'UserCheck' },
  LEAVE: { label: '연가', color: 'bg-status-leave', icon: 'Plane' },
  TRIP: { label: '출장', color: 'bg-status-trip', icon: 'Briefcase' },
  OUTING: { label: '외출', color: 'bg-status-outing', icon: 'LogOut' },
  OTHERS: { label: '기타', color: 'bg-status-others', icon: 'MoreHorizontal' },
};
