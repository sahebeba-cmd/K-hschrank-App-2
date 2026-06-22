// screens-recipes.jsx — Recipes list, Recipe detail, Cooking mode

function RecipesScreen({ group, onOpenRecipe, t }) {
  const [tab, setTab] = React.useState('suggested');
  const tabs = [
    { id: 'suggested', l: 'Vorschläge' },
    { id: 'mine', l: 'Meine' },
    { id: 'liked', l: 'Favoriten' },
    { id: 'plan', l: 'Wochenplan' },
  ];
  return (
    <div className="scroll-area" style={{ padding: '0 var(--pad) 16px', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div style={{ padding: '6px 2px 0' }}>
        <div style={{ fontSize: 13, color: 'var(--ink-faint)' }}>Was kann ich kochen?</div>
        <h1 style={{ fontSize: 26, marginTop: 4 }}>Rezepte mit dem,<br/>was schon da ist.</h1>
      </div>

      {/* Search */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px' }}>
        <Icon name="search" size={18} color="var(--ink-faint)" />
        <input placeholder="Suche Rezept oder Zutat…" style={{
          flex: 1, border: 0, background: 'transparent', fontFamily: 'var(--body)', fontSize: 14, outline: 'none',
        }} />
        <button className="chip primary" style={{ border: 0, cursor: 'pointer' }}>🍌 Bananen</button>
      </div>

      {/* Banana-bread hero card */}
      <div onClick={() => onOpenRecipe(RECIPES[0])} className="card" style={{
        padding: 0, overflow: 'hidden', cursor: 'pointer',
      }}>
        <RecipeImage recipe={RECIPES[0]} height={180} />
        <div style={{ padding: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span className="chip primary">✓ 7 von 8 Zutaten da</span>
            <span className="chip">🍌 4 Bananen verwerten</span>
          </div>
          <div style={{ fontFamily: 'var(--head)', fontWeight: 700, fontSize: 19 }}>{RECIPES[0].title}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-faint)', marginTop: 2 }}>{RECIPES[0].by}</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 10, fontSize: 12, color: 'var(--ink-soft)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="clock" size={14} /> {RECIPES[0].time}</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="flame" size={14} /> {RECIPES[0].cal} kcal</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon name="chef" size={14} /> {RECIPES[0].diff}</span>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginRight: -16, paddingRight: 16 }}>
        {tabs.map(tb => (
          <button key={tb.id} onClick={() => setTab(tb.id)} className={`chip ${tab === tb.id ? 'solid' : ''}`} style={{
            border: 0, cursor: 'pointer', padding: '7px 14px', fontSize: 13, flexShrink: 0,
          }}>{tb.l}</button>
        ))}
      </div>

      <div className="section-h" style={{ marginBottom: 0 }}>
        <h3>Mit dem, was du hast</h3>
        <span style={{ fontSize: 12, color: 'var(--ink-faint)' }}>{RECIPES.length - 1} Ideen</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {RECIPES.slice(1).map(r => (
          <div key={r.id} onClick={() => onOpenRecipe(r)} className="card" style={{
            padding: 10, cursor: 'pointer', display: 'flex', gap: 12, alignItems: 'center',
          }}>
            <div style={{
              width: 78, height: 78, borderRadius: 14, background: r.color,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0) 0 10px, rgba(255,255,255,0.2) 10px 11px)',
              }} />
              <span style={{ fontSize: 36, position: 'relative' }}>
                {{ pasta: '🍝', bowl: '🥗', yog: '🫐', omel: '🍳' }[r.image] || '🍽️'}
              </span>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 11, color: 'var(--primary-ink)', fontWeight: 600 }}>{r.badge}</div>
              <div style={{ fontFamily: 'var(--head)', fontWeight: 600, fontSize: 15, marginTop: 2 }}>{r.title}</div>
              <div style={{ display: 'flex', gap: 10, marginTop: 6, fontSize: 11.5, color: 'var(--ink-faint)' }}>
                <span>{r.time}</span>
                <span>·</span>
                <span>{r.cal} kcal</span>
                <span>·</span>
                <span>{r.have} von {r.have + r.need} Zutaten</span>
              </div>
            </div>
            <Icon name="chevR" size={18} color="var(--ink-faint)" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Detail screen
function RecipeDetail({ recipe, group, t, onBack, onStartCooking, onAddMissing }) {
  if (!recipe) return null;
  const ings = recipe.ingredients || [];
  const missing = ings.filter(i => !i.have);
  return (
    <div className="scroll-area" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Hero image */}
      <div style={{ position: 'relative' }}>
        <RecipeImage recipe={recipe} height={220} />
        <button onClick={onBack} style={{
          position: 'absolute', top: 12, left: 12,
          appearance: 'none', border: 0, background: 'rgba(255,255,255,0.92)',
          width: 38, height: 38, borderRadius: 999, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(6px)',
        }}><Icon name="chevL" size={20} /></button>
      </div>

      <div style={{ padding: 'var(--pad)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <div style={{ fontSize: 12, color: 'var(--primary-ink)', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{recipe.badge}</div>
          <h1 style={{ fontSize: 26, marginTop: 4, lineHeight: 1.15 }}>{recipe.title}</h1>
          <div style={{ fontSize: 13, color: 'var(--ink-faint)', marginTop: 4 }}>{recipe.by}</div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {recipe.tags?.map(tg => <span key={tg} className="chip">{tg}</span>)}
        </div>

        {/* Quick stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {[
            { l: 'Zeit', v: recipe.time, i: 'clock' },
            { l: 'Kalorien', v: `${recipe.cal} kcal`, i: 'flame' },
            { l: 'Niveau', v: recipe.diff, i: 'chef' },
          ].map((s, i) => (
            <div key={i} className="card-flat" style={{ padding: 12, textAlign: 'left' }}>
              <Icon name={s.i} size={16} color="var(--primary)" />
              <div style={{ fontSize: 11, color: 'var(--ink-soft)', marginTop: 6 }}>{s.l}</div>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{s.v}</div>
            </div>
          ))}
        </div>

        {/* Macro bar */}
        {recipe.macros && (
          <div className="card-flat" style={{ padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontFamily: 'var(--head)', fontWeight: 600, fontSize: 14 }}>Nährwerte pro Portion</div>
              <div style={{ fontSize: 11, color: 'var(--ink-faint)' }}>≈ {recipe.cal} kcal</div>
            </div>
            <div style={{ display: 'flex', borderRadius: 999, overflow: 'hidden', height: 10 }}>
              <div style={{ flex: recipe.macros.c, background: 'var(--primary)' }} />
              <div style={{ flex: recipe.macros.p, background: 'var(--warn)' }} />
              <div style={{ flex: recipe.macros.f, background: 'var(--accent)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 11.5 }}>
              <div><span style={{ color: 'var(--primary)', fontWeight: 700 }}>● </span>{recipe.macros.c}g KH</div>
              <div><span style={{ color: 'var(--warn)', fontWeight: 700 }}>● </span>{recipe.macros.p}g Protein</div>
              <div><span style={{ color: 'var(--accent)', fontWeight: 700 }}>● </span>{recipe.macros.f}g Fett</div>
            </div>
          </div>
        )}

        {/* Ingredients */}
        {ings.length > 0 && (
          <>
            <div className="section-h" style={{ marginBottom: 0 }}>
              <h3>Zutaten · {ings.length}</h3>
              {missing.length > 0 && <button onClick={() => onAddMissing(missing)} className="link" style={{
                appearance: 'none', border: 0, background: 'transparent', cursor: 'pointer',
              }}>+ {missing.length} fehlt → Liste</button>}
            </div>
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              {ings.map((ing, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                  borderBottom: i < ings.length - 1 ? '1px solid var(--line-soft)' : 'none',
                }}>
                  <div style={{
                    width: 22, height: 22, borderRadius: 999,
                    background: ing.have ? 'var(--primary)' : 'var(--bg-tint)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: ing.have ? 'none' : '2px solid var(--line)',
                  }}>
                    {ing.have && <Icon name="check" size={14} color="white" stroke={3} />}
                  </div>
                  <div style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{ing.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-faint)' }}>{ing.qty}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Steps preview */}
        {recipe.steps && (
          <>
            <div className="section-h" style={{ marginBottom: 0 }}>
              <h3>Zubereitung · {recipe.steps.length} Schritte</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {recipe.steps.slice(0, 3).map((s, i) => (
                <div key={i} className="card" style={{ display: 'flex', gap: 12 }}>
                  <div style={{
                    width: 28, height: 28, borderRadius: 999, background: 'var(--primary-soft)',
                    color: 'var(--primary-ink)', fontWeight: 700, fontFamily: 'var(--head)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    fontSize: 13,
                  }}>{i + 1}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14 }}>{s.t}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--ink-soft)', marginTop: 2, lineHeight: 1.4 }}>{s.d}</div>
                  </div>
                </div>
              ))}
              {recipe.steps.length > 3 && (
                <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--ink-faint)', padding: 6 }}>
                  +{recipe.steps.length - 3} weitere Schritte
                </div>
              )}
            </div>
          </>
        )}

        {/* Who's cooking */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar member={group.members[2]} useAvatars={t.useAvatars} size="md" />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{group.members[2].name} kocht heute</div>
            <div style={{ fontSize: 11.5, color: 'var(--ink-faint)' }}>Nach der Schule, ca. 15 Uhr</div>
          </div>
          <button className="btn ghost sm">Tauschen</button>
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{
        position: 'sticky', bottom: 0, padding: 'var(--pad)',
        background: 'linear-gradient(to top, var(--bg) 70%, transparent)',
        display: 'flex', gap: 8,
      }}>
        <button className="btn ghost" style={{ flex: 0 }}>♡</button>
        <button onClick={onStartCooking} className="btn" style={{ flex: 1 }}>
          <Icon name="chef" size={18} color="white" />
          Schritt-für-Schritt kochen
        </button>
      </div>
    </div>
  );
}

// Cooking mode — step-by-step interactive
function CookingMode({ recipe, onExit, t, group }) {
  const [step, setStep] = React.useState(0);
  const [timer, setTimer] = React.useState(null);
  const [timeLeft, setTimeLeft] = React.useState(0);
  const total = recipe.steps.length;
  const cur = recipe.steps[step];

  React.useEffect(() => {
    if (timer === null) return;
    const id = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(id); setTimer(null); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timer]);

  const startTimer = () => {
    if (cur.dur > 0) {
      setTimeLeft(cur.dur * 60);
      setTimer(Date.now());
    }
  };
  const next = () => setStep(s => Math.min(total - 1, s + 1));
  const prev = () => setStep(s => Math.max(0, s - 1));
  const fmtTime = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

  return (
    <div className="scroll-area" style={{
      background: 'var(--primary)', color: 'white', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ padding: '14px var(--pad) 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button onClick={onExit} style={{
          appearance: 'none', border: 0, background: 'rgba(255,255,255,0.15)', color: 'white',
          width: 38, height: 38, borderRadius: 999, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}><Icon name="close" size={20} color="white" /></button>
        <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600, letterSpacing: '0.04em' }}>SCHRITT {step + 1} VON {total}</div>
        <Avatar member={group.members[2]} useAvatars={t.useAvatars} />
      </div>

      {/* Progress dots */}
      <div style={{ padding: '14px var(--pad)', display: 'flex', gap: 4 }}>
        {recipe.steps.map((_, i) => (
          <div key={i} onClick={() => setStep(i)} style={{
            flex: 1, height: 4, borderRadius: 999, cursor: 'pointer',
            background: i <= step ? 'white' : 'rgba(255,255,255,0.25)',
            transition: 'background .2s',
          }} />
        ))}
      </div>

      <div style={{ padding: 'var(--pad)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: 32, lineHeight: 1.1, fontWeight: 700, marginBottom: 14 }}>{cur.t}</h1>
          <p style={{ fontSize: 17, lineHeight: 1.5, opacity: 0.94 }}>{cur.d}</p>

          {/* Timer */}
          {cur.dur > 0 && (
            <div style={{
              marginTop: 24, background: 'rgba(255,255,255,0.12)', borderRadius: 22, padding: 18,
              display: 'flex', alignItems: 'center', gap: 16, backdropFilter: 'blur(8px)',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: 999, background: 'white',
                color: 'var(--primary)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}><Icon name="clock" size={24} color="var(--primary)" /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, opacity: 0.8, fontWeight: 600 }}>TIMER</div>
                <div style={{ fontFamily: 'var(--head)', fontSize: 32, fontWeight: 700, fontVariantNumeric: 'tabular-nums', lineHeight: 1 }}>
                  {timer ? fmtTime(timeLeft) : `${cur.dur}:00`}
                </div>
              </div>
              <button onClick={startTimer} style={{
                appearance: 'none', border: 0, background: 'white', color: 'var(--primary)',
                fontFamily: 'var(--body)', fontWeight: 700, padding: '10px 16px', borderRadius: 999, cursor: 'pointer',
              }}>{timer ? 'Läuft…' : 'Start'}</button>
            </div>
          )}
        </div>

        <div style={{ display: 'flex', gap: 10, marginTop: 32 }}>
          <button onClick={prev} disabled={step === 0} style={{
            appearance: 'none', border: 0, background: 'rgba(255,255,255,0.15)', color: 'white',
            padding: '14px 18px', borderRadius: 999, fontSize: 15, fontWeight: 600, cursor: step === 0 ? 'not-allowed' : 'pointer',
            opacity: step === 0 ? 0.4 : 1, fontFamily: 'var(--body)',
          }}>← Zurück</button>
          <button onClick={step === total - 1 ? onExit : next} style={{
            flex: 1, appearance: 'none', border: 0, background: 'white', color: 'var(--primary)',
            padding: '14px 18px', borderRadius: 999, fontSize: 15, fontWeight: 700, cursor: 'pointer',
            fontFamily: 'var(--body)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            {step === total - 1 ? <>Fertig! 🎉</> : <>Weiter <Icon name="arrow" size={16} color="var(--primary)" /></>}
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { RecipesScreen, RecipeDetail, CookingMode });
