import { Sun, Moon, Mail, LogOut, ChevronRight } from 'lucide-react';

const THEMES = [
    { id: 'light', name: 'Açık Tema', emoji: '☀️', icon: Sun },
    { id: 'dark', name: 'Koyu Tema', emoji: '🌙', icon: Moon },
];

// ─── Rozet Tanımları ──────────────────────────────────────────────────────────
const BADGES = [
    // Görev rozetleri
    { id: 'first_step', name: 'İlk Adım', desc: 'İlk görevini tamamla', emoji: '🌱', condition: s => s.totalCompleted >= 1, color: 'bg-green-500/20 border-green-500/30', category: 'görev' },
    { id: 'task_hero', name: 'Görev Kahramanı', desc: '25 görev tamamla', emoji: '🦸', condition: s => s.totalCompleted >= 25, color: 'bg-purple-500/20 border-purple-500/30', category: 'görev' },
    { id: 'century', name: 'Yüzlük Kulüp', desc: '100 görev tamamla', emoji: '💯', condition: s => s.totalCompleted >= 100, color: 'bg-yellow-500/20 border-yellow-500/30', category: 'görev' },
    // Seri rozetleri
    { id: 'week_warrior', name: 'Hafta Savaşçısı', desc: '7 gün serisi yap', emoji: '⚔️', condition: s => s.streak >= 7, color: 'bg-orange-500/20 border-orange-500/30', category: 'seri' },
    { id: 'fire_starter', name: 'Ateşli Çalışan', desc: '30 gün serisi yap', emoji: '🔥', condition: s => s.streak >= 30, color: 'bg-red-500/20 border-red-500/30', category: 'seri' },
    { id: 'legend', name: 'Efsane', desc: '100 gün serisi yap', emoji: '👑', condition: s => s.streak >= 100, color: 'bg-amber-500/20 border-amber-500/30', category: 'seri' },
    // Deneme rozetleri
    { id: 'trial_master', name: 'Deneme Ustası', desc: '5 deneme kaydet', emoji: '📊', condition: s => s.totalTrials >= 5, color: 'bg-blue-500/20 border-blue-500/30', category: 'deneme' },
    { id: 'trial_pro', name: 'Deneme Profesyonel', desc: '20 deneme kaydet', emoji: '🏆', condition: s => s.totalTrials >= 20, color: 'bg-indigo-500/20 border-indigo-500/30', category: 'deneme' },
    // Soru rozetleri
    { id: 'question_100', name: 'Soru Avcısı', desc: '100 soru çöz', emoji: '🎯', condition: s => s.totalQSolved >= 100, color: 'bg-cyan-500/20 border-cyan-500/30', category: 'soru' },
    { id: 'question_1000', name: 'Soru Makinesi', desc: '1000 soru çöz', emoji: '⚡', condition: s => s.totalQSolved >= 1000, color: 'bg-violet-500/20 border-violet-500/30', category: 'soru' },
    // Pomodoro rozetleri
    { id: 'pomodoro_10', name: 'Odak Ustası', desc: '10 pomodoro tamamla', emoji: '🍅', condition: s => s.totalPomodoros >= 10, color: 'bg-rose-500/20 border-rose-500/30', category: 'pomodoro' },
    { id: 'pomodoro_50', name: 'Odak Efsanesi', desc: '50 pomodoro tamamla', emoji: '🧠', condition: s => s.totalPomodoros >= 50, color: 'bg-pink-500/20 border-pink-500/30', category: 'pomodoro' },
];

const BADGE_CATEGORIES = [
    { id: 'all', label: 'Tümü' },
    { id: 'görev', label: 'Görev' },
    { id: 'seri', label: 'Seri' },
    { id: 'deneme', label: 'Deneme' },
    { id: 'soru', label: 'Soru' },
    { id: 'pomodoro', label: 'Pomodoro' },
];

function BadgeCard({ badge, earned }) {
    return (
        <div className={`flex flex-col items-center p-3 rounded-2xl border transition-all duration-300
            ${earned ? `${badge.color} shadow-sm` : 'bg-surface/40 border-border/20 grayscale opacity-35'}`}>
            <div className={`text-3xl mb-1.5 transition-transform ${earned ? 'scale-110' : ''}`}>{badge.emoji}</div>
            <p className="text-[10px] font-bold text-text text-center leading-tight">{badge.name}</p>
            <p className="text-[8px] text-text-dim text-center mt-0.5 leading-tight">{badge.desc}</p>
            {earned && <div className="mt-1.5 w-1.5 h-1.5 bg-success rounded-full animate-pulse-slow" />}
        </div>
    );
}

function SettingsModal({ theme, onThemeChange, onClose, userName, onNameSave }) {
    const [tempName, setTempName] = useState(userName);

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content !max-w-md" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-bold text-text flex items-center gap-2">
                        <Settings size={20} className="text-primary" />
                        Ayarlar
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-surface rounded-full transition-colors">
                        <X size={20} className="text-text-dim" />
                    </button>
                </div>

                <div className="space-y-6">
                    {/* Profil Düzenle */}
                    <div className="space-y-3">
                        <label className="text-[10px] text-text-dim uppercase tracking-widest font-bold">Profil Bilgileri</label>
                        <div className="flex gap-2">
                            <input type="text" className="input-field flex-1 text-sm"
                                value={tempName} onChange={e => setTempName(e.target.value)}
                                placeholder="Adın nedir?" />
                            <button onClick={() => onNameSave(tempName)} className="btn-primary !py-2 !px-4 text-sm">Kaydet</button>
                        </div>
                    </div>

                    {/* Tema Seçimi */}
                    <div className="space-y-3">
                        <label className="text-[10px] text-text-dim uppercase tracking-widest font-bold">Görünüm</label>
                        <div className="grid grid-cols-2 gap-3">
                            {THEMES.map(t => {
                                const Icon = t.icon;
                                return (
                                    <button key={t.id} onClick={() => onThemeChange(t.id)}
                                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all
                                            ${theme === t.id ? 'bg-primary/10 border-primary shadow-sm' : 'bg-surface border-border/50 hover:border-text-dim'}`}>
                                        <Icon size={24} className={theme === t.id ? 'text-primary' : 'text-text-dim'} />
                                        <span className={`text-xs font-bold ${theme === t.id ? 'text-text' : 'text-text-muted'}`}>{t.name}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Hesap (Gelecek) */}
                    <div className="space-y-3">
                        <label className="text-[10px] text-text-dim uppercase tracking-widest font-bold">Hesap</label>
                        <div className="p-4 rounded-2xl border border-dashed border-border flex items-center justify-between opacity-70">
                            <div className="flex items-center gap-3">
                                <Mail size={18} className="text-text-dim" />
                                <div className="text-left">
                                    <p className="text-xs font-bold text-text">E-posta Girişi</p>
                                    <p className="text-[10px] text-text-dim">Yakında aktif olacak</p>
                                </div>
                            </div>
                            <ChevronRight size={16} className="text-text-dim" />
                        </div>
                    </div>

                    <div className="pt-2">
                        <p className="text-[10px] text-text-dim text-center font-medium">Yol Arkadaşım KPSS - v1.0.5</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

import { X } from 'lucide-react';


export default function Profile() {
    const [stats, setStats] = useState(null);
    const [streak, setStreak] = useState(0);
    const [level, setLevel] = useState(null);
    const [userName, setUserName] = useState('');
    const [editingName, setEditingName] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        const currentTheme = getTheme();
        setActiveTheme(currentTheme);
        const s = getStats();
        const str = getStreak();
        const lvl = getLevel(s.totalCompleted);
        const name = localStorage.getItem('kpss_user_name') || '';

        try {
            const pLog = JSON.parse(localStorage.getItem('kpss_pomodoro_log_v1') || '[]');
            const workSessions = pLog.filter(s => s.mode === 'work');
            const totalMins = workSessions.reduce((sum, s) => sum + (s.minutes || 25), 0);
            setPomodoroStats({ totalPomodoros: workSessions.length, totalMinutes: totalMins });
        } catch { }

        setStats(s);
        setStreak(str);
        setLevel(lvl);
        setUserName(name);
    }, []);

    const handleThemeChange = (id) => {
        setThemeStore(id);
        setActiveTheme(id);
    };

    const handleSaveName = (name) => {
        localStorage.setItem('kpss_user_name', name);
        setUserName(name);
        setEditingName(false);
        setShowSettings(false);
    };

    if (!stats || !level) return null;

    const badgeStats = {
        totalCompleted: stats.totalCompleted,
        streak,
        totalTrials: stats.totalTrials,
        totalQSolved: stats.totalQBankSolved || 0,
        totalPomodoros: pomodoroStats.totalPomodoros,
    };

    const filteredBadges = badgeFilter === 'all'
        ? BADGES
        : BADGES.filter(b => b.category === badgeFilter);

    const earnedCount = BADGES.filter(b => b.condition(badgeStats)).length;

    return (
        <div className="p-4 pb-4 space-y-4 animate-fade-in relative">
            {/* Header */}
            <div className="flex items-center justify-between pt-2">
                <div>
                    <h1 className="text-xl font-bold text-text inline-flex items-center gap-2">
                        Profilim
                    </h1>
                    <p className="text-text-muted text-sm">Gelişimini takip et.</p>
                </div>
                <button onClick={() => setShowSettings(true)}
                    className="w-10 h-10 bg-surface border border-border/50 rounded-xl flex items-center justify-center text-text-muted hover:text-text hover:border-primary/50 transition-all shadow-sm">
                    <Settings size={20} />
                </button>
            </div>

            {/* Avatar & Name */}
            <div className="card p-6 flex flex-col items-center text-center">
                <div className="relative mb-4">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
                        <User size={40} className="text-white" />
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-warning rounded-full flex items-center justify-center text-sm border-2 border-bg">
                        {level.emoji}
                    </div>
                </div>

                <h2 className="text-lg font-bold text-text">
                    {userName || 'Öğrenci'}
                </h2>
                <span className={`text-sm font-semibold mt-1 ${level.color}`}>{level.name}</span>

                {/* Level Progress */}
                <div className="w-full mt-4">
                    <div className="flex justify-between text-[10px] text-text-dim mb-1.5">
                        <span>Seviye İlerlemesi</span>
                        {level.next && <span>{stats.totalCompleted} / {level.next} görev</span>}
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill"
                            style={{ width: `${level.progress}%` }} />
                    </div>
                </div>
            </div>

            {/* Settings Modal */}
            {showSettings && (
                <SettingsModal
                    theme={activeTheme}
                    onThemeChange={handleThemeChange}
                    onClose={() => setShowSettings(false)}
                    userName={userName}
                    onNameSave={handleSaveName}
                />
            )}

            {/* Pomodoro İstatistikleri */}
            {pomodoroStats.totalPomodoros > 0 && (
                <div className="card p-4">
                    <h3 className="text-xs font-bold text-text uppercase tracking-wider flex items-center gap-2 mb-3">
                        <Zap size={13} className="text-primary" />
                        Pomodoro İstatistikleri
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-primary/10 border border-primary/20 rounded-xl p-3 text-center">
                            <div className="text-xl font-black text-primary">🍅 {pomodoroStats.totalPomodoros}</div>
                            <div className="text-[10px] text-text-dim mt-0.5">Toplam Oturum</div>
                        </div>
                        <div className="bg-success/10 border border-success/20 rounded-xl p-3 text-center">
                            <div className="text-xl font-black text-success">
                                ⏱️ {Math.floor(pomodoroStats.totalMinutes / 60) > 0
                                    ? `${Math.floor(pomodoroStats.totalMinutes / 60)}s`
                                    : `${pomodoroStats.totalMinutes}dk`}
                            </div>
                            <div className="text-[10px] text-text-dim mt-0.5">Toplam Süre</div>
                        </div>
                    </div>
                </div>
            )}

            {/* Rozetler */}
            <div className="card p-4">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-text flex items-center gap-2">
                        <Award size={16} className="text-warning" />
                        Rozetler
                    </h3>
                    <span className="text-xs text-text-dim">{earnedCount}/{BADGES.length} kazanıldı</span>
                </div>

                {/* Kategori filtresi */}
                <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3 scrollbar-hide">
                    {BADGE_CATEGORIES.map(cat => (
                        <button key={cat.id} onClick={() => setBadgeFilter(cat.id)}
                            className={`flex-shrink-0 px-2.5 py-1 rounded-lg text-[10px] font-semibold border transition-all
                                ${badgeFilter === cat.id ? 'bg-primary/15 text-primary border-primary/30' : 'bg-surface border-border/30 text-text-dim hover:border-border'}`}>
                            {cat.label}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-3 gap-2">
                    {filteredBadges.map(badge => (
                        <BadgeCard key={badge.id} badge={badge} earned={badge.condition(badgeStats)} />
                    ))}
                </div>
            </div>
        </div>
    );
}
