import { DutyEvent, Member, Division } from './types';

export const MOCK_USER: Member = {
  id: 'user-1',
  name: '정연호',
  rank: '주무관',
  team: '전술통제통신사업팀',
  status: 'OFFICE',
  statusMessage: '과천정부청사 4동 302호',
  lastUpdate: '09:12',
  profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200&h=200',
};

export const MOCK_MEMBERS: Member[] = [
  {
    id: 'm1',
    name: '김철수',
    rank: '팀장',
    team: '전술통제통신사업팀',
    status: 'OFFICE',
    statusMessage: '과천정부청사 4동 302호',
    lastUpdate: '10:24',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: 'm2',
    name: '이영희',
    rank: '사무관',
    team: '전술통제통신사업팀',
    status: 'LEAVE',
    statusMessage: '개인사유 종일',
    lastUpdate: '08:50',
    profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: 'm3',
    name: '박지성',
    rank: '주무관',
    team: '전술통제통신사업팀',
    status: 'TRIP',
    statusMessage: 'ADD 대전 연구소 회의',
    lastUpdate: '09:15',
    profileImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: 'm4',
    name: '최민지',
    rank: '주무관',
    team: '전술통제통신사업팀',
    status: 'OFFICE',
    statusMessage: '과천정부청사 4동 302호',
    lastUpdate: '11:02',
    profileImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200&h=200',
  },
  {
    id: 'm5',
    name: '정진우',
    rank: '주무관',
    team: '전술통제통신사업팀',
    status: 'OUTING',
    statusMessage: '병원 진료 14:00~16:00',
    lastUpdate: '13:45',
    profileImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200',
  },
];

export const MOCK_EVENTS: DutyEvent[] = [
  {
    id: 'evt-1',
    memberId: 'user-1',
    memberName: '정연호',
    status: 'LEAVE',
    date: '2026-05-03',
    startTime: '09:00',
    endTime: '18:00',
    reason: '개인사유',
    updatedAt: '2026-05-02 17:12',
  },
  {
    id: 'evt-2',
    memberId: 'user-1',
    memberName: '정연호',
    status: 'TRIP',
    date: '2026-05-15',
    startTime: '09:00',
    endTime: '18:00',
    location: '서울역',
    updatedAt: '2026-05-14 17:32',
  },
  {
    id: 'evt-3',
    memberId: 'm2',
    memberName: '김도현',
    status: 'LEAVE',
    date: '2026-05-15',
    startTime: '09:00',
    endTime: '18:00',
    reason: '종일',
    updatedAt: '2026-05-10 09:15',
  },
  {
    id: 'evt-4',
    memberId: 'm5',
    memberName: '박민준',
    status: 'OUTING',
    date: '2026-05-21',
    startTime: '14:00',
    endTime: '16:00',
    reason: '병원 진료',
    updatedAt: '2026-05-21 11:30',
  },
];

export const MOCK_ORG: Division[] = [
  {
    id: 'div-1',
    name: '미래전력사업본부',
    departments: [
      {
        id: 'dept-1',
        name: '우주지휘통신사업부',
        teams: [
          { id: 'team-1', name: '우주지휘통신총괄계약팀', members: [] },
          { id: 'team-2', name: '전술통제통신사업팀', members: ['m1', 'm2', 'm3', 'm4', 'm5'] },
          { id: 'team-3', name: '지상지휘통제체계사업팀', members: [] },
          { id: 'team-4', name: '공중통제통신사업팀', members: [] },
        ],
      },
      {
        id: 'dept-2',
        name: '유도무기사업부',
        teams: [
          { id: 'team-5', name: '유도무기총괄계약팀', members: [] },
          { id: 'team-6', name: '지상유도무기사업팀', members: [] },
        ],
      },
    ],
  },
  {
    id: 'div-2',
    name: '기반전력사업본부',
    departments: [
      {
        id: 'dept-3',
        name: '기동사업부',
        teams: [
          { id: 'team-7', name: '기동총괄계약팀', members: [] },
          { id: 'team-8', name: '전차사업팀', members: [] },
        ],
      },
    ],
  },
  {
    id: 'div-3',
    name: '방위사업정책국',
    departments: [
      {
        id: 'dept-4',
        name: '방위사업정책과',
        teams: [{ id: 'team-9', name: '정책총괄팀', members: [] }],
      },
    ],
  },
];
