// ui.jsx — Shared UI primitives

// Avatar: shows initial OR an emoji "face" when avatars are off
function Avatar({ member, size = 'sm', useAvatars = true }) {
  if (!member) return null;
  const cls = `avatar ${size === 'lg' ? 'lg' : size === 'md' ? 'md' : ''}`;
  if (!useAvatars) {
    return (
      <div className={cls} style={{ background: 'var(--bg-tint)', color: 'var(--ink-soft)', border: '1px solid var(--line)' }}>
        {member.short}
      </div>
    );
  }
  return (
    <div className={cls} style={{ background: member.color }}>
      {member.short}
    </div>
  );
}

function AvatarStack({ members, useAvatars = true, max = 4 }) {
  const shown = members.slice(0, max);
  const overflow = members.length - shown.length;
  return (
    <div className="avatar-stack">
      {shown.map(m => <Avatar key={m.id} member={m} useAvatars={useAvatars} />)}
      {overflow > 0 && (
        <div className="avatar" style={{ background: 'var(--bg-tint)', color: 'var(--ink-soft)', border: '1px solid var(--line)' }}>
          +{overflow}
        </div>
      )}
    </div>
  );
}

// Days-until-expiry chip
function ExpiryChip({ days }) {
  let cls = 'chip primary';
  let label = `${days} Tage`;
  if (days <= 1) { cls = 'chip accent'; label = days === 0 ? 'Heute' : 'Morgen'; }
  else if (days <= 3) { cls = 'chip warn'; label = `${days} Tage`; }
  else if (days > 30) { label = 'frisch'; cls = 'chip'; }
  return <span className={cls}>{label}</span>;
}

function ExpiryDot({ days }) {
  let bg = 'oklch(0.7 0.13 145)';
  if (days <= 1) bg = 'oklch(0.62 0.18 25)';
  else if (days <= 3) bg = 'oklch(0.72 0.16 65)';
  return <div className="expire-dot" style={{ background: bg }} />;
}

// Tab bar bottom navigation
const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'shopping', label: 'Liste', icon: 'list' },
  { id: 'recipes', label: 'Rezepte', icon: 'chef' },
  { id: 'nutrition', label: 'Nährwerte', icon: 'chart' },
  { id: 'more', label: 'Mehr', icon: 'settings' },
];

function BottomNav({ current, onChange, badgeCount = 0 }) {
  return (
    <div style={{
      background: 'var(--surface)',
      borderTop: '1px solid var(--line-soft)',
      padding: '6px 4px 8px',
      display: 'flex',
      justifyContent: 'space-around',
      gap: 2,
    }}>
      {NAV_ITEMS.map(it => {
        const active = current === it.id;
        return (
          <button key={it.id} onClick={() => onChange(it.id)} style={{
            appearance: 'none', border: 0, background: 'transparent',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '6px 8px', borderRadius: 12, cursor: 'pointer',
            color: active ? 'var(--primary-ink)' : 'var(--ink-faint)',
            flex: 1, position: 'relative',
          }}>
            <div style={{
              padding: '4px 14px', borderRadius: 999,
              background: active ? 'var(--primary-soft)' : 'transparent',
              transition: 'background .15s',
            }}>
              <Icon name={it.icon} size={22} />
            </div>
            <div style={{ fontSize: 10.5, fontWeight: active ? 600 : 500 }}>{it.label}</div>
            {it.id === 'shopping' && badgeCount > 0 && (
              <div style={{
                position: 'absolute', top: 2, right: '18%',
                background: 'var(--accent)', color: 'white',
                fontSize: 10, fontWeight: 700,
                padding: '1px 5px', borderRadius: 999, minWidth: 16, textAlign: 'center',
              }}>{badgeCount}</div>
            )}
          </button>
        );
      })}
    </div>
  );
}

// Top app header
function AppHeader({ group, onSwitchGroup, onOpenNotifications, unread = 0, useAvatars = true }) {
  return (
    <div style={{
      padding: '8px var(--pad) 4px',
      background: 'var(--bg)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
    }}>
      <button onClick={onSwitchGroup} style={{
        appearance: 'none', border: 0, background: 'transparent', cursor: 'pointer', padding: 0,
        display: 'flex', alignItems: 'center', gap: 10, color: 'var(--ink)',
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 12, background: 'var(--primary-soft)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
        }}>{group.emoji}</div>
        <div style={{ textAlign: 'left' }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--ink-faint)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{group.type}</div>
          <div style={{ fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
            {group.name}
            <Icon name="chevD" size={14} color="var(--ink-faint)" />
          </div>
        </div>
      </button>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <button onClick={onOpenNotifications} style={{
          appearance: 'none', border: 0, background: 'var(--surface)',
          width: 40, height: 40, borderRadius: 999, cursor: 'pointer', position: 'relative',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1px solid var(--line-soft)',
        }}>
          <Icon name="bell" size={20} />
          {unread > 0 && (
            <div style={{
              position: 'absolute', top: 8, right: 8, width: 8, height: 8,
              background: 'var(--accent)', borderRadius: 999, border: '2px solid var(--surface)',
            }} />
          )}
        </button>
        <AvatarStack members={group.members.slice(0, 3)} useAvatars={useAvatars} max={3} />
      </div>
    </div>
  );
}

// Placeholder visual for recipes
function RecipeImage({ recipe, height = 140 }) {
  const emoji = { 'banana-bread': '🍌', pasta: '🍝', bowl: '🥗', yog: '🫐', omel: '🍳' }[recipe.image] || '🍽️';
  return (
    <div style={{
      height, borderRadius: 18, background: recipe.color,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.0) 0 14px, rgba(255,255,255,0.25) 14px 15px)',
      }} />
      <span style={{ fontSize: 64, position: 'relative', filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.08))' }}>{emoji}</span>
      <div style={{
        position: 'absolute', top: 10, left: 10,
        background: 'rgba(255,255,255,0.85)', padding: '3px 8px', borderRadius: 999,
        fontSize: 10, fontWeight: 700, color: 'var(--ink)', backdropFilter: 'blur(6px)',
      }}>{recipe.badge}</div>
    </div>
  );
}

// Sheet/modal
function Sheet({ open, onClose, title, children, height = 'auto' }) {
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
    }}>
      <div onClick={onClose} style={{
        position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.4)', animation: 'fadeIn .2s',
      }} />
      <div className="slide-up" style={{
        position: 'relative', background: 'var(--bg)', borderRadius: '24px 24px 0 0',
        padding: 'var(--pad)', maxHeight: '88%', overflow: 'auto', boxShadow: '0 -10px 40px rgba(0,0,0,0.2)',
      }}>
        <div style={{ width: 36, height: 4, background: 'var(--line)', borderRadius: 999, margin: '0 auto 14px' }} />
        {title && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
            <h2 style={{ fontSize: 20 }}>{title}</h2>
            <button onClick={onClose} style={{
              appearance: 'none', border: 0, background: 'var(--bg-tint)', width: 32, height: 32,
              borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}><Icon name="close" size={18} /></button>
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

// Banner — notification at top of screen
function Banner({ icon, title, body, action, onAction, onDismiss, tone = 'primary' }) {
  const toneStyles = {
    primary: { bg: 'var(--primary-soft)', ink: 'var(--primary-ink)', emoji: 'var(--primary)' },
    warn: { bg: 'var(--warn-soft)', ink: 'oklch(0.4 0.1 65)', emoji: 'var(--warn)' },
    accent: { bg: 'var(--accent-soft)', ink: 'var(--accent)', emoji: 'var(--accent)' },
  }[tone];
  return (
    <div style={{
      background: toneStyles.bg, borderRadius: 'var(--cardRadius)',
      padding: 14, display: 'flex', alignItems: 'flex-start', gap: 12,
    }}>
      <div style={{ fontSize: 24, lineHeight: 1 }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, color: toneStyles.ink, fontFamily: 'var(--head)', fontSize: 15 }}>{title}</div>
        <div style={{ fontSize: 13, color: toneStyles.ink, opacity: 0.85, marginTop: 2 }}>{body}</div>
        {action && (
          <button onClick={onAction} style={{
            appearance: 'none', border: 0, background: 'transparent',
            padding: '8px 0 0', color: toneStyles.ink, fontWeight: 700, fontSize: 13, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 4,
          }}>{action} <Icon name="arrow" size={14} /></button>
        )}
      </div>
      {onDismiss && (
        <button onClick={onDismiss} style={{
          appearance: 'none', border: 0, background: 'transparent', color: toneStyles.ink,
          opacity: 0.6, cursor: 'pointer', padding: 0,
        }}><Icon name="close" size={16} /></button>
      )}
    </div>
  );
}

Object.assign(window, { Avatar, AvatarStack, ExpiryChip, ExpiryDot, BottomNav, AppHeader, RecipeImage, Sheet, Banner, NAV_ITEMS });
