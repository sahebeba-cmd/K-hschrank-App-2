// screens-list.jsx — Shopping list & Inventory

function ShoppingScreen({ group, t, shopping, setShopping }) {
  const [filter, setFilter] = React.useState('open');
  const filtered = shopping.filter(s => filter === 'open' ? !s.done : filter === 'done' ? s.done : true);
  const grouped = filtered.reduce((acc, it) => {
    (acc[it.cat] ||= []).push(it); return acc;
  }, {});
  const totalOpen = shopping.filter(s => !s.done).length;
  const totalDone = shopping.filter(s => s.done).length;
  const totalCost = shopping.reduce((s, x) => s + x.price, 0);

  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ padding: '6px 2px 0' }}>
        <div style={{ fontSize: 13, color: 'var(--ink-faint)' }}>Geteilte Einkaufsliste</div>
        <h1 style={{ fontSize: 26, marginTop: 4 }}>{totalOpen} offen · {totalDone} erledigt</h1>
      </div>

      {/* Summary card */}
      <div className="card" style={{
        background: 'var(--primary)', color: 'white', border: 'none',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
      }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Geschätzter Wert</div>
          <div style={{ fontFamily: 'var(--head)', fontSize: 28, fontWeight: 700, marginTop: 4, lineHeight: 1 }}>{totalCost.toFixed(2).replace('.', ',')} €</div>
          <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>≈ {(totalCost / group.members.length).toFixed(2).replace('.', ',')} € pro Person</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 11, opacity: 0.8, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase' }}>Einkauf heute</div>
          <AvatarStack members={[group.members[3]]} useAvatars={t.useAvatars} />
          <div style={{ fontSize: 12, marginTop: 4, opacity: 0.9 }}>{group.members[3].name} · 18 Uhr</div>
        </div>
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 6 }}>
        {[{ id: 'open', l: `Offen · ${totalOpen}` }, { id: 'done', l: `Erledigt · ${totalDone}` }, { id: 'all', l: 'Alle' }].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} className={`chip ${filter === f.id ? 'solid' : ''}`} style={{
            border: 0, cursor: 'pointer', padding: '7px 14px', fontSize: 13,
          }}>{f.l}</button>
        ))}
      </div>

      {/* Items grouped by category */}
      {Object.entries(grouped).map(([cat, items]) => (
        <div key={cat}>
          <div className="section-h">
            <h3>{cat}</h3>
            <span style={{ fontSize: 12, color: 'var(--ink-faint)' }}>{items.length}</span>
          </div>
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            {items.map((it, i) => {
              const m = group.members.find(x => x.id === it.addedBy);
              return (
                <div key={it.id} onClick={() => setShopping(prev => prev.map(s => s.id === it.id ? { ...s, done: !s.done } : s))} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px',
                  borderBottom: i < items.length - 1 ? '1px solid var(--line-soft)' : 'none',
                  opacity: it.done ? 0.5 : 1, cursor: 'pointer',
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 999,
                    border: it.done ? 'none' : '2px solid var(--line)',
                    background: it.done ? 'var(--primary)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', flexShrink: 0,
                  }}>{it.done && <Icon name="check" size={14} color="white" stroke={3} />}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: 15, fontWeight: 600, textDecoration: it.done ? 'line-through' : 'none',
                      display: 'flex', alignItems: 'center', gap: 8,
                    }}>
                      {it.name}
                      {it.urgent && !it.done && <span className="chip accent" style={{ padding: '2px 7px', fontSize: 10 }}>dringend</span>}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
                      {it.qty} · {it.price.toFixed(2).replace('.', ',')} €
                    </div>
                  </div>
                  <Avatar member={m} useAvatars={t.useAvatars} />
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Quick add */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 999, background: 'var(--primary)', color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="plus" size={18} color="white" stroke={2.4} /></div>
        <input placeholder="Was fehlt noch? z.B. Joghurt, Tomatenmark…" style={{
          flex: 1, border: 0, background: 'transparent', fontFamily: 'var(--body)', fontSize: 14, outline: 'none',
        }} />
        <button className="btn sm">Hinzufügen</button>
      </div>
    </div>
  );
}

function InventoryScreen({ group, t, onBack }) {
  const inv = INVENTORY.family;
  const all = [...inv.fridge, ...inv.pantry, ...inv.freezer];
  const expSoon = all.filter(x => x.days <= 3).sort((a, b) => a.days - b.days);
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 0' }}>
        <button onClick={onBack} style={{
          appearance: 'none', border: 0, background: 'var(--surface)', width: 36, height: 36, borderRadius: 999,
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          border: '1px solid var(--line-soft)',
        }}><Icon name="chevL" size={18} /></button>
        <h1 style={{ fontSize: 22 }}>Vorräte</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {[{ l: 'Kühlung', n: inv.fridge.length, i: 'fridge' }, { l: 'Vorrat', n: inv.pantry.length, i: 'pantry' }, { l: 'Gefrier', n: inv.freezer.length, i: 'snow' }].map((s, i) => (
          <div key={i} className="card-flat" style={{ padding: 12, textAlign: 'center' }}>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}><Icon name={s.i} size={20} color="var(--primary-ink)" /></div>
            <div style={{ fontSize: 22, fontWeight: 700, fontFamily: 'var(--head)', lineHeight: 1 }}>{s.n}</div>
            <div style={{ fontSize: 11, color: 'var(--ink-soft)', marginTop: 2 }}>{s.l}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="section-h">
          <h3>Bald verbrauchen</h3>
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {expSoon.map((it, i) => {
            const m = group.members.find(x => x.id === it.addedBy);
            return (
              <div key={it.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                borderBottom: i < expSoon.length - 1 ? '1px solid var(--line-soft)' : 'none',
              }}>
                <div style={{ fontSize: 22, width: 32, textAlign: 'center' }}>{it.emoji}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{it.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>{it.qty} · von {m?.name}</div>
                </div>
                <ExpiryChip days={it.days} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ShoppingScreen, InventoryScreen });
