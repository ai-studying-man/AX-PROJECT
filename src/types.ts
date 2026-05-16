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

export interface DutyEvent {
  id: string;
  memberId: string;
  memberName: string;
  status: Exclude<DutyStatus, 'OFFICE'>;
  date: string;
  startTime: string;
  endTime: string;
  location?: string;
  reason?: string;
  memo?: string;
  updatedAt: string;
}

export interface Team {
  id: string;
  name: string;
  members: string[];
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

export const STATUS_CONFIG: Record<DutyStatus, { label: string; color: string; textColor: string; bgColor: string }> = {
  OFFICE: { label: '사무실', color: 'bg-status-office', textColor: 'text-status-office', bgColor: 'bg-status-office/10' },
  LEAVE: { label: '연가', color: 'bg-status-leave', textColor: 'text-status-leave', bgColor: 'bg-status-leave/10' },
  TRIP: { label: '출장', color: 'bg-status-trip', textColor: 'text-status-trip', bgColor: 'bg-status-trip/10' },
  OUTING: { label: '외출', color: 'bg-status-outing', textColor: 'text-status-outing', bgColor: 'bg-status-outing/10' },
  OTHERS: { label: '기타', color: 'bg-status-others', textColor: 'text-status-others', bgColor: 'bg-status-others/10' },
};
