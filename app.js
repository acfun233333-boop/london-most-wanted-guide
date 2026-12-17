// Interactive 30-Mission Tracker + Collectibles Checklist for London Most Wanted 3D
(function () {
  const CASES = [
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

  const COLLECTIBLES = [
    { id: "c_ramps", label: "Stunt Ramps Master — Complete Central London & Docks stunt jumps" },
    { id: "c_parcels", label: "Lost Parcels Hunt — Collect hidden packages tucked in Soho, alleys & piers" },
    { id: "c_photos", label: "Landmark Photographer — Snap Big Ben, Tower Bridge, Buckingham Palace & London Eye" },
    { id: "c_taxi", label: "Side Job: Black Cab Fares — Complete passenger drop-offs in Free Roam" },
    { id: "c_amb", label: "Side Job: Ambulance & Bus Routes — Finish emergency & transit side missions" }
  ];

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
        !q || m.title.toLowerCase().includes(q) || m.area.toLowerCase().includes(q) || m.tip.toLowerCase().includes(q) || (`mission ${m.num}`).includes(q)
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
            <div class="m-title">Mission ${m.num}: ${m.title}</div>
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
