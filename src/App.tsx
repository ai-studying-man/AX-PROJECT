/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChangeEvent, useMemo, useRef, useState } from 'react';
import {
  Bell,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Edit2,
  Home,
  Info,
  LogOut,
  MapPin,
  MoreHorizontal,
  Network,
  Plane,
  Plus,
  Search,
  Settings,
  Shield,
  Trash2,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { DutyEvent, DutyStatus, STATUS_CONFIG } from './types';
import { MOCK_EVENTS, MOCK_MEMBERS, MOCK_ORG, MOCK_USER } from './mockData';

type View = 'verify' | 'realName' | 'org' | 'dash' | 'calendar' | 'members' | 'settings' | 'edit';
type EditableEvent = Omit<DutyEvent, 'id' | 'memberId' | 'memberName' | 'updatedAt'> & { id?: string };

const today = new Date(2026, 4, 21);
const toDateKey = (date: Date) => {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
};
const nowStamp = () => new Date().toLocaleString('sv-SE', { hour12: false }).slice(0, 16);
const avatarFor = (name: string) => `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=00205B&color=fff&size=200`;

const emptyEvent = (date: string): EditableEvent => ({
  status: 'LEAVE',
  date,
  startTime: '09:00',
  endTime: '18:00',
  location: '',
  reason: '',
  memo: '',
});

const statusIcon: Record<DutyStatus, typeof UserCheck> = {
  OFFICE: UserCheck,
  LEAVE: Plane,
  TRIP: Briefcase,
  OUTING: LogOut,
  OTHERS: MoreHorizontal,
};

function StatusPill({ status }: { status: DutyStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${config.bgColor} ${config.textColor}`}>
      {config.label}
    </span>
  );
}

function eventLabel(event: DutyEvent | EditableEvent) {
  const base = STATUS_CONFIG[event.status].label;
  if (event.status === 'TRIP' && event.location) return `${base}, ${event.location}`;
  if (event.status === 'OTHERS' && event.reason) return `${base}, ${event.reason}`;
  return base;
}

export default function App() {
  const [view, setView] = useState<View>('verify');
  const [user, setUser] = useState(MOCK_USER);
  const [members] = useState(MOCK_MEMBERS);
  const [events, setEvents] = useState<DutyEvent[]>(MOCK_EVENTS);
  const [selectedDate, setSelectedDate] = useState(today);
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 4, 1));
  const [showDaySheet, setShowDaySheet] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EditableEvent | null>(null);
  const [institutionCode, setInstitutionCode] = useState('DAPA');
  const [realName, setRealName] = useState(MOCK_USER.name);
  const profileInputRef = useRef<HTMLInputElement>(null);

  const allMembers = useMemo(() => [user, ...members], [user, members]);
  const selectedDateKey = toDateKey(selectedDate);
  const selectedDateEvents = events.filter((event) => event.date === selectedDateKey);
  const myEvents = events.filter((event) => event.memberId === user.id);
  const myTodayEvent = events.find((event) => event.memberId === user.id && event.date === toDateKey(today));
  const currentStatus: DutyStatus = myTodayEvent?.status ?? user.status;

  const counts = useMemo(() => {
    const base: Record<DutyStatus, number> = { OFFICE: 0, LEAVE: 0, TRIP: 0, OUTING: 0, OTHERS: 0 };
    allMembers.forEach((member) => {
      const event = events.find((item) => item.memberId === member.id && item.date === toDateKey(today));
      base[event?.status ?? member.status] += 1;
    });
    return base;
  }, [allMembers, events]);

  const openNewEvent = (date = selectedDateKey) => {
    setEditingEvent(emptyEvent(date));
    setShowDaySheet(false);
    setView('edit');
  };

  const openExistingEvent = (event: DutyEvent) => {
    if (event.memberId !== user.id) return;
    setEditingEvent({
      id: event.id,
      status: event.status,
      date: event.date,
      startTime: event.startTime,
      endTime: event.endTime,
      location: event.location ?? '',
      reason: event.reason ?? '',
      memo: event.memo ?? '',
    });
    setShowDaySheet(false);
    setView('edit');
  };

  const saveEvent = () => {
    if (!editingEvent) return;
    const nextEvent: DutyEvent = {
      id: editingEvent.id ?? `evt-${Date.now()}`,
      memberId: user.id,
      memberName: user.name,
      status: editingEvent.status,
      date: editingEvent.date,
      startTime: editingEvent.startTime,
      endTime: editingEvent.endTime,
      location: editingEvent.status === 'TRIP' ? editingEvent.location?.trim() : undefined,
      reason: editingEvent.status === 'OTHERS' || editingEvent.status === 'OUTING' || editingEvent.status === 'LEAVE'
        ? editingEvent.reason?.trim()
        : undefined,
      memo: editingEvent.memo?.trim(),
      updatedAt: nowStamp(),
    };

    setEvents((prev) => {
      const exists = prev.some((event) => event.id === nextEvent.id);
      return exists ? prev.map((event) => (event.id === nextEvent.id ? nextEvent : event)) : [...prev, nextEvent];
    });
    setUser((prev) => ({
      ...prev,
      status: nextEvent.date === toDateKey(today) ? nextEvent.status : prev.status,
      statusMessage: nextEvent.location || nextEvent.reason || prev.statusMessage,
      lastUpdate: nextEvent.updatedAt.slice(11),
    }));
    setSelectedDate(new Date(`${nextEvent.date}T00:00:00`));
    setEditingEvent(null);
    setView('calendar');
  };

  const deleteEvent = () => {
    if (!editingEvent?.id) return;
    setEvents((prev) => prev.filter((event) => event.id !== editingEvent.id));
    setEditingEvent(null);
    setView('calendar');
  };

  const updateProfileImage = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      setUser((prev) => ({ ...prev, profileImage: reader.result }));
      event.target.value = '';
    };
    reader.readAsDataURL(file);
  };

  const renderBottomNav = () => {
    if (['verify', 'realName', 'edit'].includes(view)) return null;
    const items: Array<{ id: View; label: string; icon: typeof Home }> = [
      { id: 'dash', label: '홈', icon: Home },
      { id: 'calendar', label: '달력', icon: Calendar },
      { id: 'members', label: '멤버', icon: Users },
      { id: 'org', label: '조직도', icon: Network },
      { id: 'settings', label: '설정', icon: Settings },
    ];
    return (
      <nav className="fixed bottom-0 left-1/2 z-40 flex h-16 w-full max-w-md -translate-x-1/2 items-center justify-around bg-primary text-white">
        {items.map((item) => (
          <button key={item.id} onClick={() => setView(item.id)} className={`flex flex-col items-center gap-1 ${view === item.id ? 'opacity-100' : 'opacity-55'}`}>
            <item.icon size={21} />
            <span className="text-[11px]">{item.label}</span>
          </button>
        ))}
      </nav>
    );
  };

  const renderHeader = (title = 'DAPA 근무현황') => (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline-variant bg-white px-4">
      <button className="rounded-lg p-2 text-primary" onClick={() => setView('dash')}>
        <Home size={21} />
      </button>
      <h1 className="text-lg font-bold text-primary">{title}</h1>
      <button className="rounded-lg p-2 text-primary">
        <Bell size={20} />
      </button>
    </header>
  );

  const renderVerify = () => (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white">
        <Shield size={32} />
      </div>
      <h1 className="mb-2 text-3xl font-bold text-primary">근무 실시간</h1>
      <p className="mb-8 text-center text-sm text-on-surface/70">인증된 직원만 팀 근무 일정을 확인할 수 있습니다.</p>
      <div className="mb-6 w-full rounded-2xl bg-white p-5 shadow-sm ring-1 ring-outline-variant">
        <label className="mb-2 block text-sm font-bold">기관 코드</label>
        <input
          className="mb-3 h-12 w-full rounded-xl border border-outline-variant px-4"
          value={institutionCode}
          onChange={(event) => setInstitutionCode(event.target.value)}
          placeholder="DAPA"
        />
        <p className="mb-5 flex items-center gap-2 text-xs text-on-surface/60">
          <Info size={14} /> 기관 인증코드는 관리자에게 문의하세요.
        </p>
        <button
          onClick={() => setView('realName')}
          disabled={institutionCode.trim().toUpperCase() !== 'DAPA'}
          className="h-12 w-full rounded-xl bg-primary text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          기관 코드 인증
        </button>
      </div>
      <p className="text-xs text-on-surface/50">카카오톡 로그인 후 방위사업청 인증이 필요합니다.</p>
    </main>
  );

  const renderRealName = () => (
    <main className="flex min-h-screen flex-col justify-center px-6">
      <button onClick={() => setView('verify')} className="absolute left-4 top-5 rounded-lg p-2 text-primary">
        <ChevronLeft />
      </button>
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-white">
        <UserCheck size={32} />
      </div>
      <h1 className="mb-2 text-3xl font-bold text-primary">실명 확인</h1>
      <p className="mb-8 text-sm leading-6 text-on-surface/70">
        팀 근무 현황은 실명 기준으로 표시됩니다. 실제 이름을 입력한 뒤 소속 팀을 선택하세요.
      </p>
      <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-outline-variant">
        <label className="mb-2 block text-sm font-bold">실명</label>
        <input
          className="mb-3 h-12 w-full rounded-xl border border-outline-variant px-4"
          value={realName}
          onChange={(event) => setRealName(event.target.value)}
          placeholder="예: 정연호"
        />
        <p className="mb-5 flex items-center gap-2 text-xs text-on-surface/60">
          <Info size={14} /> 입력한 실명은 팀 캘린더와 팀원 현황에 표시됩니다.
        </p>
        <button
          onClick={() => {
            const nextName = realName.trim();
            if (!nextName) return;
            setUser((prev) => ({ ...prev, name: nextName }));
            setEvents((prev) => prev.map((event) => event.memberId === user.id ? { ...event, memberName: nextName } : event));
            setView('org');
          }}
          disabled={!realName.trim()}
          className="h-12 w-full rounded-xl bg-primary text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          소속 팀 선택으로 이동
        </button>
      </section>
    </main>
  );

  const renderOrg = () => (
    <>
      {renderHeader('소속 팀 선택')}
      <main className="space-y-4 p-4 pb-24">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface/40" size={18} />
          <input className="h-12 w-full rounded-xl border border-outline-variant bg-white pl-11 pr-4" placeholder="조직명 또는 팀명을 검색하세요" />
        </div>
        <div className="rounded-xl bg-white p-3 text-xs text-on-surface/70 ring-1 ring-outline-variant">
          방위사업청 &gt; 미래전력사업본부 &gt; 우주지휘통신사업부 &gt; <b>{user.team}</b>
        </div>
        {MOCK_ORG.map((division) => (
          <section key={division.id} className="overflow-hidden rounded-2xl bg-white ring-1 ring-outline-variant">
            <div className="flex items-center gap-3 bg-surface-container p-4 font-bold">
              <Network size={20} /> {division.name}
            </div>
            <div className="space-y-3 p-3">
              {division.departments.map((department) => (
                <div key={department.id} className="rounded-xl border border-outline-variant">
                  <div className="flex items-center justify-between bg-surface p-3 font-bold">
                    {department.name}
                    <ChevronRight size={16} />
                  </div>
                  <div className="divide-y divide-outline-variant">
                    {department.teams.map((team) => (
                      <button
                        key={team.id}
                        onClick={() => setUser((prev) => ({ ...prev, team: team.name }))}
                        className={`flex w-full items-center justify-between p-3 text-left ${user.team === team.name ? 'bg-primary/5' : ''}`}
                      >
                        <span className="text-sm">{team.name}</span>
                        {user.team === team.name ? <CheckCircle2 className="text-primary" size={18} /> : <span className="h-4 w-4 rounded-full border border-outline-variant" />}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
        <button onClick={() => setView('dash')} className="fixed bottom-20 left-1/2 h-12 w-[calc(100%-32px)] max-w-[416px] -translate-x-1/2 rounded-xl bg-primary text-sm font-bold text-white shadow-lg">
          팀 공간 입장
        </button>
      </main>
    </>
  );

  const renderDash = () => {
    const CurrentIcon = statusIcon[currentStatus];
    return (
      <>
        {renderHeader()}
        <main className="space-y-6 p-4 pb-28">
          <section>
            <p className="text-sm font-bold text-on-surface/65">{user.team}</p>
            <div className="flex items-end justify-between">
              <h2 className="text-3xl font-bold">{user.name} 님</h2>
              <p className="text-right text-xs text-on-surface/60">2026년 5월 21일</p>
            </div>
          </section>
          <section className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-outline-variant">
            <div className={`mb-4 h-1.5 rounded-full ${STATUS_CONFIG[currentStatus].color}`} />
            <div className="flex items-start justify-between">
              <div>
                <p className="mb-2 text-sm text-on-surface/65">나의 현재 상태</p>
                <div className="flex items-center gap-3">
                  <CurrentIcon className={STATUS_CONFIG[currentStatus].textColor} size={28} />
                  <h3 className="text-3xl font-bold">{STATUS_CONFIG[currentStatus].label}</h3>
                  <StatusPill status={currentStatus} />
                </div>
              </div>
              <button onClick={() => openNewEvent(toDateKey(today))} className="rounded-xl bg-surface-container p-3 text-primary">
                <Edit2 size={20} />
              </button>
            </div>
            <p className="mt-4 flex items-center gap-2 text-sm text-on-surface/60">
              <Clock size={16} /> 마지막 업데이트: {user.lastUpdate}
            </p>
          </section>
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xl font-bold">오늘의 팀 현황</h3>
              <button onClick={() => setView('members')} className="flex items-center gap-1 text-sm font-bold text-primary">
                전체 보기 <ChevronRight size={16} />
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {(Object.keys(STATUS_CONFIG) as DutyStatus[]).map((status) => (
                <div key={status} className="rounded-xl bg-white p-3 text-center ring-1 ring-outline-variant">
                  <p className="text-xs text-on-surface/60">{STATUS_CONFIG[status].label}</p>
                  <p className="text-2xl font-bold">{counts[status]}</p>
                </div>
              ))}
            </div>
          </section>
          <button onClick={() => setView('calendar')} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-surface-container font-bold text-primary">
            <Calendar size={20} /> 팀 캘린더 보기
          </button>
          <section className="rounded-2xl bg-white p-5 ring-1 ring-outline-variant">
            <h3 className="mb-4 text-xl font-bold">이달의 나의 활동</h3>
            <div className="grid grid-cols-2 gap-3">
              {(['LEAVE', 'TRIP', 'OUTING', 'OTHERS'] as DutyStatus[]).map((status) => (
                <div key={status} className="rounded-xl bg-surface p-4">
                  <p className="text-sm text-on-surface/60">{STATUS_CONFIG[status].label}</p>
                  <p className="text-2xl font-bold">{myEvents.filter((event) => event.status === status).length}건</p>
                </div>
              ))}
            </div>
          </section>
          <button onClick={() => openNewEvent()} className="fixed bottom-20 right-[calc(50%-208px+16px)] flex h-14 items-center gap-2 rounded-2xl bg-primary px-6 font-bold text-white shadow-lg">
            <Plus size={22} /> 일정 추가
          </button>
        </main>
      </>
    );
  };

  const renderCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = Array.from({ length: 42 }, (_, index) => {
      const day = index - firstDay + 1;
      return day >= 1 && day <= daysInMonth ? new Date(year, month, day) : null;
    });

    return (
      <>
        {renderHeader('팀 월간 캘린더')}
        <main className="space-y-5 p-4 pb-28">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {(['전체', '연가', '출장', '외출', '기타'] as const).map((label, index) => (
              <button key={label} className={`rounded-full border px-4 py-2 text-sm font-bold ${index === 0 ? 'border-primary bg-primary text-white' : 'border-outline-variant bg-white text-on-surface/70'}`}>
                {label}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">{year}년 {month + 1}월</h2>
            <div className="flex gap-2">
              <button onClick={() => setCurrentMonth(new Date(year, month - 1, 1))} className="rounded-xl bg-white p-3 ring-1 ring-outline-variant">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => setCurrentMonth(new Date(year, month + 1, 1))} className="rounded-xl bg-white p-3 ring-1 ring-outline-variant">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl bg-white ring-1 ring-outline-variant">
            <div className="grid grid-cols-7 bg-surface-container">
              {['일', '월', '화', '수', '목', '금', '토'].map((day) => (
                <div key={day} className={`p-2 text-center text-xs font-bold ${day === '일' ? 'text-red-500' : 'text-on-surface/60'}`}>{day}</div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {cells.map((date, index) => {
                const key = date ? toDateKey(date) : '';
                const dayEvents = events.filter((event) => event.date === key);
                const isSelected = key === selectedDateKey;
                return (
                  <button
                    key={index}
                    disabled={!date}
                    onClick={() => {
                      if (!date) return;
                      setSelectedDate(date);
                      setShowDaySheet(true);
                    }}
                    className={`min-h-[86px] border-r border-t border-outline-variant p-1 text-left align-top ${isSelected ? 'bg-primary/5 ring-2 ring-primary ring-inset' : ''} ${date ? 'bg-white' : 'bg-surface/60'}`}
                  >
                    {date && <span className={`text-xs ${date.getDay() === 0 ? 'text-red-500' : ''}`}>{date.getDate()}</span>}
                    <div className="mt-1 space-y-1">
                      {dayEvents.slice(0, 2).map((event) => (
                        <div key={event.id} className={`truncate rounded px-1 py-0.5 text-[10px] font-bold ${STATUS_CONFIG[event.status].bgColor} ${STATUS_CONFIG[event.status].textColor}`}>
                          {event.memberName}({eventLabel(event)})
                        </div>
                      ))}
                      {dayEvents.length > 2 && <div className="text-center text-[10px] text-on-surface/50">+{dayEvents.length - 2}개</div>}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          <section className="rounded-2xl bg-white p-5 ring-1 ring-outline-variant">
            <h3 className="mb-4 font-bold">오늘의 주요 현황</h3>
            <div className="grid grid-cols-2 gap-3">
              {(['LEAVE', 'TRIP', 'OUTING', 'OTHERS'] as DutyStatus[]).map((status) => (
                <div key={status} className="rounded-xl border border-outline-variant p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <span className={`h-3 w-3 rounded-full ${STATUS_CONFIG[status].color}`} />
                    <span className="text-sm">{STATUS_CONFIG[status].label} 현황</span>
                  </div>
                  <b className="text-2xl">{events.filter((event) => event.date === toDateKey(today) && event.status === status).length}명</b>
                </div>
              ))}
            </div>
          </section>
          <button onClick={() => openNewEvent()} className="fixed bottom-20 right-[calc(50%-208px+16px)] flex h-14 items-center gap-2 rounded-2xl bg-primary px-6 font-bold text-white shadow-lg">
            <Plus size={22} /> 새 일정 추가
          </button>
        </main>
        {showDaySheet && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={() => setShowDaySheet(false)}>
            <section className="max-h-[70vh] w-full max-w-md rounded-t-3xl bg-white p-5" onClick={(event) => event.stopPropagation()}>
              <div className="mx-auto mb-5 h-1 w-14 rounded-full bg-outline-variant" />
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-xl font-bold">{selectedDateKey} 일정</h3>
                <button onClick={() => setShowDaySheet(false)}><X /></button>
              </div>
              <div className="space-y-3">
                {selectedDateEvents.length === 0 && <p className="rounded-xl bg-surface p-4 text-sm text-on-surface/60">등록된 일정이 없습니다.</p>}
                {selectedDateEvents.map((event) => (
                  <article key={event.id} className={`rounded-xl border border-outline-variant p-4 border-l-4 ${event.status === 'LEAVE' ? 'border-l-status-leave' : event.status === 'TRIP' ? 'border-l-status-trip' : event.status === 'OUTING' ? 'border-l-status-outing' : 'border-l-status-others'}`}>
                    <div className="mb-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <b>{event.memberName}</b>
                        <StatusPill status={event.status} />
                      </div>
                      {event.memberId === user.id && <button onClick={() => openExistingEvent(event)} className="text-sm font-bold text-primary">수정</button>}
                    </div>
                    {(event.location || event.reason) && <p className="mb-2 flex items-center gap-2 text-sm text-on-surface/70"><MapPin size={15} />{event.location || event.reason}</p>}
                    <p className="flex items-center gap-2 text-sm text-on-surface/70"><Clock size={15} />{event.startTime}~{event.endTime}</p>
                    <p className="mt-3 border-t border-outline-variant pt-3 text-xs text-on-surface/50">업데이트: {event.updatedAt}</p>
                  </article>
                ))}
              </div>
              <button onClick={() => openNewEvent()} className="mt-5 h-12 w-full rounded-xl bg-primary font-bold text-white">
                + 새 일정 추가하기
              </button>
            </section>
          </div>
        )}
      </>
    );
  };

  const renderMembers = () => (
    <>
      {renderHeader('팀원 현황')}
      <main className="space-y-4 p-4 pb-24">
        <h2 className="text-2xl font-bold">{user.team}</h2>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface/40" size={18} />
          <input className="h-12 w-full rounded-xl border border-outline-variant bg-white pl-11 pr-4" placeholder="성명 또는 직위 검색" />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(Object.keys(STATUS_CONFIG) as DutyStatus[]).map((status) => (
            <button key={status} className="rounded-full bg-white px-4 py-2 text-sm font-bold ring-1 ring-outline-variant">{STATUS_CONFIG[status].label}</button>
          ))}
        </div>
        {allMembers.map((member) => {
          const event = events.find((item) => item.memberId === member.id && item.date === toDateKey(today));
          const status = event?.status ?? member.status;
          return (
            <article key={member.id} className="rounded-2xl bg-white p-4 ring-1 ring-outline-variant">
              <div className="flex gap-4">
                <img src={member.profileImage || avatarFor(member.name)} alt="" className="h-16 w-16 rounded-xl object-cover" />
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-center justify-between">
                    <b className="text-lg">{member.name}</b>
                    <StatusPill status={status} />
                  </div>
                  <p className="text-sm text-on-surface/60">{member.rank} · {member.lastUpdate} 업데이트</p>
                  <p className="mt-3 flex items-center gap-2 truncate text-sm text-on-surface/70">
                    <MapPin size={15} /> {event?.location || event?.reason || member.statusMessage || '사무실'}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </main>
    </>
  );

  const renderSettings = () => (
    <>
      {renderHeader('설정')}
      <main className="space-y-5 p-4 pb-24">
        <section className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-outline-variant">
          <div className="relative shrink-0">
            <img src={user.profileImage || avatarFor(user.name)} alt="" className="h-20 w-20 rounded-2xl object-cover ring-1 ring-outline-variant" />
            <button
              onClick={() => profileInputRef.current?.click()}
              className="absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-lg"
              aria-label="프로필 사진 추가"
            >
              <Plus size={16} />
            </button>
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold">{user.name} {user.rank}</h2>
            <p className="text-sm text-on-surface/60">{user.team}</p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => profileInputRef.current?.click()}
                className="rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white"
              >
                사진 추가
              </button>
              <button
                onClick={() => setUser((prev) => ({ ...prev, profileImage: undefined }))}
                className="rounded-lg border border-outline-variant px-3 py-2 text-xs font-bold text-on-surface/70"
              >
                사진 삭제
              </button>
            </div>
          </div>
          <input ref={profileInputRef} type="file" accept="image/*" onChange={updateProfileImage} className="hidden" />
        </section>
        <section className="overflow-hidden rounded-2xl bg-white ring-1 ring-outline-variant">
          {[
            { label: '내 근무 현황 변경', sub: STATUS_CONFIG[currentStatus].label, icon: Edit2, action: () => openNewEvent(toDateKey(today)) },
            { label: '소속 팀 변경', sub: `현재: ${user.team}`, icon: Network, action: () => setView('org') },
            { label: '기관 인증 상태', sub: '인증 완료', icon: CheckCircle2 },
            { label: '알림 설정', icon: Bell },
            { label: '로그아웃', icon: LogOut, action: () => setView('verify'), danger: true },
          ].map((item, index) => (
            <button key={item.label} onClick={item.action} className={`flex w-full items-center justify-between p-5 text-left ${index ? 'border-t border-outline-variant' : ''}`}>
              <div className="flex items-center gap-4">
                <item.icon className={item.danger ? 'text-error' : 'text-on-surface/60'} size={21} />
                <div>
                  <p className={`font-bold ${item.danger ? 'text-error' : ''}`}>{item.label}</p>
                  {item.sub && <p className="text-xs text-primary">{item.sub}</p>}
                </div>
              </div>
              <ChevronRight size={18} className="text-on-surface/35" />
            </button>
          ))}
        </section>
      </main>
    </>
  );

  const renderEdit = () => {
    if (!editingEvent) return null;
    const statusOptions: Array<EditableEvent['status']> = ['LEAVE', 'TRIP', 'OUTING', 'OTHERS'];
    return (
      <>
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-outline-variant bg-white px-4">
          <div className="flex items-center gap-3">
            <button onClick={() => { setEditingEvent(null); setView('calendar'); }}><X size={24} /></button>
            <h1 className="text-lg font-bold">일정 편집</h1>
          </div>
          {editingEvent.id && <button onClick={deleteEvent} className="flex items-center gap-1 text-sm font-bold text-error"><Trash2 size={16} />삭제</button>}
        </header>
        <main className="space-y-6 p-5 pb-28">
          <section>
            <label className="mb-3 block text-sm font-bold text-on-surface/65">근무 상태</label>
            <div className="flex flex-wrap gap-2">
              {statusOptions.map((status) => {
                const Icon = statusIcon[status];
                const selected = editingEvent.status === status;
                return (
                  <button
                    key={status}
                    onClick={() => setEditingEvent((prev) => prev && { ...prev, status })}
                    className={`flex h-11 items-center gap-2 rounded-xl border px-4 text-sm font-bold ${selected ? 'border-primary bg-primary text-white' : 'border-outline-variant bg-white text-on-surface/70'}`}
                  >
                    <Icon size={17} /> {STATUS_CONFIG[status].label}
                  </button>
                );
              })}
            </div>
          </section>
          <section className="grid grid-cols-2 gap-3">
            <label className="space-y-2">
              <span className="text-sm font-bold text-on-surface/65">날짜</span>
              <input type="date" value={editingEvent.date} onChange={(event) => setEditingEvent((prev) => prev && { ...prev, date: event.target.value })} className="h-12 w-full rounded-xl border border-outline-variant bg-white px-3" />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-bold text-on-surface/65">시작 시간</span>
              <input type="time" value={editingEvent.startTime} onChange={(event) => setEditingEvent((prev) => prev && { ...prev, startTime: event.target.value })} className="h-12 w-full rounded-xl border border-outline-variant bg-white px-3" />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-bold text-on-surface/65">종료 시간</span>
              <input type="time" value={editingEvent.endTime} onChange={(event) => setEditingEvent((prev) => prev && { ...prev, endTime: event.target.value })} className="h-12 w-full rounded-xl border border-outline-variant bg-white px-3" />
            </label>
          </section>
          {editingEvent.status === 'TRIP' && (
            <label className="block space-y-2">
              <span className="flex items-center gap-1 text-sm font-bold text-on-surface/65"><MapPin size={15} />출장 장소</span>
              <input value={editingEvent.location ?? ''} onChange={(event) => setEditingEvent((prev) => prev && { ...prev, location: event.target.value })} placeholder="예: 대전, 서울역, 정부과천청사" className="h-12 w-full rounded-xl border border-outline-variant bg-white px-4" />
            </label>
          )}
          {editingEvent.status !== 'TRIP' && (
            <label className="block space-y-2">
              <span className="flex items-center gap-1 text-sm font-bold text-on-surface/65"><Info size={15} />사유</span>
              <input value={editingEvent.reason ?? ''} onChange={(event) => setEditingEvent((prev) => prev && { ...prev, reason: event.target.value })} placeholder="예: 개인사유, 병원 진료, 보안교육" className="h-12 w-full rounded-xl border border-outline-variant bg-white px-4" />
            </label>
          )}
          <label className="block space-y-2">
            <span className="text-sm font-bold text-on-surface/65">상세 메모</span>
            <textarea value={editingEvent.memo ?? ''} onChange={(event) => setEditingEvent((prev) => prev && { ...prev, memo: event.target.value })} rows={4} placeholder="추가적인 상세 내용을 입력하세요." className="w-full resize-none rounded-xl border border-outline-variant bg-white p-4" />
          </label>
        </main>
        <div className="fixed bottom-0 left-1/2 z-40 flex w-full max-w-md -translate-x-1/2 gap-3 border-t border-outline-variant bg-white p-4">
          <button onClick={() => { setEditingEvent(null); setView('calendar'); }} className="h-12 flex-1 rounded-xl border border-outline-variant font-bold">취소</button>
          <button onClick={saveEvent} className="h-12 flex-[2] rounded-xl bg-primary font-bold text-white">저장하기</button>
        </div>
      </>
    );
  };

  const content = {
    verify: renderVerify,
    realName: renderRealName,
    org: renderOrg,
    dash: renderDash,
    calendar: renderCalendar,
    members: renderMembers,
    settings: renderSettings,
    edit: renderEdit,
  }[view]();

  return (
    <div className="mx-auto min-h-screen max-w-md overflow-x-hidden bg-surface shadow-2xl">
      {content}
      {renderBottomNav()}
    </div>
  );
}
