// screens-more.jsx — Nutrition, Activity, Tasks, Costs, Profile, Notifications

function NutritionScreen({ group, t }) {
  const n = NUTRITION;
  const calPct = Math.round(n.today.cal / n.goal.cal * 100);
  const maxWeek = Math.max(...n.week.map(d => Math.max(d.cal, d.goal)));
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ padding: '6px 2px 0' }}>
        <div style={{ fontSize: 13, color: 'var(--ink-faint)' }}>Susannes Tag</div>
        <h1 style={{ fontSize: 26, marginTop: 4 }}>Ausgewogen essen,<br/>entspannt planen.</h1>
      </div>

      {/* Daily ring */}
      <div className="card" style={{
        background: 'var(--ink)', color: 'white', border: 'none',
        display: 'flex', alignItems: 'center', gap: 16,
      }}>
        <div style={{ position: 'relative', width: 96, height: 96, flexShrink: 0 }}>
          <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="10" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="var(--primary)" strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 42}
              strokeDashoffset={2 * Math.PI * 42 * (1 - calPct / 100)} />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <div style={{ fontSize: 24, fontWeight: 700, fontFamily: 'var(--head)' }}>{calPct}%</div>
            <div style={{ fontSize: 9, opacity: 0.7, letterSpacing: '0.05em' }}>TAGESZIEL</div>
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, opacity: 0.75, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Heute · 18. Mai</div>
          <div style={{ fontFamily: 'var(--head)', fontSize: 28, fontWeight: 700, lineHeight: 1.05, marginTop: 4 }}>
            {n.today.cal}<span style={{ fontSize: 16, opacity: 0.6, fontWeight: 500 }}> / {n.goal.cal} kcal</span>
          </div>
          <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>noch {n.goal.cal - n.today.cal} kcal für heute</div>
        </div>
      </div>

      {/* Macros */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[
          { l: 'Kohlenhydrate', v: n.today.c, g: n.goal.c, c: 'var(--primary)', u: 'g' },
          { l: 'Protein', v: n.today.p, g: n.goal.p, c: 'var(--warn)', u: 'g' },
          { l: 'Fett', v: n.today.f, g: n.goal.f, c: 'var(--accent)', u: 'g' },
        ].map((m, i) => (
          <div key={i} className="card-flat" style={{ padding: 12 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>{m.l}</div>
            <div style={{ fontFamily: 'var(--head)', fontSize: 18, fontWeight: 700, marginTop: 4 }}>{m.v}<span style={{ fontSize: 11, color: 'var(--ink-faint)', fontWeight: 500 }}>{m.u}/{m.g}</span></div>
            <div className="progress" style={{ marginTop: 8 }}>
              <i style={{ width: `${Math.min(100, m.v / m.g * 100)}%`, background: m.c }} />
            </div>
          </div>
        ))}
      </div>

      {/* Week chart */}
      <div className="card">
        <div className="section-h" style={{ padding: 0, marginBottom: 14 }}>
          <h3>Woche</h3>
          <span style={{ fontSize: 12, color: 'var(--ink-faint)' }}>Ø {Math.round(n.week.reduce((s, x) => s + x.cal, 0) / n.week.length)} kcal/Tag</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 110 }}>
          {n.week.map((d, i) => {
            const h = (d.cal / maxWeek) * 100;
            const isToday = i === n.week.length - 1;
            const over = d.cal > d.goal;
            return (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, height: '100%', justifyContent: 'flex-end' }}>
                <div style={{ fontSize: 10, color: 'var(--ink-faint)', fontWeight: 600 }}>{Math.round(d.cal/100)/10}k</div>
                <div style={{ width: '100%', position: 'relative', height: `${h}%`, minHeight: 8 }}>
                  <div style={{
                    width: '100%', height: '100%', borderRadius: 8,
                    background: isToday ? 'var(--primary)' : over ? 'var(--warn)' : 'var(--primary-soft)',
                  }} />
                  {/* goal line */}
                  <div style={{
                    position: 'absolute', left: -2, right: -2,
                    bottom: `${(d.goal / d.cal) * 100}%`,
                    height: 2, background: over ? 'var(--accent)' : 'transparent',
                    borderRadius: 999,
                  }} />
                </div>
                <div style={{ fontSize: 11, color: isToday ? 'var(--primary-ink)' : 'var(--ink-soft)', fontWeight: isToday ? 700 : 500 }}>{d.d}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Meals timeline */}
      <div className="section-h" style={{ marginBottom: 0 }}>
        <h3>Heute gegessen</h3>
        <button className="link" style={{ appearance: 'none', border: 0, background: 'transparent', cursor: 'pointer' }}>+ Hinzufügen</button>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {n.meals.map((m, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
            borderBottom: i < n.meals.length - 1 ? '1px solid var(--line-soft)' : 'none',
            opacity: m.planned ? 0.7 : 1,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 12,
              background: m.planned ? 'var(--bg-tint)' : 'var(--primary-soft)',
              color: 'var(--primary-ink)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              fontSize: 14, fontWeight: 700, fontFamily: 'var(--head)',
            }}>{m.time}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                {m.name}
                {m.planned && <span className="chip" style={{ padding: '1px 6px', fontSize: 10 }}>geplant</span>}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-faint)' }}>{m.items}</div>
            </div>
            <div style={{ fontFamily: 'var(--head)', fontSize: 14, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{m.cal}<span style={{ fontSize: 10, color: 'var(--ink-faint)', fontWeight: 500 }}>kcal</span></div>
          </div>
        ))}
      </div>

      {/* Tip */}
      <div className="card" style={{
        background: 'var(--primary-soft)', border: 'none',
        display: 'flex', alignItems: 'flex-start', gap: 12,
      }}>
        <div style={{ fontSize: 22 }}>💡</div>
        <div>
          <div style={{ fontFamily: 'var(--head)', fontWeight: 700, fontSize: 14, color: 'var(--primary-ink)' }}>Heute fehlt noch Protein</div>
          <div style={{ fontSize: 12.5, color: 'var(--primary-ink)', opacity: 0.85, marginTop: 4 }}>
            Ein paar Walnüsse oder ein Stück Käse zum Bananenbrot ergänzen — passt zu deinen Vorräten.
          </div>
        </div>
      </div>
    </div>
  );
}

// "Mehr" screen — hub for Tasks/Costs/Activity/Profile etc.
function MoreScreen({ group, t, onSwitchGroup, onOpenSubScreen }) {
  const items = [
    { id: 'tasks', label: 'Aufgaben', sub: `${TASKS.filter(x=>!x.done).length} offen`, icon: 'check' },
    { id: 'activity', label: 'Aktivität', sub: 'Was gerade passiert', icon: 'sparkle' },
    { id: 'costs', label: 'Kosten teilen', sub: '4,15 € offen', icon: 'money' },
    { id: 'inventory', label: 'Vorräte verwalten', sub: '20 Artikel', icon: 'pantry' },
    { id: 'group', label: 'Gruppe & Mitglieder', sub: `${group.members.length} Personen`, icon: 'user' },
    { id: 'settings', label: 'Einstellungen', sub: 'Theme, Benachrichtigungen, Konto', icon: 'settings' },
  ];
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ padding: '6px 2px 0' }}>
        <div style={{ fontSize: 13, color: 'var(--ink-faint)' }}>Profil</div>
        <h1 style={{ fontSize: 26, marginTop: 4 }}>Hi, {group.members[0].name}</h1>
      </div>

      {/* Profile card */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <Avatar member={group.members[0]} useAvatars={t.useAvatars} size="lg" />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--head)', fontWeight: 700, fontSize: 17 }}>{group.members[0].name}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-faint)' }}>{group.members[0].role} · {group.name}</div>
        </div>
        <button className="btn ghost sm">Profil</button>
      </div>

      {/* Switch group */}
      <button onClick={onSwitchGroup} className="card" style={{
        display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
        textAlign: 'left', appearance: 'none', width: '100%',
      }}>
        <div style={{
          width: 40, height: 40, borderRadius: 12, background: 'var(--primary-soft)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
        }}>{group.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: 'var(--ink-faint)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Aktive Gruppe</div>
          <div style={{ fontWeight: 600, fontSize: 14 }}>{group.name}</div>
        </div>
        <Icon name="swap" size={20} color="var(--ink-faint)" />
      </button>

      {/* Items */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {items.map((it, i) => (
          <button key={it.id} onClick={() => onOpenSubScreen(it.id)} style={{
            appearance: 'none', border: 0, background: 'transparent', cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px',
            width: '100%', textAlign: 'left',
            borderBottom: i < items.length - 1 ? '1px solid var(--line-soft)' : 'none',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, background: 'var(--bg-tint)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--ink-soft)',
            }}><Icon name={it.icon} size={18} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink)' }}>{it.label}</div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{it.sub}</div>
            </div>
            <Icon name="chevR" size={18} color="var(--ink-faint)" />
          </button>
        ))}
      </div>

      {t.gamification && (
        <div className="card">
          <div className="section-h" style={{ padding: 0, marginBottom: 10 }}>
            <h3>Deine Statistik</h3>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[
              { v: '14', l: 'Tage Streak', e: '🔥' },
              { v: '23', l: 'Rezepte', e: '👩‍🍳' },
              { v: '0 €', l: 'verschwendet', e: '🌱' },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24 }}>{s.e}</div>
                <div style={{ fontFamily: 'var(--head)', fontSize: 18, fontWeight: 700, marginTop: 2 }}>{s.v}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ textAlign: 'center', fontSize: 11, color: 'var(--ink-faint)', padding: 10 }}>
        Der digitale Kühlschrank · v0.4 Prototyp
      </div>
    </div>
  );
}

function TasksScreen({ group, t, onBack, tasks, setTasks }) {
  const open = tasks.filter(x => !x.done);
  const done = tasks.filter(x => x.done);
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
        <button onClick={onBack} style={{
          appearance: 'none', border: 0, background: 'var(--surface)', width: 36, height: 36, borderRadius: 999,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          border: '1px solid var(--line-soft)',
        }}><Icon name="chevL" size={18} /></button>
        <h1 style={{ fontSize: 22 }}>Aufgaben & Zuständigkeiten</h1>
      </div>

      {/* Members workload */}
      <div className="card">
        <div className="section-h" style={{ padding: 0, marginBottom: 10 }}>
          <h3>Diese Woche</h3>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6 }}>
          {group.members.map(m => {
            const count = tasks.filter(t => t.assignee === m.id).length;
            return (
              <div key={m.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, flex: 1 }}>
                <Avatar member={m} useAvatars={t.useAvatars} size="md" />
                <div style={{ fontSize: 11, color: 'var(--ink-soft)' }}>{m.name}</div>
                <div className="chip primary" style={{ padding: '2px 8px', fontSize: 11 }}>{count}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Open tasks */}
      <div>
        <div className="section-h"><h3>Offen · {open.length}</h3></div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {open.map((task, i) => {
            const m = group.members.find(x => x.id === task.assignee);
            return (
              <div key={task.id} onClick={() => setTasks(prev => prev.map(p => p.id === task.id ? { ...p, done: true } : p))} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', cursor: 'pointer',
                borderBottom: i < open.length - 1 ? '1px solid var(--line-soft)' : 'none',
              }}>
                <div style={{
                  width: 22, height: 22, borderRadius: 7, border: '2px solid var(--line)',
                }} />
                <div style={{
                  width: 32, height: 32, borderRadius: 10, background: 'var(--primary-soft)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-ink)',
                }}><Icon name={task.icon} size={18} /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{task.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{task.when}</div>
                </div>
                <Avatar member={m} useAvatars={t.useAvatars} />
              </div>
            );
          })}
        </div>
      </div>

      {/* Done */}
      {done.length > 0 && (
        <div>
          <div className="section-h"><h3>Erledigt · {done.length}</h3></div>
          <div className="card" style={{ padding: 0, overflow: 'hidden', opacity: 0.55 }}>
            {done.map((task, i) => {
              const m = group.members.find(x => x.id === task.assignee);
              return (
                <div key={task.id} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px',
                  borderBottom: i < done.length - 1 ? '1px solid var(--line-soft)' : 'none',
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 7, background: 'var(--primary)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}><Icon name="check" size={14} color="white" stroke={3} /></div>
                  <div style={{ flex: 1, fontSize: 14, fontWeight: 600, textDecoration: 'line-through' }}>{task.title}</div>
                  <Avatar member={m} useAvatars={t.useAvatars} />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function CostsScreen({ group, t, onBack }) {
  const total = COSTS.reduce((s, c) => s + c.amount, 0);
  const perPerson = total / group.members.length;
  const byMember = group.members.map(m => {
    const paid = COSTS.filter(c => c.who === m.id).reduce((s, c) => s + c.amount, 0);
    return { m, paid, balance: paid - perPerson };
  });
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
        <button onClick={onBack} style={{
          appearance: 'none', border: 0, background: 'var(--surface)', width: 36, height: 36, borderRadius: 999,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          border: '1px solid var(--line-soft)',
        }}><Icon name="chevL" size={18} /></button>
        <h1 style={{ fontSize: 22 }}>Kosten teilen</h1>
      </div>

      <div className="card" style={{ background: 'var(--ink)', color: 'white', border: 'none' }}>
        <div style={{ fontSize: 11, opacity: 0.75, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Diese Woche</div>
        <div style={{ fontFamily: 'var(--head)', fontSize: 32, fontWeight: 700, marginTop: 4 }}>{total.toFixed(2).replace('.', ',')} €</div>
        <div style={{ fontSize: 12, opacity: 0.75 }}>= {perPerson.toFixed(2).replace('.', ',')} € pro Person</div>
      </div>

      <div className="section-h"><h3>Saldo</h3></div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {byMember.map((b, i) => (
          <div key={b.m.id} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
            borderBottom: i < byMember.length - 1 ? '1px solid var(--line-soft)' : 'none',
          }}>
            <Avatar member={b.m} useAvatars={t.useAvatars} size="md" />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{b.m.name}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-faint)' }}>hat {b.paid.toFixed(2).replace('.', ',')} € ausgelegt</div>
            </div>
            <div style={{
              fontFamily: 'var(--head)', fontWeight: 700, fontSize: 14,
              color: b.balance > 0 ? 'var(--primary-ink)' : b.balance < 0 ? 'var(--accent)' : 'var(--ink-faint)',
            }}>
              {b.balance > 0 ? '+' : ''}{b.balance.toFixed(2).replace('.', ',')} €
            </div>
          </div>
        ))}
      </div>

      <div className="section-h"><h3>Ausgaben</h3></div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {COSTS.map(c => {
          const m = group.members.find(x => x.id === c.who);
          return (
            <div key={c.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12 }}>
              <Avatar member={m} useAvatars={t.useAvatars} size="md" />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{c.label}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{m.name} · {c.when} · ÷{c.split}</div>
              </div>
              <div style={{ fontFamily: 'var(--head)', fontWeight: 700, fontSize: 16 }}>{c.amount.toFixed(2).replace('.', ',')} €</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ActivityScreen({ group, t, onBack }) {
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
        <button onClick={onBack} style={{
          appearance: 'none', border: 0, background: 'var(--surface)', width: 36, height: 36, borderRadius: 999,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          border: '1px solid var(--line-soft)',
        }}><Icon name="chevL" size={18} /></button>
        <h1 style={{ fontSize: 22 }}>Aktivität</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ACTIVITY.map((a, i) => {
          const m = group.members.find(x => x.id === a.who);
          return (
            <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ position: 'relative' }}>
                <Avatar member={m} useAvatars={t.useAvatars} size="md" />
                <div style={{
                  position: 'absolute', right: -4, bottom: -4, background: 'var(--surface)',
                  borderRadius: 999, padding: 2, fontSize: 13,
                }}>{a.emoji}</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5 }}><b>{m.name}</b> {a.verb}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-faint)', marginTop: 2 }}>{a.when}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NotificationsSheet({ open, onClose, group, t }) {
  const items = [
    { who: 'le', t: 'Lena hat 3 Items zur Liste hinzugefügt', s: 'Milch, Müsli, Bananen', when: 'vor 12 Min.', icon: '🛒' },
    { who: null, t: 'Bananen werden bald überreif', s: 'Tipp: Bananenbrot — Rezept öffnen', when: 'vor 1 Std.', icon: '🍌' },
    { who: 'mk', t: 'Markus hat Olivenöl gekauft', s: 'Liste aktualisiert · 8,99 €', when: 'vor 2 Std.', icon: '✓' },
    { who: null, t: 'Wochenplan ist bereit', s: '5 Rezepte, 24 Zutaten benötigt', when: 'gestern', icon: '📅' },
  ];
  return (
    <Sheet open={open} onClose={onClose} title="Benachrichtigungen">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((n, i) => {
          const m = n.who ? group.members.find(x => x.id === n.who) : null;
          return (
            <div key={i} className="card" style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              {m ? <Avatar member={m} useAvatars={t.useAvatars} size="md" /> : (
                <div style={{
                  width: 36, height: 36, borderRadius: 12, background: 'var(--primary-soft)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                }}>{n.icon}</div>
              )}
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600 }}>{n.t}</div>
                <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginTop: 2 }}>{n.s}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-faint)', marginTop: 4 }}>{n.when}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Sheet>
  );
}

function GroupSwitchSheet({ open, onClose, current, onPick }) {
  return (
    <Sheet open={open} onClose={onClose} title="Gruppe wechseln">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {Object.values(GROUPS).map(g => {
          const active = g.id === current;
          return (
            <button key={g.id} onClick={() => { onPick(g.id); onClose(); }} className="card" style={{
              display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
              border: active ? '2px solid var(--primary)' : '1px solid var(--line-soft)',
              background: active ? 'var(--primary-soft)' : 'var(--surface)',
              textAlign: 'left', appearance: 'none', width: '100%',
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 14, background: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24,
              }}>{g.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-faint)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{g.type}</div>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{g.name}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-soft)', marginTop: 2 }}>{g.members.length} Mitglieder</div>
              </div>
              {active && <Icon name="check" size={22} color="var(--primary)" stroke={2.4} />}
            </button>
          );
        })}
        <button className="btn ghost" style={{ marginTop: 8 }}>
          <Icon name="plus" size={18} /> Neue Gruppe erstellen
        </button>
      </div>
    </Sheet>
  );
}

Object.assign(window, { NutritionScreen, MoreScreen, TasksScreen, CostsScreen, ActivityScreen, NotificationsSheet, GroupSwitchSheet });
