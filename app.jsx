// app.jsx — Main App component

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "theme": "garden",
  "font": "bricolage",
  "homeLayout": "fridge",
  "useAvatars": true,
  "gamification": true,
  "density": "cosy"
}/*EDITMODE-END*/;

function ThemeCssBridge({ t }) {
  // Inject CSS variables + load Google Fonts when font changes
  React.useEffect(() => {
    const font = FONT_PAIRINGS[t.font];
    let link = document.getElementById('app-google-font');
    if (!link) {
      link = document.createElement('link');
      link.id = 'app-google-font';
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = font.googleUrl;
  }, [t.font]);

  const css = buildCss(THEMES[t.theme], FONT_PAIRINGS[t.font], DENSITIES[t.density]);
  return <style>{css}</style>;
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [groupId, setGroupId] = React.useState('family');
  const [tab, setTab] = React.useState('home');
  const [stack, setStack] = React.useState([]); // sub-screens stacked over a tab
  const [showGroupSwitch, setShowGroupSwitch] = React.useState(false);
  const [showNotifications, setShowNotifications] = React.useState(false);
  const [shopping, setShopping] = React.useState(SHOPPING);
  const [tasks, setTasks] = React.useState(TASKS);

  const group = GROUPS[groupId];
  const top = stack[stack.length - 1];

  const navTo = (id) => { setStack([]); setTab(id); };
  const pushScreen = (screen) => setStack(s => [...s, screen]);
  const popScreen = () => setStack(s => s.slice(0, -1));

  const openRecipe = (recipe) => pushScreen({ type: 'recipe', recipe });
  const startCooking = (recipe) => pushScreen({ type: 'cooking', recipe });

  // Main tab content
  let body;
  if (top) {
    if (top.type === 'recipe') {
      body = <RecipeDetail recipe={top.recipe} group={group} t={t} onBack={popScreen} onStartCooking={() => startCooking(top.recipe)} onAddMissing={() => { popScreen(); navTo('shopping'); }} />;
    } else if (top.type === 'cooking') {
      body = <CookingMode recipe={top.recipe} onExit={popScreen} t={t} group={group} />;
    } else if (top.type === 'inventory') {
      body = <InventoryScreen group={group} t={t} onBack={popScreen} />;
    } else if (top.type === 'tasks') {
      body = <TasksScreen group={group} t={t} onBack={popScreen} tasks={tasks} setTasks={setTasks} />;
    } else if (top.type === 'costs') {
      body = <CostsScreen group={group} t={t} onBack={popScreen} />;
    } else if (top.type === 'activity') {
      body = <ActivityScreen group={group} t={t} onBack={popScreen} />;
    }
  } else {
    if (tab === 'home') body = <HomeScreen group={group} t={t} onNav={(id) => {
      if (id === 'inventory') pushScreen({ type: 'inventory' });
      else if (id === 'tasks') pushScreen({ type: 'tasks' });
      else navTo(id);
    }} onOpenRecipe={openRecipe} />;
    else if (tab === 'shopping') body = <ShoppingScreen group={group} t={t} shopping={shopping} setShopping={setShopping} />;
    else if (tab === 'recipes') body = <RecipesScreen group={group} t={t} onOpenRecipe={openRecipe} />;
    else if (tab === 'nutrition') body = <NutritionScreen group={group} t={t} />;
    else if (tab === 'more') body = <MoreScreen group={group} t={t}
      onSwitchGroup={() => setShowGroupSwitch(true)}
      onOpenSubScreen={(id) => {
        if (['inventory','tasks','costs','activity'].includes(id)) pushScreen({ type: id });
      }} />;
  }

  const hideChrome = top?.type === 'cooking';
  const unreadBadge = shopping.filter(s => !s.done && s.urgent).length;

  return (
    <>
      <ThemeCssBridge t={t} />
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 32, background: 'oklch(0.95 0.012 100)',
        backgroundImage: 'radial-gradient(circle at 15% 10%, oklch(0.96 0.025 70) 0, transparent 50%), radial-gradient(circle at 85% 90%, oklch(0.96 0.025 145) 0, transparent 50%)',
      }}>
        <AndroidDevice width={412} height={892}>
          <div className="app-root" style={{ position: 'relative' }}>
            {!hideChrome && (
              <AppHeader
                group={group}
                onSwitchGroup={() => setShowGroupSwitch(true)}
                onOpenNotifications={() => setShowNotifications(true)}
                unread={unreadBadge}
                useAvatars={t.useAvatars}
              />
            )}

            <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              {body}
            </div>

            {!hideChrome && !top && (
              <BottomNav current={tab} onChange={navTo} badgeCount={unreadBadge} />
            )}

            <NotificationsSheet open={showNotifications} onClose={() => setShowNotifications(false)} group={group} t={t} />
            <GroupSwitchSheet open={showGroupSwitch} onClose={() => setShowGroupSwitch(false)} current={groupId} onPick={(id) => { setGroupId(id); setStack([]); setTab('home'); }} />
          </div>
        </AndroidDevice>
      </div>

      <TweaksPanel>
        <TweakSection label="Layout">
          <TweakRadio label="Home" value={t.homeLayout} options={[
            { value: 'fridge', label: 'Fach' },
            { value: 'cards', label: 'Karten' },
            { value: 'list', label: 'Liste' },
          ]} onChange={(v) => setTweak('homeLayout', v)} />
          <TweakRadio label="Dichte" value={t.density} options={[
            { value: 'cosy', label: 'Gemütlich' },
            { value: 'compact', label: 'Kompakt' },
          ]} onChange={(v) => setTweak('density', v)} />
        </TweakSection>
        <TweakSection label="Theme">
          <ThemePicker t={t} setTweak={setTweak} />
          <TweakSelect label="Schrift" value={t.font}
            options={Object.entries(FONT_PAIRINGS).map(([k, v]) => ({ value: k, label: v.name }))}
            onChange={(v) => setTweak('font', v)} />
        </TweakSection>
        <TweakSection label="Personalisierung">
          <TweakToggle label="Farbige Avatare" value={t.useAvatars} onChange={(v) => setTweak('useAvatars', v)} />
          <TweakToggle label="Gamification" value={t.gamification} onChange={(v) => setTweak('gamification', v)} />
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

// TweakColor passes the whole option object back when option is {value, colors}, not just colors array.
// We need to override the behavior: extract value when given options like that.
// Simpler — patch by wrapping our options as raw arrays + intercepting.

// We'll work around by using TweakSelect for theme instead if needed. But the color chips look nicer.
// Patch: For our usage, TweakColor compares JSON.stringify(o) which is the whole object {value, colors}.
// Let's make options just the color arrays and map them by index in onChange.

function ThemePicker({ t, setTweak }) {
  const palettes = {
    garden: ['oklch(0.55 0.13 148)', 'oklch(0.62 0.17 28)', 'oklch(0.72 0.16 65)'],
    sunrise: ['oklch(0.66 0.17 55)', 'oklch(0.6 0.17 25)', 'oklch(0.6 0.14 145)'],
    berry: ['oklch(0.5 0.16 340)', 'oklch(0.65 0.15 50)', 'oklch(0.6 0.14 145)'],
    tomato: ['oklch(0.6 0.18 25)', 'oklch(0.6 0.15 145)', 'oklch(0.7 0.16 65)'],
  };
  const keys = Object.keys(palettes);
  const current = palettes[t.theme];
  return (
    <TweakColor label="Palette" value={current}
      options={Object.values(palettes)}
      onChange={(v) => {
        const idx = Object.values(palettes).findIndex(p => JSON.stringify(p) === JSON.stringify(v));
        if (idx >= 0) setTweak('theme', keys[idx]);
      }} />
  );
}

window.App = App;
window.ThemePicker = ThemePicker;
