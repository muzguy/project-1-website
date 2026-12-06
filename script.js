/* ==========================================================================
   Skyward — Space & Astronomy Explorer Interactive Script
   Pure Vanilla JS (No external frameworks or dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Verified Catalog & Lightbox Dataset
     ------------------------------------------------------------------------ */
  const EXPLORER_ITEMS = [
    {
      id: 'mars-planet',
      category: 'planets',
      categoryLabel: 'Planets',
      catalog: 'SOL-IV · MARS',
      title: 'Mars (The Red Planet)',
      agency: 'NASA / Viking & Perseverance',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/KSC-2012-3323/KSC-2012-3323~medium.jpg',
      fallback: 'assets/fallbacks/planet-mars.svg',
      alt: 'Mars globe showing iron-oxide surface and Valles Marineris canyon',
      distance: '227.9M km (1.52 AU)',
      scale: '3.72 m/s² (6,779 km Ø)',
      temp: '-65 °C avg (-140 to 20 °C)',
      fact: '687 Earth-day orbital period; 24h 37m solar day',
      summary:
        'Fourth planet from the Sun, home to Olympus Mons (the tallest known planetary volcano) and Jezero Crater, an ancient river delta currently explored by Perseverance.'
    },
    {
      id: 'jupiter-juno',
      category: 'planets',
      categoryLabel: 'Planets',
      catalog: 'SOL-V · JUPITER',
      title: 'Jupiter & Cloud Belts',
      agency: 'NASA / Juno Mission',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/PIA21771/PIA21771~medium.jpg',
      fallback: 'assets/fallbacks/planet-jupiter.svg',
      alt: 'Jupiter turbulent cloud bands and storm ovals photographed by Juno',
      distance: '778.5M km (5.20 AU)',
      scale: '24.79 m/s² (139,820 km Ø)',
      temp: '-110 °C (1-bar cloud deck)',
      fact: '9h 55m rotation; 95 confirmed moons including Europa & Io',
      summary:
        'Largest planet in the Solar System, composed primarily of hydrogen and helium. Its four Galilean moons are easily visible through standard 10x50 binoculars.'
    },
    {
      id: 'saturn-cassini',
      category: 'planets',
      categoryLabel: 'Planets',
      catalog: 'SOL-VI · SATURN',
      title: 'Saturn & Ring System',
      agency: 'NASA / ESA Cassini-Huygens',
      agencyLogo: 'assets/logos/esa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/PIA22766/PIA22766~small.jpg',
      fallback: 'assets/fallbacks/planet-saturn.svg',
      alt: 'Saturn illuminated ring arcs photographed by the Cassini spacecraft',
      distance: '1.43B km (9.58 AU)',
      scale: '10.44 m/s² (116,460 km Ø)',
      temp: '-140 °C (1-bar cloud deck)',
      fact: 'Ring span ~282,000 km wide yet often only 10 meters thick',
      summary:
        'Gas giant renowned for its icy main rings (A, B, and C rings) divided by the Cassini Division. Its largest moon, Titan, holds liquid methane lakes beneath a dense nitrogen haze.'
    },
    {
      id: 'orion-nebula',
      category: 'deep-space',
      categoryLabel: 'Nebulae & Galaxies',
      catalog: 'M42 · NGC 1976',
      title: 'Orion Nebula (M42)',
      agency: 'NASA / ESA Hubble Archive',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/PIA04227/PIA04227~small.jpg',
      fallback: 'assets/fallbacks/nebula-orion.svg',
      alt: 'Orion Nebula glowing hydrogen clouds and young Trapezium stars',
      distance: '1,344 light-years',
      scale: '~24 light-years across',
      temp: '~10,000 K (ionized H-II core)',
      fact: 'Contains the Trapezium open star cluster (< 1M years old)',
      summary:
        'Brightest diffuse emission nebula in Earth’s night sky, located just south of Orion’s Belt. Visible to the unaided eye as a fuzzy star under rural skies.'
    },
    {
      id: 'andromeda-m31',
      category: 'deep-space',
      categoryLabel: 'Nebulae & Galaxies',
      catalog: 'M31 · NGC 224',
      title: 'Andromeda Galaxy (M31)',
      agency: 'NASA / GALEX & Optical Survey',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/0002272/0002272~medium.jpg',
      fallback: 'assets/fallbacks/galaxy-andromeda.svg',
      alt: 'Andromeda spiral galaxy core and dusty outer spiral arms',
      distance: '2.537 million light-years',
      scale: '~152,000 light-years Ø',
      temp: '1 trillion+ stars',
      fact: 'Approaching the Milky Way at ~110 km/s',
      summary:
        'Nearest major spiral galaxy to the Milky Way. Under Bortle 4 or darker skies, its bright core appears as an elongated patch roughly six times wider than the full Moon in deep exposures.'
    },
    {
      id: 'hubble-hst',
      category: 'missions',
      categoryLabel: 'Telescopes & Missions',
      catalog: 'HST · LEO 540 KM',
      title: 'Hubble Space Telescope',
      agency: 'NASA / ESA (STS-61 Servicing)',
      agencyLogo: 'assets/logos/esa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/sts061-57-021/sts061-57-021~medium.jpg',
      fallback: 'assets/fallbacks/telescope-hubble.svg',
      alt: 'Hubble Space Telescope above Earth limb during Space Shuttle servicing',
      distance: '535 km Low Earth Orbit',
      scale: '2.4 m primary mirror',
      temp: 'UV, Visible & Near-IR',
      fact: 'Launched 1990; over 1.6 million observations recorded',
      summary:
        'Orbital observatory that pinned down the Hubble constant, imaged the Hubble Ultra Deep Field, and operated for over three decades thanks to five Space Shuttle servicing missions.'
    },
    {
      id: 'jwst-explorer',
      category: 'missions',
      categoryLabel: 'Telescopes & Missions',
      catalog: 'JWST · L2 ORBIT',
      title: 'James Webb Deep Field',
      agency: 'NASA / ESA / CSA',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'images/jwst-deepfield.jpg',
      fallback: 'images/jwst-deepfield.jpg',
      alt: 'Deep-field infrared view showing ancient gravitationally lensed galaxies',
      distance: '1.5 million km (Sun-Earth L2)',
      scale: '6.5 m gold-coated beryllium',
      temp: '-233 °C cold side (40 K)',
      fact: 'Detects infrared light stretched from the first 400M years after Big Bang',
      summary:
        'Largest optical/infrared telescope ever flown in space, shielded by a five-layer Kapton sunshield to keep its cryogenic detectors cold enough to resolve early-universe galaxies.'
    },
    {
      id: 'artemis-orion',
      category: 'missions',
      categoryLabel: 'Telescopes & Missions',
      catalog: 'ARTEMIS I · DRO',
      title: 'Artemis & Orion Spacecraft',
      agency: 'NASA / ESA Service Module',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/Artemis%20I%20FD%2017%20Orion%20and%20a%20Crescent%20Moon/Artemis%20I%20FD%2017%20Orion%20and%20a%20Crescent%20Moon~medium.jpg',
      fallback: 'assets/fallbacks/mission-artemis.svg',
      alt: 'Orion spacecraft in distant retrograde lunar orbit with a crescent Moon',
      distance: '432,210 km peak from Earth',
      scale: 'SLS Block 1 (39.1 MN thrust)',
      temp: '25.5-day cislunar flight',
      fact: 'Farthest distance reached by a human-rated spacecraft',
      summary:
        'Uncrewed 2022 flight test validating the Space Launch System, European Service Module, and Orion heat shield ahead of crewed lunar south-pole exploration.'
    }
  ];

  // Additional gallery entries referenced by Hero, Missions, and Stargazing sections
  const EXTRA_LIGHTBOX_ITEMS = [
    {
      id: 'carina-hero',
      catalog: 'NGC 3372 · CARINA',
      title: 'Emission Nebula Dust Pillars',
      agency: 'Deep-Space Optical / IR Reference',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'images/hero-nebula.jpg',
      fallback: 'assets/fallbacks/nebula-orion.svg',
      alt: 'Deep-space emission nebula showing cosmic dust pillars in slate-blue and warm copper tones',
      distance: '~8,500 light-years',
      scale: 'Carina–Sagittarius Arm',
      temp: 'Ionized H-II & Molecular Dust',
      fact: 'Stellar winds from massive O-type stars sculpt the dust ridges',
      summary:
        'Towering interstellar gas and dust columns illuminated by intense ultraviolet radiation from newly formed massive stars inside the nebula core.'
    },
    {
      id: 'apollo-11',
      catalog: 'AS-506 · JULY 1969',
      title: 'Apollo 11 Lunar Landing',
      agency: 'NASA Apollo Program',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'images/apollo-lunar.jpg',
      fallback: 'assets/fallbacks/mission-artemis.svg',
      alt: 'Archival-style view of the cratered lunar surface with a lunar lander module',
      distance: '384,400 km (Mare Tranquillitatis)',
      scale: 'Saturn V · 110.6 m tall',
      temp: '21h 36m on lunar surface',
      fact: 'Returned 21.55 kg of lunar basalt and deployed laser retroreflectors',
      summary:
        'First crewed landing on another celestial body. Laser retroreflectors placed during Apollo still bounce Earth-based laser pulses back today to measure lunar recession.'
    },
    {
      id: 'jwst-mission',
      catalog: 'JWST · L2 ORBIT',
      title: 'James Webb Space Telescope',
      agency: 'NASA / ESA / CSA',
      agencyLogo: 'assets/logos/esa-emblem.svg',
      image: 'images/jwst-deepfield.jpg',
      fallback: 'images/jwst-deepfield.jpg',
      alt: 'Deep-field astronomical photograph showing distant galaxies with six-point diffraction spikes',
      distance: '1.5 million km (L2)',
      scale: '6.5 m primary mirror',
      temp: '0.6 – 28.3 µm Infrared',
      fact: '18 hexagonal beryllium-gold mirror segments aligned to nanometer precision',
      summary:
        'Stationed at the Sun-Earth L2 Lagrange point, JWST captures faint infrared photons stretched by cosmic expansion and probes exoplanet atmospheric chemistry.'
    },
    {
      id: 'voyager-1',
      catalog: 'VGR-1 · INTERSTELLAR',
      title: 'Voyager 1 Interstellar Probe',
      agency: 'NASA JPL Deep Space Network',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/PIA22915/PIA22915~small.jpg',
      fallback: 'assets/fallbacks/probe-voyager.svg',
      alt: 'Voyager spacecraft crossing the outer heliosphere into interstellar space',
      distance: '> 165 AU (~24.7 billion km)',
      scale: '3.7 m High-Gain Antenna',
      temp: 'Launched Sept 5, 1977',
      fact: 'One-way radio signal takes over 22 hours to reach Earth',
      summary:
        'After revolutionizing planetary science at Jupiter and Saturn, Voyager 1 crossed the heliopause in 2012 and continues measuring interstellar plasma waves.'
    },
    {
      id: 'perseverance',
      catalog: 'MARS 2020 · JEZERO',
      title: 'Mars Perseverance Rover',
      agency: 'NASA / JPL',
      agencyLogo: 'assets/logos/nasa-emblem.svg',
      image: 'https://images-assets.nasa.gov/image/PIA24320/PIA24320~medium.jpg',
      fallback: 'assets/fallbacks/planet-mars.svg',
      alt: 'Mars Perseverance rover landing in Jezero Crater',
      distance: 'Jezero Crater (18.38°N, 77.58°E)',
      scale: '1,025 kg · MMRTG nuclear power',
      temp: 'Landed Feb 18, 2021',
      fact: 'Ingenuity Mars helicopter completed 72 powered flights in thin CO2 air',
      summary:
        'Drills and seals Martian core samples from an ancient lakebed delta while testing oxygen production (MOXIE) directly from atmospheric carbon dioxide.'
    },
    {
      id: 'milky-way-sky',
      catalog: 'BORTLE 1-2 · ZENITH',
      title: 'Dark-Sky Milky Way Horizon',
      agency: 'Observational Field Reference',
      agencyLogo: 'assets/logos/patch-deep-space.svg',
      image: 'images/night-sky.jpg',
      fallback: 'assets/fallbacks/nebula-orion.svg',
      alt: 'Milky Way dust band arching over dark mountain silhouettes under a crisp starry sky',
      distance: '26,000 ly to Galactic Center',
      scale: 'Bortle Class 1-2 Site',
      temp: '25 min human dark adaptation',
      fact: 'Human eyes need ~25 minutes without white light for peak rod sensitivity',
      summary:
        'Away from urban skyglow, the dense Sagittarius dust lanes of our galaxy arch cleanly across the sky alongside thousands of stars visible to the unaided eye.'
    }
  ];

  const ALL_LIGHTBOX_ITEMS = [...EXPLORER_ITEMS, ...EXTRA_LIGHTBOX_ITEMS];

  /* ------------------------------------------------------------------------
     2. Verified Cosmic Fact Ticker Data
     ------------------------------------------------------------------------ */
  const COSMIC_FACTS = [
    {
      category: 'Deep Space',
      text: 'Light from the Andromeda Galaxy (M31) takes roughly 2.537 million years to reach Earth, making it the most distant object easily visible to the unaided eye.'
    },
    {
      category: 'Orbital Physics',
      text: 'A day on Venus (243 Earth days) is longer than its year (224.7 Earth days), and it rotates backward compared to most planets.'
    },
    {
      category: 'Spaceflight',
      text: 'Voyager 1 is so far away that radio commands traveling at the speed of light take more than 22 hours each way to reach the spacecraft.'
    },
    {
      category: 'Planetary Science',
      text: 'Saturn’s main ring system spans roughly 282,000 km across—three-quarters of the distance from Earth to the Moon—yet averages only about 10 meters thick.'
    },
    {
      category: 'Observational',
      text: 'Dim red light preserves rhodopsin in retinal rod cells, letting astronomers read star charts without resetting 25 minutes of dark adaptation.'
    },
    {
      category: 'Instrumentation',
      text: 'JWST orbits the Sun-Earth L2 point 1.5 million km away so Earth, Moon, and Sun always stay behind its five-layer Kapton sunshield.'
    },
    {
      category: 'Planetary Science',
      text: 'On Mars, Olympus Mons rises roughly 21.9 km above the planetary datum—more than twice the elevation of Mount Everest above sea level.'
    },
    {
      category: 'Spaceflight',
      text: 'ISRO’s Chandrayaan-3 Vikram lander achieved the first soft landing near the lunar south pole region in August 2023.'
    }
  ];

  /* ------------------------------------------------------------------------
     3. Weight & Age Calculator Worlds Data
     ------------------------------------------------------------------------ */
  const WORLDS = [
    { name: 'Moon', gravityRatio: 0.165, gravityMs2: '1.62 m/s²', orbitalYears: 0.0748, note: '13.37 lunar orbits per Earth year' },
    { name: 'Mercury', gravityRatio: 0.378, gravityMs2: '3.70 m/s²', orbitalYears: 0.2408, note: 'Orbital period: 88 Earth days' },
    { name: 'Venus', gravityRatio: 0.907, gravityMs2: '8.87 m/s²', orbitalYears: 0.6152, note: 'Orbital period: 224.7 Earth days' },
    { name: 'Mars', gravityRatio: 0.379, gravityMs2: '3.72 m/s²', orbitalYears: 1.8808, note: 'Orbital period: 687 Earth days' },
    { name: 'Jupiter', gravityRatio: 2.528, gravityMs2: '24.79 m/s²', orbitalYears: 11.862, note: 'Orbital period: 11.86 Earth years' },
    { name: 'Saturn', gravityRatio: 1.065, gravityMs2: '10.44 m/s²', orbitalYears: 29.457, note: 'Orbital period: 29.46 Earth years' }
  ];

  /* ------------------------------------------------------------------------
     Helper: Attach Safe SVG Fallback on Image Error
     ------------------------------------------------------------------------ */
  function attachImageFallback(imgEl, fallbackPath) {
    if (!imgEl || !fallbackPath) return;
    imgEl.addEventListener('error', () => {
      if (imgEl.dataset.fallbackApplied === 'true') return;
      imgEl.dataset.fallbackApplied = 'true';
      imgEl.src = fallbackPath;
    });
  }

  // Wire fallbacks for static HTML images that declare data-fallback
  document.querySelectorAll('img[data-fallback]').forEach((img) => {
    attachImageFallback(img, img.dataset.fallback);
  });

  /* ------------------------------------------------------------------------
     Feature 1: Interactive Celestial & Mission Explorer
     ------------------------------------------------------------------------ */
  const explorerGrid = document.getElementById('explorer-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const inspectorImg = document.getElementById('inspector-img');
  const inspectorCatalog = document.getElementById('inspector-catalog');
  const inspectorAgencyLogo = document.getElementById('inspector-agency-logo');
  const inspectorCategory = document.getElementById('inspector-category');
  const inspectorAgency = document.getElementById('inspector-agency');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorSummary = document.getElementById('inspector-summary');
  const inspectorDistance = document.getElementById('inspector-distance');
  const inspectorScale = document.getElementById('inspector-scale');
  const inspectorTemp = document.getElementById('inspector-temp');
  const inspectorFact = document.getElementById('inspector-fact');
  const inspectorLightboxBtn = document.getElementById('inspector-lightbox-btn');

  let activeFilter = 'all';
  let selectedObjectId = EXPLORER_ITEMS[0].id;

  function updateInspector(item) {
    if (!item || !inspectorTitle) return;
    selectedObjectId = item.id;
    inspectorImg.dataset.fallbackApplied = 'false';
    inspectorImg.src = item.image;
    inspectorImg.alt = item.alt;
    attachImageFallback(inspectorImg, item.fallback);

    inspectorCatalog.textContent = item.catalog;
    inspectorAgencyLogo.src = item.agencyLogo;
    inspectorAgencyLogo.alt = `${item.agency} emblem`;
    inspectorCategory.textContent = item.categoryLabel;
    inspectorAgency.textContent = item.agency;
    inspectorTitle.textContent = item.title;
    inspectorSummary.textContent = item.summary;
    inspectorDistance.textContent = item.distance;
    inspectorScale.textContent = item.scale;
    inspectorTemp.textContent = item.temp;
    inspectorFact.textContent = item.fact;

    if (explorerGrid) {
      explorerGrid.querySelectorAll('.explorer-card').forEach((card) => {
        const isCurrent = card.dataset.objectId === item.id;
        card.classList.toggle('is-selected', isCurrent);
        card.setAttribute('aria-pressed', String(isCurrent));
      });
    }
  }

  function renderExplorerCards() {
    if (!explorerGrid) return;
    const filtered =
      activeFilter === 'all'
        ? EXPLORER_ITEMS
        : EXPLORER_ITEMS.filter((item) => item.category === activeFilter);

    explorerGrid.innerHTML = '';

    filtered.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'explorer-card glass-panel';
      card.dataset.objectId = item.id;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-pressed', String(item.id === selectedObjectId));
      if (item.id === selectedObjectId) {
        card.classList.add('is-selected');
      }

      const thumb = document.createElement('div');
      thumb.className = 'explorer-thumb';
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.alt;
      img.loading = 'lazy';
      attachImageFallback(img, item.fallback);
      thumb.appendChild(img);

      const body = document.createElement('div');
      body.className = 'explorer-card-body';

      const meta = document.createElement('div');
      meta.className = 'card-meta';
      const logo = document.createElement('img');
      logo.className = 'mini-agency-logo';
      logo.src = item.agencyLogo;
      logo.alt = '';
      logo.width = 22;
      logo.height = 22;
      const tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = item.categoryLabel;
      meta.append(logo, tag);

      const title = document.createElement('h3');
      title.textContent = item.title;

      const desc = document.createElement('p');
      desc.textContent = item.distance;

      const foot = document.createElement('div');
      foot.className = 'explorer-card-foot';
      const catalogSpan = document.createElement('span');
      catalogSpan.textContent = item.catalog;
      const actionSpan = document.createElement('span');
      actionSpan.textContent = 'Select →';
      foot.append(catalogSpan, actionSpan);

      body.append(meta, title, desc, foot);
      card.append(thumb, body);

      const selectItem = () => updateInspector(item);
      card.addEventListener('click', selectItem);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectItem();
        }
      });

      explorerGrid.appendChild(card);
    });

    // Ensure inspector always reflects a visible filtered object
    if (!filtered.some((i) => i.id === selectedObjectId) && filtered.length > 0) {
      updateInspector(filtered[0]);
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderExplorerCards();
    });
  });

  if (inspectorLightboxBtn) {
    inspectorLightboxBtn.addEventListener('click', () => {
      openLightbox(selectedObjectId, inspectorLightboxBtn);
    });
  }

  renderExplorerCards();
  updateInspector(EXPLORER_ITEMS[0]);

  /* ------------------------------------------------------------------------
     Feature 2: Weight & Age on Other Worlds Calculator
     ------------------------------------------------------------------------ */
  const weightInput = document.getElementById('earth-weight');
  const ageInput = document.getElementById('earth-age');
  const unitButtons = document.querySelectorAll('.unit-btn');
  const presetButtons = document.querySelectorAll('.preset-btn');
  const worldsResults = document.getElementById('worlds-results');

  let currentUnit = 'kg';

  function renderWorldsCalculator() {
    if (!worldsResults || !weightInput || !ageInput) return;

    const rawWeight = parseFloat(weightInput.value);
    const rawAge = parseFloat(ageInput.value);
    const weight = Number.isFinite(rawWeight) && rawWeight > 0 ? Math.min(rawWeight, 2000) : 0;
    const age = Number.isFinite(rawAge) && rawAge > 0 ? Math.min(rawAge, 200) : 0;

    worldsResults.innerHTML = '';

    WORLDS.forEach((world) => {
      const calcWeight = (weight * world.gravityRatio).toFixed(1);
      const calcAge = (age / world.orbitalYears).toFixed(2);
      const barWidth = Math.min(100, Math.round((world.gravityRatio / 2.6) * 100));

      const card = document.createElement('article');
      card.className = 'world-card glass-panel';

      card.innerHTML = `
        <div class="world-head">
          <h3>${world.name}</h3>
          <span class="world-g">${world.gravityRatio} g · ${world.gravityMs2}</span>
        </div>
        <dl class="world-metrics">
          <div>
            <dt>Your Weight</dt>
            <dd>${calcWeight} ${currentUnit}</dd>
          </div>
          <div>
            <dt>${world.name === 'Moon' ? 'Lunar Orbits' : 'Orbital Age'}</dt>
            <dd>${calcAge} ${world.name === 'Moon' ? 'mo' : 'yrs'}</dd>
          </div>
        </dl>
        <div class="gravity-bar-track" aria-hidden="true">
          <div class="gravity-bar-fill" style="width: ${barWidth}%"></div>
        </div>
        <p class="world-orbit-note">${world.note}</p>
      `;

      worldsResults.appendChild(card);
    });
  }

  if (weightInput && ageInput) {
    weightInput.addEventListener('input', renderWorldsCalculator);
    ageInput.addEventListener('input', renderWorldsCalculator);
  }

  unitButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextUnit = btn.dataset.unit;
      if (!nextUnit || nextUnit === currentUnit) return;
      const currentVal = parseFloat(weightInput.value);
      if (Number.isFinite(currentVal) && currentVal > 0) {
        weightInput.value =
          nextUnit === 'lbs'
            ? (currentVal * 2.20462).toFixed(1)
            : (currentVal / 2.20462).toFixed(1);
      }
      currentUnit = nextUnit;
      unitButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderWorldsCalculator();
    });
  });

  presetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const presetWeightKg = parseFloat(btn.dataset.weight || '65');
      const presetAge = parseFloat(btn.dataset.age || '20');
      weightInput.value =
        currentUnit === 'lbs' ? (presetWeightKg * 2.20462).toFixed(1) : String(presetWeightKg);
      ageInput.value = String(presetAge);
      renderWorldsCalculator();
    });
  });

  renderWorldsCalculator();

  /* ------------------------------------------------------------------------
     Feature 3: Lightbox Image Gallery & Mission Brief Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('modal-img');
  const modalAgencyLogo = document.getElementById('modal-agency-logo');
  const modalCatalog = document.getElementById('modal-catalog');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalDistance = document.getElementById('modal-distance');
  const modalScale = document.getElementById('modal-scale');
  const modalTemp = document.getElementById('modal-temp');
  const modalFact = document.getElementById('modal-fact');
  const modalCounter = document.getElementById('modal-counter');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalPrevBtn = document.getElementById('modal-prev-btn');
  const modalNextBtn = document.getElementById('modal-next-btn');

  let modalIndex = 0;
  let lastTriggerEl = null;

  function populateModal(index) {
    const safeIndex = (index + ALL_LIGHTBOX_ITEMS.length) % ALL_LIGHTBOX_ITEMS.length;
    modalIndex = safeIndex;
    const item = ALL_LIGHTBOX_ITEMS[safeIndex];

    modalImg.dataset.fallbackApplied = 'false';
    modalImg.src = item.image;
    modalImg.alt = item.alt;
    attachImageFallback(modalImg, item.fallback);

    modalAgencyLogo.src = item.agencyLogo;
    modalAgencyLogo.alt = `${item.agency} emblem`;
    modalCatalog.textContent = item.catalog;
    modalTitle.textContent = item.title;
    modalSummary.textContent = item.summary;
    modalDistance.textContent = item.distance;
    modalScale.textContent = item.scale;
    modalTemp.textContent = item.temp;
    modalFact.textContent = item.fact;
    modalCounter.textContent = `${safeIndex + 1} / ${ALL_LIGHTBOX_ITEMS.length}`;
  }

  function openLightbox(itemId, triggerEl) {
    if (!modal) return;
    const idx = ALL_LIGHTBOX_ITEMS.findIndex((item) => item.id === itemId);
    lastTriggerEl = triggerEl || document.activeElement;
    populateModal(idx >= 0 ? idx : 0);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeLightbox() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll('[data-lightbox-id]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openLightbox(trigger.dataset.lightboxId, trigger);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeLightbox);
  if (modalPrevBtn) modalPrevBtn.addEventListener('click', () => populateModal(modalIndex - 1));
  if (modalNextBtn) modalNextBtn.addEventListener('click', () => populateModal(modalIndex + 1));

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target && e.target.dataset.closeModal === 'true') {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') populateModal(modalIndex - 1);
    if (e.key === 'ArrowRight') populateModal(modalIndex + 1);
  });

  /* ------------------------------------------------------------------------
     Feature 4: Starfield Canvas, Nebula/Telemetry Toggle & Click Star-Pulse
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('starfield-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const modeToggleBtn = document.getElementById('mode-toggle');
  const modeToggleLabel = document.getElementById('mode-toggle-label');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let isTelemetryMode = false;
  try {
    isTelemetryMode = localStorage.getItem('skyward-mode') === 'telemetry';
  } catch (_) {
    isTelemetryMode = false;
  }

  function applyThemeMode(telemetry) {
    isTelemetryMode = telemetry;
    document.body.classList.toggle('telemetry-mode', telemetry);
    document.body.classList.toggle('nebula-mode', !telemetry);
    if (modeToggleBtn) modeToggleBtn.setAttribute('aria-pressed', String(telemetry));
    if (modeToggleLabel) {
      modeToggleLabel.textContent = telemetry ? 'Telemetry Mode' : 'Nebula Mode';
    }
    try {
      localStorage.setItem('skyward-mode', telemetry ? 'telemetry' : 'nebula');
    } catch (_) {
      // Ignore storage failures in restricted browsing modes
    }
  }

  applyThemeMode(isTelemetryMode);

  if (modeToggleBtn) {
    modeToggleBtn.addEventListener('click', () => {
      applyThemeMode(!isTelemetryMode);
    });
  }

  // Interactive starfield + faint constellation links near pointer
  let stars = [];
  const pointer = { x: -999, y: -999 };

  function resizeStarfield() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(130, Math.max(55, Math.floor((canvas.width * canvas.height) / 14500)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.45 + 0.4,
      alpha: Math.random() * 0.55 + 0.25,
      twinkle: Math.random() * 0.018 + 0.005,
      phase: Math.random() * Math.PI * 2,
      driftY: (Math.random() * 0.08 + 0.02)
    }));
  }

  function renderStarfield() {
    if (!ctx || !canvas) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!isTelemetryMode) {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.phase += s.twinkle;
          s.y -= s.driftY;
          if (s.y < -4) {
            s.y = canvas.height + 4;
            s.x = Math.random() * canvas.width;
          }
        }
        const a = s.alpha + Math.sin(s.phase) * 0.18;
        ctx.fillStyle = `rgba(224, 236, 250, ${Math.max(0.12, Math.min(0.9, a))})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        // Subtle constellation line near pointer
        const dx = pointer.x - s.x;
        const dy = pointer.y - s.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.strokeStyle = `rgba(122, 166, 214, ${(1 - dist / 130) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }
    }

    if (!prefersReducedMotion) {
      window.requestAnimationFrame(renderStarfield);
    }
  }

  if (canvas && ctx) {
    resizeStarfield();
    window.addEventListener('resize', resizeStarfield);
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    });
    renderStarfield();
  }

  // Click star-pulse visual feedback in Nebula Mode
  document.addEventListener('click', (e) => {
    if (isTelemetryMode || prefersReducedMotion) return;
    if (e.clientX === 0 && e.clientY === 0) return; // Ignore keyboard-triggered clicks
    const pulse = document.createElement('span');
    pulse.className = 'star-pulse';
    pulse.style.left = `${e.clientX}px`;
    pulse.style.top = `${e.clientY}px`;
    document.body.appendChild(pulse);
    pulse.addEventListener('animationend', () => pulse.remove(), { once: true });
    setTimeout(() => {
      if (pulse.parentNode) pulse.remove();
    }, 750);
  });

  /* ------------------------------------------------------------------------
     Feature 5: Astronomy Fact Ticker
     ------------------------------------------------------------------------ */
  const factCategoryEl = document.getElementById('fact-category');
  const factIndexEl = document.getElementById('fact-index');
  const factTextEl = document.getElementById('fact-text');
  const nextFactBtn = document.getElementById('next-fact-btn');

  let currentFactIndex = 0;

  function showFact(index) {
    if (!factTextEl || !factCategoryEl || !factIndexEl) return;
    const fact = COSMIC_FACTS[index % COSMIC_FACTS.length];
    factTextEl.classList.add('is-fading');
    setTimeout(() => {
      factCategoryEl.textContent = fact.category;
      factIndexEl.textContent = `FACT ${String((index % COSMIC_FACTS.length) + 1).padStart(2, '0')} / ${String(COSMIC_FACTS.length).padStart(2, '0')}`;
      factTextEl.textContent = fact.text;
      factTextEl.classList.remove('is-fading');
    }, 160);
  }

  if (nextFactBtn) {
    nextFactBtn.addEventListener('click', () => {
      currentFactIndex = (currentFactIndex + 1) % COSMIC_FACTS.length;
      showFact(currentFactIndex);
    });
  }
})();
