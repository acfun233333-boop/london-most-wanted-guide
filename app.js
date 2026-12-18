// Interactive 30-Mission Tracker + Collectibles Checklist for London Most Wanted 3D
(function () {
  const IS_ZH = (document.documentElement.lang || '').toLowerCase().startsWith('zh');
  const CASES_EN = [
    {
      id: "case1",
      name: "Case 1: The Soho Lead & Clerkenwell Clues (Missions 1–6)",
      tag: "Unlocks Free-Roam Open London Map",
      missions: [
        { id: "m01", num: 1, title: "First Briefing — Inspector Ross", area: "Westminster / Big Ben", tip: "Follow the yellow GPS waypoints cleanly to learn braking before turns; avoid oncoming double-decker buses on Westminster Bridge." },
        { id: "m02", num: 2, title: "Soho Record Shop Sweep", area: "Soho", tip: "Park near the side alley entrance before going on foot so you have an instant getaway route when the suspect bolts." },
        { id: "m03", num: 3, title: "Clerkenwell Clock Shop Clue", area: "Clerkenwell", tip: "Check the back counter and wall display for the mission clue trigger before exiting onto the main road." },
        { id: "m04", num: 4, title: "Black Sedan Stealth Tail", area: "Central London", tip: "Keep 2–3 car lengths behind the target. Never accelerate hard when the suspect pauses at red lights—let the awareness meter cool down." },
        { id: "m05", num: 5, title: "First Suspect Intercept (Vee's Crew)", area: "Trafalgar Square", tip: "Do not ram head-on! Tap the rear left or right quarter panel (PIT maneuver) to spin the sedan into the curb." },
        { id: "m06", num: 6, title: "City Perimeter Takedown", area: "Buckingham Palace Road", tip: "Let AI patrol cruisers box the target on straightaways, then block the front bumper to complete the arrest and unlock full open-city free roam." }
      ]
    },
    {
      id: "case2",
      name: "Case 2: Fragile Cargo & River Thames Chase (Missions 7–12)",
      tag: "Precision Driving + Speedboats",
      missions: [
        { id: "m07", num: 7, title: "Handle With Care (Antique Vase Delivery)", area: "Mayfair → Museum", tip: "Ease off the throttle before every 90-degree corner. No drifting—stay in the center lane to avoid parked cabs clipping your fenders." },
        { id: "m08", num: 8, title: "Alleyway Foot Pursuit", area: "Covent Garden", tip: "Cut diagonally across pedestrian plazas rather than following the road curve; watch stamina when vaulting low barriers." },
        { id: "m09", num: 9, title: "Thames Pier Ambush", area: "Embankment Pier", tip: "Clear the dock checkpoints sequentially before boarding the police speedboat." },
        { id: "m10", num: 10, title: "High-Speed Thames Pursuit", area: "River Thames", tip: "Aim slightly inside bridge pilings to shave seconds off turns; boats drift wide if you steer at full throttle." },
        { id: "m11", num: 11, title: "Docklands Warehouse Drop", area: "Canary Wharf / Docks", tip: "Switch to a nimble sports coupe or bike nearby to slip through the narrow container yard lanes." },
        { id: "m12", num: 12, title: "Vee's Courier Takedown", area: "South Bank", tip: "Anticipate the sharp U-turn near the riverfront and pin the van against the stone wall." }
      ]
    },
    {
      id: "case3",
      name: "Case 3: Underground & Bank Station (Missions 13–18)",
      tag: "Subway / Tube Missions",
      missions: [
        { id: "m13", num: 13, title: "City Informant Rendezvous", area: "City of London", tip: "Use the black cab shortcut lanes near narrow financial-district streets to beat the timer." },
        { id: "m14", num: 14, title: "Motorcycle Rooftop & Alley Dash", area: "Shoreditch", tip: "Motorbikes turn sharply but spin out on curbs—line up straight before hitting alley ramps." },
        { id: "m15", num: 15, title: "Last Train (Bank Underground Station)", area: "Bank Tube Station", tip: "Follow on-screen prompts step-by-step down the escalators to the platform. Don't sprint past the turnstile marker or the sequence won't trigger!" },
        { id: "m16", num: 16, title: "Platform Intercept", area: "Underground Line", tip: "Stay right behind the fleeing courier before the train doors close; hug the inner corridor wall to avoid commuters." },
        { id: "m17", num: 17, title: "Surface Extraction Drive", area: "Holborn", tip: "Grab the nearest sedan outside the station exit and break line-of-sight around two consecutive blocks." },
        { id: "m18", num: 18, title: "Sully's Lookout Bust", area: "Piccadilly Circus", tip: "Use the roundabout to cut across Sully's lookout car as it loops out toward Regent Street." }
      ]
    },
    {
      id: "case4",
      name: "Case 4: Tower Bridge & Aerial Ops (Missions 19–24)",
      tag: "Bridge Jumps + Helicopter",
      missions: [
        { id: "m19", num: 19, title: "Armored Van Shadow", area: "Tower Hill", tip: "Keep steady distance in heavy traffic; overtake slow buses on the inside so you don't lose visual lock." },
        { id: "m20", num: 20, title: "The Last Lift (Tower Bridge Is Closing)", area: "Tower Bridge", tip: "CRITICAL TIP: Start accelerating from at least 150 meters back in a fast car, stay dead-center between the towers, and hit the raising bridge ramp at max speed—do NOT steer mid-ramp!" },
        { id: "m21", num: 21, title: "Rooftop Stunt Escape", area: "Southwark", tip: "Tap brake lightly right after landing each jump to keep your suspension straight for the next rooftop." },
        { id: "m22", num: 22, title: "Chopper Recon Over Central London", area: "Skyline / Helipad", tip: "Keep altitude moderate so target markers on the street stay easy to track around tall buildings." },
        { id: "m23", num: 23, title: "Multi-Vehicle Checkpoint Relay", area: "Hyde Park → Westminster", tip: "Swap smoothly at each marker—avoid skidding past the vehicle swap circle." },
        { id: "m24", num: 24, title: "Vee Cornered at the Docks", area: "East London", tip: "Use AI cruisers as an anvil: herd Vee into the dead-end pier and finish the takedown." }
      ]
    },
    {
      id: "case5",
      name: "Case 5: Final Showdown — Vee & Sully (Missions 25–30)",
      tag: "Endgame High-Speed Pursuits",
      missions: [
        { id: "m25", num: 25, title: "Double Decoy Trap", area: "Kensington", tip: "Check the minimap icon pulse to spot which sports car is the real decoy before burning time on the wrong route." },
        { id: "m26", num: 26, title: "Night Rain Street Race", area: "Oxford Street", tip: "Brake 20% earlier on long straightaways; smooth corner exits beat reckless wall-bouncing." },
        { id: "m27", num: 27, title: "Embassy District Lockdown", area: "Belgravia", tip: "Watch for roadblock vans at intersections—slip through the sidewalk gap on the right side." },
        { id: "m28", num: 28, title: "Thames & Tunnel Sprint", area: "Blackwall / Embankment", tip: "Hold center line through tunnels where lighting narrows visibility." },
        { id: "m29", num: 29, title: "Sully's Final Run", area: "Westminster Loop", tip: "Wait until Sully enters the narrow bridge approach, then PIT-maneuver his rear bumper into the rail." },
        { id: "m30", num: 30, title: "London's Most Wanted — Grand Finale", area: "Big Ben → Tower Bridge", tip: "Combine every skill: clean cornering, timely vehicle swaps, and rear-quarter ramming to take down the final syndicate boss and achieve 100% story completion!" }
      ]
    }
  ];

  const COLLECTIBLES_EN = [
    { id: "c_ramps", label: "Stunt Ramps Master — Complete Central London & Docks stunt jumps" },
    { id: "c_parcels", label: "Lost Parcels Hunt — Collect hidden packages tucked in Soho, alleys & piers" },
    { id: "c_photos", label: "Landmark Photographer — Snap Big Ben, Tower Bridge, Buckingham Palace & London Eye" },
    { id: "c_taxi", label: "Side Job: Black Cab Fares — Complete passenger drop-offs in Free Roam" },
    { id: "c_amb", label: "Side Job: Ambulance & Bus Routes — Finish emergency & transit side missions" }
  ];

  const CASES_ZH = [{"id": "case1", "name": "案件一：苏豪区线索与克勒肯维尔谜团（第 1–6 关）", "tag": "通关后解锁伦敦全图自由探索", "missions": [{"id": "m01", "num": 1, "title": "首次简报 — 罗斯探长", "area": "威斯敏斯特 / 大本钟", "tip": "沿黄色 GPS 导航点平稳行驶，熟悉入弯前提前刹车；在威斯敏斯特桥上注意避让迎面驶来的双层巴士。"}, {"id": "m02", "num": 2, "title": "苏豪唱片店搜查", "area": "苏豪区 (Soho)", "tip": "下车调查前先把警车停在侧巷入口附近，嫌疑人逃跑时能第一时间上车追击。"}, {"id": "m03", "num": 3, "title": "克勒肯维尔钟表店线索", "area": "克勒肯维尔 (Clerkenwell)", "tip": "出门上主路前，务必先检查柜台后方与墙面陈列柜触发任务线索。"}, {"id": "m04", "num": 4, "title": "潜行尾随黑色轿车", "area": "伦敦市中心", "tip": "与目标保持 2–3 个车身距离。对方在红灯停车时千万别猛踩油门，等警戒条自然冷却。"}, {"id": "m05", "num": 5, "title": "首次拦截嫌疑人（Vee 团伙）", "area": "特拉法加广场", "tip": "切忌正面硬撞！并排行驶轻顶对方左后或右后翼子板（PIT 截停机动），将其甩尾逼停在路沿。"}, {"id": "m06", "num": 6, "title": "城市外围围堵抓捕", "area": "白金汉宫路", "tip": "在直道上配合 AI 巡逻车形成夹击，随后横向封堵目标车头即可完成逮捕，并立刻解锁全伦敦自由探索模式！"}]}, {"id": "case2", "name": "案件二：易碎古董与泰晤士河追击（第 7–12 关）", "tag": "精准驾驶 + 警用快艇", "missions": [{"id": "m07", "num": 7, "title": "小心轻放（古董花瓶押运）", "area": "梅菲尔 → 博物馆", "tip": "每个 90 度直角弯前必须提前松油门。严禁手刹漂移，尽量沿道路中线行驶以免蹭到路边停靠的出租车。"}, {"id": "m08", "num": 8, "title": "小巷徒步追捕", "area": "考文特花园", "tip": "直接斜穿步行广场抄近道，不要顺着弯路绕圈；翻越低矮护栏时留意体力条。"}, {"id": "m09", "num": 9, "title": "泰晤士河码头伏击", "area": "维多利亚堤岸码头", "tip": "按顺序逐一清理码头检查点后再登上警用快艇。"}, {"id": "m10", "num": 10, "title": "泰晤士河高速追击", "area": "泰晤士河", "tip": "过桥时略微贴近桥墩内侧切弯可省下数秒；快艇全速转向时船尾甩动很大，需提前打舵。"}, {"id": "m11", "num": 11, "title": "码头区仓库空投", "area": "金丝雀码头 / 船坞", "tip": "在附近换乘灵活的小跑车或摩托车，更容易穿行于狭窄的集装箱堆场通道。"}, {"id": "m12", "num": 12, "title": "拦截 Vee 的快递货车", "area": "泰晤士南岸", "tip": "预判河岸附近的急促掉头弯，抢先卡位将厢式货车死死顶在石墙上。"}]}, {"id": "case3", "name": "案件三：伦敦地铁与银行站追击（第 13–18 关）", "tag": "地铁 / 地下站台关卡", "missions": [{"id": "m13", "num": 13, "title": "金融城线人接头", "area": "伦敦金融城", "tip": "利用狭窄金融街区附近的黑色出租车捷径小道，轻松赶在倒计时结束前抵达。"}, {"id": "m14", "num": 14, "title": "摩托屋顶与窄巷飞驰", "area": "肖尔迪奇 (Shoreditch)", "tip": "摩托车转弯敏捷但磕到路牙极易打滑，冲上小巷跳板前务必提前摆正车身。"}, {"id": "m15", "num": 15, "title": "末班地铁（银行地铁站 Bank Station）", "area": "银行地铁站", "tip": "核心提示：顺着扶梯一步步跟紧屏幕交互提示下到站台。切勿冲太快越过闸机触发点，否则剧情不会推进！"}, {"id": "m16", "num": 16, "title": "站台极速拦截", "area": "地下铁路线", "tip": "趁地铁车门关闭前紧咬逃窜的信使，贴着通道内侧墙壁奔跑以避开通勤人群。"}, {"id": "m17", "num": 17, "title": "地面撤离狂飙", "area": "霍尔本 (Holborn)", "tip": "冲出地铁站出口后立刻抢占最近轿车，连续绕过两个街区迅速脱离敌人视线。"}, {"id": "m18", "num": 18, "title": "端掉 Sully 的望风哨", "area": "皮卡迪利广场", "tip": "借助环形广场抄内圈，在望风车转向摄政街时直接斜插截停。"}]}, {"id": "case4", "name": "案件四：伦敦塔桥飞跃与空中行动（第 19–24 关）", "tag": "大桥飞车 + 直升机侦察", "missions": [{"id": "m19", "num": 19, "title": "跟踪装甲运钞车", "area": "塔山 (Tower Hill)", "tip": "在拥堵车流中保持稳定跟车距离；遇到慢速公交车时从内侧超车，避免丢失目标锁定。"}, {"id": "m20", "num": 20, "title": "最后一次升桥（伦敦塔桥飞跃 / The Last Lift）", "area": "伦敦塔桥 (Tower Bridge)", "tip": "必看难点技巧：换高速跑车，至少在桥面 150 米外就开始地板油直线加速，对准双塔正中冲上正在升起的桥面——上坡后绝对不要打方向盘！"}, {"id": "m21", "num": 21, "title": "屋顶特技逃生", "area": "萨瑟克 (Southwark)", "tip": "每次飞跃落地瞬间轻点刹车稳住悬挂，防止车身偏斜冲出下一栋屋顶。"}, {"id": "m22", "num": 22, "title": "伦敦市中心直升机侦察", "area": "天际线 / 停机坪", "tip": "保持中等飞行高度，既能避开高楼遮挡，又方便持续锁定街道上的嫌疑车辆标记。"}, {"id": "m23", "num": 23, "title": "多载具检查点接力", "area": "海德公园 → 威斯敏斯特", "tip": "接近每个换车圆圈时提前减速停稳，避免冲过头浪费折返时间。"}, {"id": "m24", "num": 24, "title": "码头围剿 Vee", "area": "伦敦东区", "tip": "把 AI 警车当成铁砧，将 Vee 的座驾一路逼进死胡同码头完成合围抓捕。"}]}, {"id": "case5", "name": "案件五：终极对决 — Vee 与 Sully（第 25–30 关）", "tag": "终局高速追缉", "missions": [{"id": "m25", "num": 25, "title": "双诱饵陷阱", "area": "肯辛顿", "tip": "先观察小地图图标的闪烁频率辨别哪辆跑车是真诱饵，别把宝贵时间耗在假路线上。"}, {"id": "m26", "num": 26, "title": "雨夜街头飙车", "area": "牛津街", "tip": "长直道末端提前 20% 刹车；丝滑出弯比贴墙硬蹭快得多。"}, {"id": "m27", "num": 27, "title": "使馆区全面封锁", "area": "贝尔格莱维亚", "tip": "留意十字路口的封锁厢式警车，直接从右侧人行道缝隙钻过去即可无伤通过。"}, {"id": "m28", "num": 28, "title": "泰晤士河与隧道冲刺", "area": "布莱克沃尔 / 堤岸", "tip": "隧道内灯光较暗视野变窄，稳稳贴着中线全速冲刺。"}, {"id": "m29", "num": 29, "title": "Sully 的末路狂奔", "area": "威斯敏斯特环线", "tip": "耐心等到 Sully 驶入狭窄引桥路段，直接用 PIT 机动撞击其车尾将他死死挤向护栏。"}, {"id": "m30", "num": 30, "title": "伦敦头号通缉犯 — 最终决战", "area": "大本钟 → 伦敦塔桥", "tip": "综合运用全部技巧：丝滑过弯、精准换车与斜顶车尾截停，彻底击溃最终犯罪集团首脑，达成 100% 剧情通关！"}]}];
  const COLLECTIBLES_ZH = [{"id": "c_ramps", "label": "特技跳台大师 — 完成伦敦市中心与码头区全部飞车跳台"}, {"id": "c_parcels", "label": "遗失包裹搜寻 — 收集隐藏在苏豪区、暗巷与码头的秘密包裹"}, {"id": "c_photos", "label": "地标摄影师 — 打卡大本钟、伦敦塔桥、白金汉宫与伦敦眼"}, {"id": "c_taxi", "label": "支线工作：黑色出租车 — 在自由探索模式中完成乘客接送单"}, {"id": "c_amb", "label": "支线工作：救护车与巴士路线 — 完成紧急救援与公交专线任务"}];
  const CASES = IS_ZH ? CASES_ZH : CASES_EN;
  const COLLECTIBLES = IS_ZH ? COLLECTIBLES_ZH : COLLECTIBLES_EN;

  let doneSet = new Set(JSON.parse(localStorage.getItem('lmw3d_done') || '[]'));
  let activeCase = 'all';
  let searchQ = '';

  const elCases = document.getElementById('casesContainer');
  const elCollect = document.getElementById('collectiblesContainer');
  const elMissionStat = document.getElementById('statMissions');
  const elMissionBar = document.getElementById('barMissions');
  const elCollectStat = document.getElementById('statCollectibles');
  const elSearch = document.getElementById('searchInput');

  function save() {
    localStorage.setItem('lmw3d_done', JSON.stringify(Array.from(doneSet)));
    updateProgress();
  }

  function updateProgress() {
    let mCount = 0;
    CASES.forEach(c => c.missions.forEach(m => { if (doneSet.has(m.id)) mCount++; }));
    let cCount = 0;
    COLLECTIBLES.forEach(c => { if (doneSet.has(c.id)) cCount++; });
    elMissionStat.textContent = `${mCount} / 30`;
    elMissionBar.style.width = `${Math.round((mCount / 30) * 100)}%`;
    elCollectStat.textContent = `${cCount} / ${COLLECTIBLES.length}`;
  }

  function render() {
    elCases.innerHTML = '';
    const q = searchQ.toLowerCase().trim();
    CASES.forEach(cs => {
      if (activeCase !== 'all' && activeCase !== cs.id) return;
      const filtered = cs.missions.filter(m =>
        !q || m.title.toLowerCase().includes(q) || m.area.toLowerCase().includes(q) || m.tip.toLowerCase().includes(q) || (`mission ${m.num}`).includes(q) || (`任务 ${m.num}`).includes(q) || (`第${m.num}关`).includes(q)
      );
      if (!filtered.length) return;
      const sec = document.createElement('section');
      sec.className = 'case-section';
      sec.innerHTML = `<div class="case-head"><h2>${cs.name}</h2><span class="case-tag">${cs.tag}</span></div>`;
      const list = document.createElement('div');
      list.className = 'mission-list';
      filtered.forEach(m => {
        const checked = doneSet.has(m.id);
        const row = document.createElement('label');
        row.className = 'mission-row' + (checked ? ' done' : '');
        row.innerHTML = `
          <input type="checkbox" ${checked ? 'checked' : ''} data-id="${m.id}">
          <div>
            <div class="m-title">${IS_ZH ? `任务 ${m.num}：` : `Mission ${m.num}: `}${m.title}</div>
            <div class="m-meta">📍 ${m.area}</div>
            <div class="m-tip">${m.tip}</div>
          </div>
        `;
        row.querySelector('input').addEventListener('change', (e) => {
          if (e.target.checked) doneSet.add(m.id); else doneSet.delete(m.id);
          row.classList.toggle('done', e.target.checked);
          save();
        });
        list.appendChild(row);
      });
      sec.appendChild(list);
      elCases.appendChild(sec);
    });

    elCollect.innerHTML = '';
    COLLECTIBLES.forEach(c => {
      const checked = doneSet.has(c.id);
      const row = document.createElement('label');
      row.className = 'mission-row' + (checked ? ' done' : '');
      row.innerHTML = `<input type="checkbox" ${checked ? 'checked' : ''}><div><div class="m-title">${c.label}</div></div>`;
      row.querySelector('input').addEventListener('change', (e) => {
        if (e.target.checked) doneSet.add(c.id); else doneSet.delete(c.id);
        row.classList.toggle('done', e.target.checked);
        save();
      });
      elCollect.appendChild(row);
    });
    updateProgress();
  }

  document.querySelectorAll('.fbtn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fbtn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCase = btn.dataset.case;
      render();
    });
  });

  if (elSearch) {
    elSearch.addEventListener('input', (e) => {
      searchQ = e.target.value;
      render();
    });
  }

  render();
})();
