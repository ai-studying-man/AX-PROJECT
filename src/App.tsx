/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  Calendar, 
  Users, 
  Network, 
  Settings, 
  ChevronRight, 
  Search, 
  Info, 
  ArrowRight,
  UserCheck,
  Plane,
  Briefcase,
  LogOut,
  MoreHorizontal,
  X,
  Edit2,
  MapPin,
  Clock,
  Plus,
  ChevronLeft,
  Shield,
  Bell,
  LogOut as LogOutIcon,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { DutyStatus, STATUS_CONFIG, Member } from './types';
import { MOCK_USER, MOCK_MEMBERS, MOCK_ORG } from './mockData';

// --- View Components ---

const StatusChip = ({ status, count, label }: { status: DutyStatus; count?: number, label?: string }) => {
  const config = STATUS_CONFIG[status];
  const Icon = {
    UserCheck, Plane, Briefcase, LogOut, MoreHorizontal
  }[config.icon] as any;

  return (
    <div className={`flex flex-col items-center justify-center p-3 rounded-xl bg-white border border-outline-variant shadow-sm min-w-[70px] ${count === undefined ? 'w-full' : ''}`}>
      {label && <span className="text-label-sm text-on-surface-variant mb-1">{label}</span>}
      <div className={`p-2 rounded-lg ${config.color} bg-opacity-10 mb-1`}>
        <Icon size={18} className={`text-${config.color.split('-')[1] === 'status' ? config.color.replace('bg-', 'text-') : config.color.replace('bg-', 'text-')}`} />
      </div>
      {count !== undefined ? (
        <span className="text-headline-sm font-headline">{count}</span>
      ) : (
        <span className="text-label-md font-bold">{config.label}</span>
      )}
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<'verify' | 'name' | 'org' | 'dash' | 'calendar' | 'members' | 'settings' | 'edit'>('verify');
  const [user, setUser] = useState(MOCK_USER);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const renderBottomNav = () => {
    if (['verify', 'name', 'org', 'edit'].includes(view)) return null;
    
    const items = [
      { id: 'dash', label: '홈', icon: Home },
      { id: 'calendar', label: '달력', icon: Calendar },
      { id: 'members', label: '멤버', icon: Users },
      { id: 'org', label: '조직도', icon: Network },
      { id: 'settings', label: '설정', icon: Settings },
    ];

    return (
      <nav className="fixed bottom-0 left-0 right-0 bg-primary text-white flex justify-around items-center h-16 safe-bottom">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id as any)}
            className={`flex flex-col items-center gap-1 transition-opacity ${view === item.id ? 'opacity-100' : 'opacity-50'}`}
          >
            <item.icon size={20} />
            <span className="text-[10px]">{item.label}</span>
          </button>
        ))}
      </nav>
    );
  };

  const renderContent = () => {
    switch (view) {
      case 'verify':
        return (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-screen px-6 bg-surface"
          >
            <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-6 shadow-lg">
              <Shield className="text-white" size={32} />
            </div>
            <h1 className="text-2xl font-headline font-bold text-primary mb-2">근무 실시간 조회</h1>
            <p className="text-on-surface-variant text-center mb-12">인증된 직원만 팀 근무 일정을 확인할 수 있습니다.</p>
            
            <div className="w-full bg-primary-container p-8 rounded-3xl relative overflow-hidden mb-6">
              <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="grid grid-cols-10 gap-4 p-4">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div key={i} className="w-1 h-1 bg-white rounded-full" />
                  ))}
                </div>
              </div>
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-white/60 text-xs font-headline tracking-widest mb-2">CURRENT TIME</span>
                <span className="text-4xl font-headline font-bold text-white mb-4">{formatTime(currentTime)}</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  <span className="text-white/80 text-xs tracking-tighter">SYSTEM LIVE</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setView('name')}
              className="w-full bg-[#FAE100] text-black h-14 rounded-xl font-bold flex items-center justify-center gap-2 mb-6"
            >
              <div className="w-5 h-5 bg-black rounded-sm flex items-center justify-center">
                <div className="w-3 h-3 bg-[#FAE100] rounded-[1px]" />
              </div>
              카카오톡으로 로그인
            </button>

            <div className="w-full bg-surface-container border border-outline-variant rounded-xl p-4 flex items-start gap-3">
              <CheckCircle2 className="text-secondary mt-1" size={16} />
              <p className="text-xs text-on-surface-variant leading-relaxed">
                카카오톡 로그인 후 방위사업청 인증이 필요합니다. 개인정보 보호를 위해 주기적인 본인 확인을 실시합니다.
              </p>
            </div>
            
            <p className="mt-auto mb-8 text-[10px] text-secondary text-center">
              © 2024 Defense Acquisition Program Administration. All rights reserved.
            </p>
          </motion.div>
        );

      case 'name':
        return (
          <motion.div 
            initial={{ x: 20, opacity: 0 }} 
            animate={{ x: 0, opacity: 1 }}
            className="flex flex-col items-center justify-center min-h-screen px-6 pt-20"
          >
            <div className="w-16 h-14 bg-primary-container rounded-xl flex items-center justify-center mb-8">
              <MapPin className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-headline font-bold text-primary mb-2">근무 실시간</h1>
            <p className="text-on-surface-variant text-center mb-12">대한민국 방위사업청 기관 전용 서비스</p>

            <div className="w-full bg-white border border-outline-variant rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="text-lg font-headline font-semibold mb-2">기관 인증</h2>
              <p className="text-sm text-on-surface-variant mb-6">아래 기관별 인증 코드를 관리자에게 문의 후 입력하세요</p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-on-surface-variant mb-1 block">기관 코드</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="DAPA — 기관 코드를 입력하세요"
                      className="w-full h-12 bg-surface border border-outline-variant rounded-xl px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <Network className="absolute right-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
                  </div>
                  <div className="flex items-center gap-1 mt-2 text-on-surface-variant">
                    <Info size={12} />
                    <span className="text-[10px]">인증 코드는 관리자에게 문의하세요.</span>
                  </div>
                </div>
                
                <p className="text-[11px] text-center text-on-surface-variant">기관 코드(DAPA) 인증 후 소속 팀 선택 단계로 이동합니다.</p>
                
                <button 
                  onClick={() => setView('org')}
                  className="w-full bg-primary text-white h-12 rounded-xl font-bold flex items-center justify-center gap-2"
                >
                  인증 후 과/팀 선택이 가능합니다
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="w-full py-4 bg-secondary-container/20 rounded-xl text-center mb-20">
              <span className="text-sm font-bold">'실명'</span>
              <span className="text-sm"> 으로만 입장이 가능합니다.</span>
            </div>

            <button className="text-xs text-secondary underline decoration-secondary/30">
              인증 관련 문제가 있나요?
            </button>
          </motion.div>
        );

      case 'org':
        return (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="flex flex-col min-h-screen bg-surface"
          >
            <header className="p-4 flex items-center gap-4 bg-white border-b border-outline-variant sticky top-0 z-10">
              <button onClick={() => setView('name')}><ChevronLeft /></button>
              <h1 className="text-xl font-headline font-bold">DAPA 근무현황</h1>
            </header>
            
            <div className="p-4 flex-grow overflow-y-auto pb-24">
              <div className="relative mb-4">
                <input 
                  type="text" 
                  placeholder="조직명 또는 팀명을 검색하세요"
                  className="w-full h-12 bg-white border border-outline-variant rounded-xl px-12 text-sm focus:outline-none"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
              </div>
              
              <div className="flex items-center gap-2 mb-4 bg-white border border-outline-variant p-3 rounded-xl animate-pulse">
                <Info size={16} className="text-secondary" />
                <span className="text-xs font-bold">소속 팀까지 선택해 주세요</span>
              </div>

              <div className="bg-surface-container-low p-3 rounded-lg mb-6 flex flex-wrap gap-1 text-[10px] text-secondary">
                <span>방위사업청</span> <ChevronRight size={10} />
                <span>미래전력사업본부</span> <ChevronRight size={10} />
                <span>우주지휘통신사업부</span> <ChevronRight size={10} />
                <span className="font-bold text-primary">전술통제통신사업팀</span>
              </div>

              <div className="space-y-3">
                {MOCK_ORG.map((div) => (
                  <div key={div.id} className="bg-white border border-outline-variant rounded-xl overflow-hidden shadow-sm">
                    <button className="w-full p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Network size={20} className="text-primary" />
                        <span className="font-bold text-sm">{div.name}</span>
                      </div>
                      <ChevronRight size={18} className="text-secondary" />
                    </button>
                    {div.id === 'div-1' && (
                      <div className="border-t border-outline-variant bg-surface p-2 space-y-2">
                        {div.departments.map(dept => (
                           <div key={dept.id} className="bg-white border border-outline-variant rounded-lg overflow-hidden">
                              <button className="w-full p-3 flex items-center justify-between text-xs">
                                <span className="font-bold">{dept.name}</span>
                                <ChevronRight size={14} className="text-secondary" />
                              </button>
                              {dept.id === 'dept-1' && (
                                <div className="p-2 space-y-1 bg-surface-container-low">
                                  {dept.teams.map(team => (
                                    <button 
                                      key={team.id}
                                      onClick={() => {
                                        setUser({ ...user, team: team.name });
                                        setView('dash');
                                      }}
                                      className={`w-full p-3 flex items-center justify-between rounded-lg border ${team.name === '전술통제통신사업팀' ? 'bg-white border-primary shadow-sm' : 'bg-transparent border-transparent'}`}
                                    >
                                      <div className="flex flex-col items-start gap-1">
                                        <span className={`text-xs ${team.name === '전술통제통신사업팀' ? 'font-bold' : ''}`}>{team.name}</span>
                                        {team.name === '전술통제통신사업팀' && <span className="text-[9px] text-primary">현재 선택됨</span>}
                                      </div>
                                      {team.name === '전술통제통신사업팀' ? <CheckCircle2 size={16} className="text-primary" /> : <div className="w-4 h-4 border border-outline-variant rounded-full" />}
                                    </button>
                                  ))}
                                </div>
                              )}
                           </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-surface border-t border-outline-variant">
              <button 
                onClick={() => setView('dash')}
                className="w-full bg-primary-container text-white h-14 rounded-xl font-bold flex items-center justify-center gap-2"
              >
                팀 공간 입장
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        );

      case 'dash':
        return (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="pb-24"
          >
            <header className="p-4 flex items-center justify-between bg-white sticky top-0 z-10 h-16 border-b border-outline-variant">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant">
                  <img src={user.profileImage} alt="profile" className="w-full h-full object-cover" />
                </div>
                <h1 className="text-lg font-headline font-bold">DAPA 근무현황</h1>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-secondary"><Bell size={20} /></button>
                <div className="w-8 h-8 bg-surface-container rounded-full flex items-center justify-center">
                   <Users size={16} className="text-secondary" />
                </div>
              </div>
            </header>

            <main className="p-4 space-y-6">
              <div className="space-y-1">
                <span className="text-xs text-on-surface-variant">{user.team}</span>
                <div className="flex items-end justify-between">
                   <h2 className="text-2xl font-headline font-bold">{user.name} 님</h2>
                   <div className="text-right">
                     <p className="text-[10px] text-secondary">2026년 5월 16일</p>
                     <p className="text-xs font-bold text-primary">오늘도 업무에 힘쓰세요!</p>
                   </div>
                </div>
              </div>

              <div className="relative bg-white border border-outline-variant rounded-2xl p-5 shadow-sm overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-full bg-status-office" />
                <div className="flex items-start justify-between mb-2">
                   <div className="space-y-1">
                      <span className="text-xs text-secondary">나의 현재 상태</span>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold">사무실</span>
                        <span className="px-2 py-0.5 bg-status-office/10 text-status-office text-[10px] font-bold rounded-full">정상 근무 중</span>
                      </div>
                   </div>
                   <button onClick={() => setView('edit')} className="p-2 bg-surface-container rounded-full text-secondary">
                     <Edit2 size={16} />
                   </button>
                </div>
                <div className="flex items-center gap-2 text-xs text-secondary">
                  <Clock size={14} />
                  <span>업무 종료까지 4시간 12분 남음</span>
                </div>
              </div>

              <section className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold">오늘의 팀 현황</h3>
                  <button className="text-xs text-primary flex items-center gap-1">전체 보기 <ChevronRight size={12} /></button>
                </div>
                <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                  <StatusChip status="OFFICE" count={12} label="사무실" />
                  <StatusChip status="LEAVE" count={2} label="연가" />
                  <StatusChip status="TRIP" count={3} label="출장" />
                  <StatusChip status="OUTING" count={1} label="외출" />
                  <StatusChip status="OTHERS" count={0} label="기타" />
                </div>
                <button onClick={() => setView('calendar')} className="w-full h-12 bg-surface-container border border-outline-variant rounded-xl text-sm font-bold flex items-center justify-center gap-2 text-secondary">
                   <Calendar size={18} />
                   팀 캘린더 보기
                </button>
              </section>

              <section className="space-y-3">
                <h3 className="font-bold">이달의 나의 활동</h3>
                <div className="grid grid-cols-2 gap-3">
                   {[
                     { label: '연가', value: '1건', status: 'LEAVE', icon: Plane },
                     { label: '출장', value: '2건', status: 'TRIP', icon: Briefcase },
                     { label: '외출', value: '1건', status: 'OUTING', icon: LogOut },
                     { label: '기타', value: '1건', status: 'OTHERS', icon: MoreHorizontal },
                   ].map(item => (
                     <div key={item.label} className="bg-white border border-outline-variant p-4 rounded-xl flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg ${STATUS_CONFIG[item.status as DutyStatus].color} flex items-center justify-center text-white`}>
                           <item.icon size={20} />
                        </div>
                        <div>
                          <p className="text-[10px] text-secondary">{item.label}</p>
                          <p className="font-bold">{item.value}</p>
                        </div>
                     </div>
                   ))}
                </div>
              </section>
            </main>

            <button onClick={() => setView('edit')} className="fixed bottom-20 right-4 w-12 h-12 bg-primary-container text-white rounded-full shadow-lg flex items-center justify-center">
              <Plus size={24} />
            </button>
          </motion.div>
        );

      case 'members':
        return (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="pb-24"
          >
            <header className="p-4 bg-white border-b border-outline-variant sticky top-0 z-10">
               <div className="flex items-center justify-between mb-4">
                  <h1 className="text-xl font-headline font-bold">근무 실시간</h1>
                  <div className="w-8 h-8 rounded-full overflow-hidden">
                    <img src={user.profileImage} alt="profile" />
                  </div>
               </div>
               <div className="space-y-1 mb-4">
                 <span className="text-[10px] text-primary font-bold">{user.team}</span>
                 <p className="text-xs text-secondary">총 24명 소속</p>
               </div>
               <div className="relative mb-4">
                  <input 
                    type="text" 
                    placeholder="성명 또는 직위 검색"
                    className="w-full h-10 bg-surface border border-outline-variant rounded-lg px-10 text-xs focus:outline-none"
                  />
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={14} />
               </div>
               <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {['전체', '사무실', '연가', '출장', '외출', '기타'].map((tab, i) => (
                    <button key={tab} className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap ${i === 0 ? 'bg-primary text-white font-bold' : 'bg-surface-container text-secondary'}`}>
                       {tab}
                    </button>
                  ))}
               </div>
            </header>

            <div className="p-4 space-y-3">
               {MOCK_MEMBERS.map(member => (
                 <div key={member.id} className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm relative">
                    <div className="absolute top-4 left-0 w-1 h-12 rounded-r-full bg-primary" />
                    <div className="flex items-start gap-4">
                       <div className="w-16 h-16 rounded-xl overflow-hidden grayscale-[0.5]">
                          <img src={member.profileImage} alt={member.name} className="w-full h-full object-cover" />
                       </div>
                       <div className="flex-grow pt-1">
                          <div className="flex items-center justify-between mb-1">
                             <div className="flex items-baseline gap-2">
                               <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold">{member.rank}</span>
                               <span className="text-base font-bold">{member.name}</span>
                             </div>
                             <div className="text-right">
                               <div className="flex items-center gap-1">
                                  <div className={`w-2 h-2 rounded-full ${STATUS_CONFIG[member.status].color}`} />
                                  <span className="text-xs font-bold">{STATUS_CONFIG[member.status].label}</span>
                               </div>
                               <span className="text-[9px] text-secondary">{member.lastUpdate} 업데이트</span>
                             </div>
                          </div>
                          
                          <div className="flex items-center gap-1.5 text-xs text-secondary mt-2">
                             <MapPin size={12} />
                             <span className="line-clamp-1">{member.statusMessage}</span>
                          </div>

                          <div className="flex gap-2 mt-4">
                             <button className="flex-grow bg-[#FAE100] h-8 rounded-lg text-[10px] font-bold flex items-center justify-center gap-1">
                                <div className="w-3 h-3 bg-black rounded-sm flex items-center justify-center">
                                  <div className="w-1.5 h-1.5 bg-[#FAE100] rounded-[0.5px]" />
                                </div>
                                1:1 채팅
                             </button>
                             {member.status !== 'OFFICE' && (
                               <button className="w-20 bg-surface-container h-8 rounded-lg text-[10px] text-secondary font-bold">상세 보기</button>
                             )}
                          </div>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
          </motion.div>
        );

      case 'calendar':
        return (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="pb-24"
          >
             <header className="p-4 bg-white border-b border-outline-variant flex items-center justify-between sticky top-0 z-10">
               <div className="flex items-center gap-3">
                 <button className="p-2 text-secondary"><Network size={20} /></button>
                 <h1 className="text-lg font-headline font-bold">DAPA 근무현황</h1>
               </div>
               <div className="w-8 h-8 rounded-full overflow-hidden">
                 <img src={user.profileImage} alt="profile" />
               </div>
             </header>

             <div className="p-4">
                <div className="flex gap-2 overflow-x-auto no-scrollbar mb-6">
                  {['전체', '연가', '출장', '외출', '기타'].map((tab, i) => (
                    <button key={tab} className={`px-4 py-1.5 rounded-full text-xs whitespace-nowrap border ${i === 0 ? 'bg-primary text-white border-primary font-bold' : 'bg-surface-container text-secondary border-outline-variant'}`}>
                       {tab}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                   <h2 className="text-2xl font-headline font-bold">2026년 5월</h2>
                   <div className="flex gap-2">
                      <button className="p-2 bg-surface-container rounded-lg"><ChevronLeft size={20} className="text-secondary"/></button>
                      <button className="p-2 bg-surface-container rounded-lg"><ChevronRight size={20} className="text-secondary"/></button>
                   </div>
                </div>

                <div className="grid grid-cols-7 border border-outline-variant rounded-xl overflow-hidden bg-white shadow-sm">
                  {['일', '월', '화', '수', '목', '금', '토'].map(d => (
                    <div key={d} className="h-10 flex items-center justify-center border-b border-outline-variant bg-surface-container-low">
                      <span className={`text-xs ${d === '일' ? 'text-red-500' : ''}`}>{d}</span>
                    </div>
                  ))}
                  {Array.from({ length: 35 }).map((_, i) => {
                    const day = i - 4; // Start from late April
                    const isToday = day === 16;
                    const isSelected = day === 15;
                    const hasStatus = day === 3 || day === 7 || day === 15 || day === 21;
                    
                    return (
                      <div 
                        key={i} 
                        onClick={() => setSelectedDate(new Date(2026, 4, day))}
                        className={`h-24 border-r border-b border-outline-variant p-1 relative flex flex-col items-end gap-1 ${isToday ? 'bg-primary/5' : ''} ${isSelected ? 'ring-2 ring-primary ring-inset z-10' : ''}`}
                      >
                         <span className={`text-[10px] ${day < 1 || day > 31 ? 'text-outline' : ''} ${day % 7 === 1 ? 'text-red-500' : ''}`}>
                           {day < 1 ? 26 + day : (day > 31 ? day - 31 : day)}
                         </span>
                         
                         {hasStatus && (
                           <div className="w-full space-y-1">
                              {day === 15 && (
                                <>
                                  <div className="bg-status-trip/10 text-status-trip text-[8px] font-bold px-1 py-0.5 rounded truncate">나 정...</div>
                                  <div className="bg-status-leave/10 text-status-leave text-[8px] font-bold px-1 py-0.5 rounded truncate">김도현</div>
                                  <div className="text-[8px] text-secondary text-center">+2</div>
                                </>
                              )}
                              {(day === 3 || day === 7) && <div className="bg-primary/10 text-primary text-[8px] font-bold px-1 py-0.5 rounded truncate">나 정...</div>}
                              {day === 21 && <div className="bg-status-outing/10 text-status-outing text-[8px] font-bold px-1 py-0.5 rounded truncate">박민준</div>}
                           </div>
                         )}
                         <span className="absolute bottom-1 right-1 text-[8px] text-secondary/50">{hasStatus ? (day === 15 ? 4 : 1) : 0}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 bg-white border border-outline-variant rounded-2xl p-6 shadow-sm">
                   <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold">오늘의 주요 현황</h3>
                      <span className="text-[10px] text-secondary">2026.05.21 (목) 기준</span>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: '연가 현황', value: '2명', color: 'bg-[#00205B]' },
                        { label: '출장 현황', value: '0명', color: 'bg-[#471200]' },
                        { label: '외출 현황', value: '1명', color: 'bg-[#FD7E14]' },
                        { label: '기타 현황', value: '0명', color: 'bg-[#6C757D]' },
                      ].map(stat => (
                        <div key={stat.label} className="border border-outline-variant p-4 rounded-xl flex flex-col items-start gap-1">
                           <div className="flex items-center gap-2">
                              <div className={`w-3 h-3 rounded-full ${stat.color}`} />
                              <span className="text-xs text-on-surface-variant">{stat.label}</span>
                           </div>
                           <span className="text-2xl font-bold font-headline">{stat.value}</span>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </motion.div>
        );

      case 'settings':
        return (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="pb-24"
          >
             <header className="p-4 bg-white border-b border-outline-variant h-16 flex items-center justify-between sticky top-0 z-10">
                <button className="p-2"><Network size={20}/></button>
                <h1 className="text-lg font-headline font-bold">DAPA 근무현황</h1>
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <img src={user.profileImage} alt="profile" />
                </div>
             </header>

             <main className="p-4 space-y-6">
                <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm flex items-center gap-4 relative">
                   <div className="w-20 h-20 rounded-2xl overflow-hidden relative">
                      <img src={user.profileImage} alt="profile" className="w-full h-full object-cover" />
                      <button className="absolute bottom-1 right-1 w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center p-1 border-2 border-white">
                        <Edit2 size={12} />
                      </button>
                   </div>
                   <div>
                      <h2 className="text-xl font-bold">{user.name} {user.rank}</h2>
                      <p className="text-sm text-secondary">{user.team}</p>
                   </div>
                </div>

                <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                   {[
                     { label: '내 프로필', icon: Users },
                     { label: '소속 팀 변경', icon: Network, sub: `현재: ${user.team}`, view: 'org' },
                     { label: '기관 인증 상태', icon: CheckCircle2, badge: '인증 완료' },
                     { label: '알림 설정', icon: Bell },
                     { label: '로그아웃', icon: LogOutIcon, color: 'text-error', onClick: () => setView('verify') },
                   ].map((item, i) => (
                     <button 
                        key={item.label}
                        onClick={() => {
                          if (item.onClick) item.onClick();
                          if (item.view) setView(item.view as any);
                        }}
                        className={`w-full p-6 flex items-center justify-between bg-white ${i !== 0 ? 'border-t border-outline-variant' : ''}`}
                     >
                        <div className="flex items-center gap-4">
                           <item.icon size={20} className={item.color || 'text-on-surface-variant'} />
                           <div className="text-left">
                              <p className={`text-base font-bold ${item.color || ''}`}>{item.label}</p>
                              {item.sub && <p className="text-xs text-primary">{item.sub}</p>}
                           </div>
                        </div>
                        {item.badge ? (
                          <span className="bg-primary/10 text-primary text-[10px] px-3 py-1 rounded-full font-bold">{item.badge}</span>
                        ) : (
                          <ChevronRight size={18} className="text-secondary" />
                        )}
                     </button>
                   ))}
                </div>

                <div className="space-y-3">
                   <h3 className="text-[10px] font-bold text-secondary px-2">이용 안내 및 약관</h3>
                   <div className="bg-white border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
                      <button className="w-full p-5 flex items-center justify-between border-b border-outline-variant">
                         <span className="text-sm">개인정보 처리방침</span>
                         <Plus size={18} className="text-secondary rotate-45" />
                      </button>
                      <button className="w-full p-5 flex items-center justify-between">
                         <span className="text-sm">접근 권한 안내</span>
                         <Info size={18} className="text-secondary" />
                      </button>
                   </div>
                </div>

                <div className="text-center py-6">
                   <p className="text-[10px] text-secondary">App Version 2.4.0 (Stable)</p>
                   <p className="text-[10px] text-secondary">© 2024 Defense Acquisition Program Administration</p>
                </div>
             </main>
          </motion.div>
        );

      case 'edit':
        return (
          <motion.div 
            initial={{ y: 100, opacity: 0 }} 
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col min-h-screen bg-surface"
          >
             <header className="p-4 flex items-center justify-between bg-white border-b border-outline-variant h-16 sticky top-0 z-10">
                <div className="flex items-center gap-3">
                   <button onClick={() => setView('dash')}><X size={24}/></button>
                   <h1 className="text-lg font-headline font-bold">일정 편집</h1>
                </div>
                <button className="text-error font-bold text-sm">삭제</button>
             </header>

             <main className="p-6 space-y-8 flex-grow">
                <section className="space-y-3">
                   <label className="text-xs font-bold text-secondary">근무 상태</label>
                   <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                      <button className="bg-primary text-white h-11 px-5 rounded-xl border border-primary flex items-center gap-2 text-sm font-bold shadow-md shrink-0">
                         <Plane size={18} fill="currentColor" />
                         연가
                      </button>
                      <button className="bg-white border border-outline-variant h-11 px-5 rounded-xl flex items-center gap-2 text-sm text-secondary shrink-0">
                         <Briefcase size={18} />
                         출장
                      </button>
                      <button className="bg-white border border-outline-variant h-11 px-5 rounded-xl flex items-center gap-2 text-sm text-secondary shrink-0">
                         <LogOut size={18} />
                         외출
                      </button>
                      <button className="bg-white border border-outline-variant h-11 px-5 rounded-xl flex items-center gap-2 text-sm text-secondary shrink-0">
                         <MoreHorizontal size={18} />
                         기타
                      </button>
                   </div>
                </section>

                <div className="grid grid-cols-2 gap-4">
                   <section className="space-y-3">
                      <label className="text-xs font-bold text-secondary">시작 일시</label>
                      <div className="space-y-2">
                         <div className="bg-white border border-outline-variant h-12 rounded-xl px-4 flex items-center justify-between text-sm">
                            <span>10/27/2023</span>
                            <Calendar size={16} className="text-secondary" />
                         </div>
                         <div className="bg-white border border-outline-variant h-12 rounded-xl px-4 flex items-center justify-between text-sm">
                            <span>09:00 AM</span>
                            <Clock size={16} className="text-secondary" />
                         </div>
                      </div>
                   </section>
                   <section className="space-y-3">
                      <label className="text-xs font-bold text-secondary">종료 일시</label>
                      <div className="space-y-2">
                         <div className="bg-white border border-outline-variant h-12 rounded-xl px-4 flex items-center justify-between text-sm">
                            <span>10/27/2023</span>
                            <Calendar size={16} className="text-secondary" />
                         </div>
                         <div className="bg-white border border-outline-variant h-12 rounded-xl px-4 flex items-center justify-between text-sm">
                            <span>06:00 PM</span>
                            <Clock size={16} className="text-secondary" />
                         </div>
                      </div>
                   </section>
                </div>

                <section className="space-y-3">
                   <label className="text-xs font-bold text-secondary flex items-center gap-1">
                      <MapPin size={12} /> 출장지
                   </label>
                   <input 
                      type="text" 
                      placeholder="예: 대전, 서울역, 정부과천청사"
                      className="w-full h-12 bg-white border border-outline-variant rounded-xl px-4 text-sm focus:outline-none"
                   />
                </section>

                <section className="space-y-3">
                   <label className="text-xs font-bold text-secondary flex items-center gap-1">
                      <Info size={12} /> 기타 사유
                   </label>
                   <input 
                      type="text" 
                      placeholder="예: 보안교육, 내부 협의, 민원 대응"
                      className="w-full h-12 bg-white border border-outline-variant rounded-xl px-4 text-sm focus:outline-none"
                   />
                </section>
                
                <section className="space-y-3">
                   <label className="text-xs font-bold text-secondary">상세 메모</label>
                   <textarea 
                      placeholder="추가적인 상세 내용을 입력하세요."
                      rows={4}
                      className="w-full bg-white border border-outline-variant rounded-xl p-4 text-sm focus:outline-none resize-none"
                   />
                </section>

                <div className="w-full h-40 rounded-2xl overflow-hidden border border-outline-variant relative">
                   <img 
                      src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600" 
                      alt="office" 
                      className="w-full h-full object-cover grayscale-[0.2]" 
                   />
                </div>
             </main>

             <div className="p-4 bg-white border-t border-outline-variant flex gap-3">
                <button onClick={() => setView('dash')} className="flex-1 h-12 rounded-xl border border-outline-variant text-sm font-bold">취소</button>
                <button onClick={() => setView('dash')} className="flex-[2] h-12 rounded-xl bg-primary text-white text-sm font-bold shadow-lg">저장하기</button>
             </div>
          </motion.div>
        );

      default:
        return <div>Not Found</div>;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-surface font-sans shadow-2xl relative overflow-x-hidden no-scrollbar">
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>
      {renderBottomNav()}
    </div>
  );
}
