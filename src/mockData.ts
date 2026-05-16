import { Member, Division } from './types';

export const MOCK_USER: Member = {
  id: 'user-1',
  name: '정연호',
  rank: '주무관',
  team: '전술통제통신사업팀',
  status: 'OFFICE',
  lastUpdate: '2026-05-16 09:12',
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
    statusMessage: '개인사유 (종일)',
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
    statusMessage: '병원 진료 (14:00~16:00)',
    lastUpdate: '13:45',
    profileImage: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200',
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
          { id: 'team-1', name: '위성사업팀', members: [] },
          { id: 'team-2', name: '전술통제통신사업팀', members: ['m1', 'm2', 'm3', 'm4', 'm5'] },
          { id: 'team-3', name: '지상지휘통제체계사업팀', members: [] },
          { id: 'team-4', name: '공중통제통신사업팀', members: [] },
        ]
      },
      {
        id: 'dept-2',
        name: '기동화력사업부',
        teams: []
      }
    ]
  },
  {
    id: 'div-2',
    name: '방위사업전략본부',
    departments: []
  },
  {
    id: 'div-3',
    name: '기획조정관',
    departments: []
  }
];
