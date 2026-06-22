// screens-home.jsx — Home screen with 3 layout variants

// Greeting / today summary
function HomeGreeting({ group, t }) {
  const ripe = INVENTORY.family.pantry.find(p => p.overripe);
  return (
    <div style={{ padding: '6px 2px 0' }}>
      <div style={{ fontSize: 13, color: 'var(--ink-faint)', fontWeight: 500 }}>Montag, 18. Mai · Guten Morgen</div>
      <h1 style={{ fontSize: 26, lineHeight: 1.15, marginTop: 4 }}>
        Was ist heute im{' '}
        <span style={{ color: 'var(--primary)' }}>Kühlschrank</span>?
      </h1>
    </div>
  );
}

// Stats strip
function HomeStats({ t }) {
  const stats = [
    { v: 47, l: 'Vorrätig', tone: 'ink' },
    { v: 4, l: 'läuft bald ab', tone: 'warn' },
    { v: 12, l: 'Rezeptideen', tone: 'primary' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
      {stats.map((s, i) => (
        <div key={i} className="card-flat" style={{
          padding: '12px 10px', textAlign: 'left',
          background: s.tone === 'warn' ? 'var(--warn-soft)' : s.tone === 'primary' ? 'var(--primary-soft)' : 'var(--surface)',
          border: s.tone === 'ink' ? '1px solid var(--line-soft)' : 'none',
        }}>
          <div style={{
            fontSize: 22, fontWeight: 700, fontFamily: 'var(--head)',
            color: s.tone === 'warn' ? 'oklch(0.4 0.1 65)' : s.tone === 'primary' ? 'var(--primary-ink)' : 'var(--ink)',
            lineHeight: 1,
          }}>{s.v}</div>
          <div style={{ fontSize: 11, color: 'var(--ink-soft)', marginTop: 4 }}>{s.l}</div>
        </div>
      ))}
    </div>
  );
}

// Layout 1: Fridge metaphor — sections like compartments
function HomeFridgeLayout({ group, onNav, onOpenRecipe, t }) {
  const inv = INVENTORY.family;
  const renderItem = (it) => (
    <div key={it.id} className={`fridge-item ${it.days <= 1 ? 'danger' : it.days <= 3 ? 'warn' : ''}`}>
      <ExpiryDot days={it.days} />
      <div className="emoji-spot">{it.emoji}</div>
      <div>
        <div className="item-name">{it.name}</div>
        <div className="item-qty">{it.qty}</div>
      </div>
    </div>
  );
  return (
    <div className="fridge">
      <div className="fridge-shelf">
        <div className="fridge-shelf-label">
          <Icon name="fridge" size={12} /> Kühlschrank · 8 Artikel
        </div>
        <div className="fridge-items">{inv.fridge.map(renderItem)}</div>
      </div>
      <div className="fridge-shelf">
        <div className="fridge-shelf-label">
          <Icon name="pantry" size={12} /> Vorratsschrank · 8 Artikel
        </div>
        <div className="fridge-items">{inv.pantry.map(renderItem)}</div>
      </div>
      <div className="fridge-shelf">
        <div className="fridge-shelf-label">
          <Icon name="snow" size={12} /> Gefrierfach · 4 Artikel
        </div>
        <div className="fridge-items">{inv.freezer.map(renderItem)}</div>
      </div>
    </div>
  );
}

// Layout 2: Card layout — flat cards for each item, scrollable rows
function HomeCardsLayout({ group, onNav, onOpenRecipe, t }) {
  const inv = INVENTORY.family;
  const sections = [
    { label: 'Bald verbrauchen', icon: 'flame', items: [...inv.fridge, ...inv.pantry].filter(x => x.days <= 4) },
    { label: 'Frisch & verfügbar', icon: 'leaf', items: [...inv.fridge].filter(x => x.days > 4) },
    { label: 'Vorrat', icon: 'pantry', items: inv.pantry.filter(x => x.days > 4) },
    { label: 'Gefrierfach', icon: 'snow', items: inv.freezer },
  ];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {sections.map((s, i) => (
        <div key={i}>
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
            color: 'var(--ink-soft)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <Icon name={s.icon} size={14} /> {s.label} · {s.items.length}
          </div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4, marginRight: -16 }}>
            {s.items.map(it => (
              <div key={it.id} style={{
                flexShrink: 0, width: 112, padding: 10, borderRadius: 14,
                background: it.days <= 1 ? 'var(--accent-soft)' : it.days <= 3 ? 'var(--warn-soft)' : 'var(--surface)',
                border: '1px solid var(--line-soft)',
                display: 'flex', flexDirection: 'column', gap: 8,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: 30, lineHeight: 1 }}>{it.emoji}</span>
                  <ExpiryDot days={it.days} />
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{it.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{it.qty}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// Layout 3: Compact list — dense scannable
function HomeListLayout({ group, onNav, onOpenRecipe, t }) {
  const inv = INVENTORY.family;
  const all = [...inv.fridge, ...inv.pantry, ...inv.freezer].sort((a, b) => a.days - b.days);
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      {all.map((it, i) => (
        <div key={it.id} style={{
          display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px',
          borderBottom: i < all.length - 1 ? '1px solid var(--line-soft)' : 'none',
        }}>
          <div style={{ fontSize: 22, width: 32, textAlign: 'center', lineHeight: 1 }}>{it.emoji}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>{it.name}</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{it.qty}</div>
          </div>
          <ExpiryChip days={it.days} />
        </div>
      ))}
    </div>
  );
}

// Today's plan section
function TodayPlan({ group, onOpenRecipe, useAvatars }) {
  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '14px 14px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-faint)' }}>Heute geplant</div>
          <div style={{ fontFamily: 'var(--head)', fontSize: 17, fontWeight: 600, marginTop: 2 }}>Spinat-Tomaten-Pasta</div>
        </div>
        <AvatarStack members={[group.members[0], group.members[3]]} useAvatars={useAvatars} />
      </div>
      <div style={{ display: 'flex', padding: '0 14px 14px', gap: 8 }}>
        <span className="chip">🍝 20 min</span>
        <span className="chip">482 kcal</span>
        <span className="chip primary">✓ Alle Zutaten da</span>
      </div>
      <button onClick={() => onOpenRecipe(RECIPES[1])} style={{
        appearance: 'none', border: 0, background: 'var(--primary)', color: 'white',
        padding: '13px', width: '100%', fontWeight: 600, fontFamily: 'var(--body)', fontSize: 14,
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, cursor: 'pointer',
      }}>
        Rezept öffnen <Icon name="arrow" size={16} />
      </button>
    </div>
  );
}

function HomeScreen({ group, onNav, onOpenRecipe, onAddToList, t }) {
  const layout = t.homeLayout || 'fridge';
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <HomeGreeting group={group} t={t} />

      {/* Hero banner — Lena's bananas */}
      <Banner
        icon="🍌"
        title="4 Bananen werden überreif"
        body="Verwerten statt wegwerfen — wir haben 3 Rezeptideen für dich."
        action="Bananenbrot ansehen"
        onAction={() => onOpenRecipe(RECIPES[0])}
        tone="warn"
      />

      <HomeStats t={t} />

      <div className="section-h" style={{ marginTop: 2, marginBottom: 0 }}>
        <h3>Vorräte</h3>
        <button onClick={() => onNav('inventory')} className="link" style={{
          appearance: 'none', border: 0, background: 'transparent', cursor: 'pointer',
        }}>Alle ansehen</button>
      </div>

      {layout === 'fridge' && <HomeFridgeLayout group={group} onNav={onNav} onOpenRecipe={onOpenRecipe} t={t} />}
      {layout === 'cards' && <HomeCardsLayout group={group} onNav={onNav} onOpenRecipe={onOpenRecipe} t={t} />}
      {layout === 'list' && <HomeListLayout group={group} onNav={onNav} onOpenRecipe={onOpenRecipe} t={t} />}

      <div className="section-h" style={{ marginTop: 4, marginBottom: 0 }}>
        <h3>Heute auf dem Speiseplan</h3>
      </div>
      <TodayPlan group={group} onOpenRecipe={onOpenRecipe} useAvatars={t.useAvatars} />

      {/* Tasks preview */}
      <div className="section-h" style={{ marginTop: 4, marginBottom: 0 }}>
        <h3>Aufgaben heute</h3>
        <button onClick={() => onNav('tasks')} className="link" style={{
          appearance: 'none', border: 0, background: 'transparent', cursor: 'pointer',
        }}>Alle</button>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {TASKS.filter(x => !x.done).slice(0, 3).map((task, i, arr) => {
          const m = group.members.find(m => m.id === task.assignee);
          return (
            <div key={task.id} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
              borderBottom: i < arr.length - 1 ? '1px solid var(--line-soft)' : 'none',
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10, background: 'var(--primary-soft)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'var(--primary-ink)',
              }}>
                <Icon name={task.icon} size={18} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{task.title}</div>
                <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{task.when}</div>
              </div>
              <Avatar member={m} useAvatars={t.useAvatars} />
            </div>
          );
        })}
      </div>

      {t.gamification && (
        <div className="card" style={{
          background: 'linear-gradient(135deg, var(--primary-soft), var(--accent-soft))',
          border: 'none',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 32 }}>🏆</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--head)', fontWeight: 700, fontSize: 15 }}>14-Tage-Streak</div>
              <div style={{ fontSize: 12, color: 'var(--ink-soft)', marginTop: 2 }}>Diese Woche wurden 0 € verschwendet — super Team!</div>
            </div>
          </div>
          <div className="progress" style={{ marginTop: 12, background: 'rgba(255,255,255,0.5)' }}>
            <i style={{ width: '78%' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: 'var(--ink-soft)' }}>
            <span>78% gegen Lebensmittelverschwendung</span>
            <span style={{ fontWeight: 600 }}>14/30 Tage</span>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { HomeScreen });
