/* APHELION — Curated Space Encyclopedia Dataset
   6 groups, 49 deeply written factual entries, 6 exploded-view bodies,
   4 blueprint schematic plates, and 7 true-scale black hole comparisons. */

window.APHELION_DATA = {
  groups: [
    {
      id: 'all',
      label: 'All chapters',
      shape: 'blackhole',
      summary: 'Every entry across the Solar System, planetary interiors, constellations, ultramassive black holes, white holes, cosmic structure, and deep time.',
      metricLabel: 'Archive entries',
      metricValue: '82 dossiers'
    },
    {
      id: 'constellations',
      label: 'Constellations',
      shape: 'dipper',
      summary: 'The Big Dipper, Polaris, Orion, and how stars that look painted flat beside each other actually span thousands of light-years.',
      metricLabel: 'Patterns mapped',
      metricValue: '8 star charts'
    },
    {
      id: 'solar',
      label: 'Solar system',
      shape: 'solar',
      summary: 'Eight planets, dwarf worlds, subsurface oceans, and the outer comets locked inside our Sun’s gravitational neighborhood.',
      metricLabel: 'Span',
      metricValue: '~100,000 AU (Oort Cloud)'
    },
    {
      id: 'interiors',
      label: 'Planet makeup',
      shape: 'solar',
      summary: 'What lies beneath cloud decks and crusts: metallic hydrogen seas, drifting iron cores, diamond precipitation, and lava super-Earths.',
      metricLabel: 'Bodies mapped',
      metricValue: '6 cross-sections'
    },
    {
      id: 'blackholes',
      label: 'Black holes',
      shape: 'blackhole',
      summary: 'From stellar remnants heavier than several Suns to ultramassive giants whose event horizons dwarf our entire Solar System.',
      metricLabel: 'Largest candidate',
      metricValue: 'Phoenix A (~100B M☉)'
    },
    {
      id: 'whiteholes',
      label: 'White holes',
      shape: 'whitehole',
      summary: 'Exact mathematical opposites of black holes in general relativity, theoretical wormhole throats, and quantum bounce proposals.',
      metricLabel: 'Status',
      metricValue: 'Theoretical solutions'
    },
    {
      id: 'universe',
      label: 'Whole universe',
      shape: 'galaxy',
      summary: 'The large-scale web of galaxies, dark matter scaffolding, accelerating expansion, colossal voids, and relics of the infant cosmos.',
      metricLabel: 'Observable width',
      metricValue: '93 billion light-years'
    },
    {
      id: 'extremes',
      label: 'Stars & time',
      shape: 'pulsar',
      summary: 'City-sized neutron stars, hyper-magnetized magnetars, colliding kilonovae, and the trillion-year fate of starlight.',
      metricLabel: 'Age of universe',
      metricValue: '13.78 billion years'
    }
  ],

  facts: [
    // ===================== CONSTELLATIONS (6) =====================
    {
      id: 'big-dipper-illusion',
      group: 'constellations',
      title: 'The Big Dipper is a 3D illusion stretching over 40 light-years deep',
      excerpt: 'Dubhe and Alkaid drift opposite the five central stars — reshaping the famous ladle into a completely different pattern over 100,000 years.',
      stat: '79–123 ly · ±100k yr drift',
      lead: 'From Earth, the seven bright stars of the Big Dipper look neatly stitched onto the same dark wall. In three-dimensional space, they belong to totally different eras and journeys.',
      specs: [
        { k: 'Nearest star (Merak)', v: '79.7 light-years' },
        { k: 'Farthest (Dubhe)', v: '123 light-years' },
        { k: 'Moving group', v: '5 core stars travel together' },
        { k: 'Rebels', v: 'Dubhe & Alkaid drift opposite' }
      ],
      body: [
        'Five of the Dipper’s stars — Merak, Megrez, Phecda, Alioth, and Mizar — share a common birth cloud called the <strong>Ursa Major Moving Group</strong>, sailing side-by-side through the Milky Way.',
        'Dubhe and Alkaid are unrelated passersby traveling in the opposite direction. Try the <strong>±100k yrs</strong> time-lapse below: 50,000 years ago the Big Dipper looked stretched like a crooked kite, and in 50,000 years its handle and bowl will bend backward into a long skewed arrow.'
      ]
    },
    {
      id: 'polaris-pointer',
      group: 'constellations',
      title: 'Polaris wasn’t always our North Star — and won’t stay one forever',
      excerpt: 'Earth wobbles like a spinning top once every 25,770 years, gradually handing the crown of North Star from Thuban to Polaris and eventually Vega.',
      stat: '25,770 yr axial precession',
      lead: 'Today the two edge stars of the Big Dipper bowl (Merak and Dubhe) point almost directly to Polaris. Five thousand years ago, Egyptians pointed pyramids toward a totally different star.',
      specs: [
        { k: 'Current distance to pole', v: '0.7 degrees' },
        { k: 'Peak alignment year', v: '2100 CE' },
        { k: 'Ancient North Star', v: 'Thuban (~2800 BCE)' },
        { k: 'Future North Star', v: 'Vega (~13,727 CE)' }
      ],
      body: [
        'Gravity from the Sun and Moon tugs gently on Earth’s slightly bulging equator, causing our planet’s rotation axis to trace a slow circle across the heavens every 25,770 years.',
        'Around 13,727 CE, blazing sapphire-white <strong>Vega</strong> in Lyra — one of the brightest stars in the night sky — will sit near the North Celestial Pole, giving future navigators an unmistakable beacon far brighter than Polaris.'
      ]
    },
    {
      id: 'mizar-alcor-sextuple',
      group: 'constellations',
      title: 'One star in the Big Dipper’s handle is actually six stars locked together',
      excerpt: 'What looks like a single dot to bare eyes splits into Mizar and Alcor — which telescopes reveal are really a complex sextuple dance of stars.',
      stat: '6 stars in one bend',
      lead: 'For centuries, spotting faint Alcor beside bright Mizar served as an ancient eyesight test. Modern spectrographs revealed an entire miniature star cluster hiding there.',
      specs: [
        { k: 'Mizar system', v: 'Quadruple (2 pairs of binaries)' },
        { k: 'Alcor system', v: 'Binary pair (discovered 2009)' },
        { k: 'Combined distance', v: '~82–83 light-years' },
        { k: 'First binary imaged', v: '1617 (Benedetto Castelli)' }
      ],
      body: [
        'Mizar was the very first double star ever glimpsed through a telescope in history. Later astronomers discovered each of those two points is <em>itself</em> a tight binary pair spinning every few days.',
        'Even Alcor turned out to harbor a dim red-dwarf companion — making the middle bend of the Big Dipper’s handle a gravitationally bound <strong>six-star ballet</strong>.'
      ]
    },
    {
      id: 'orion-depth',
      group: 'constellations',
      title: 'Orion’s Belt looks flat — yet its middle star sits over 700 light-years behind its twins',
      excerpt: 'Alnilam shines so furiously bright across 2,000 light-years that it fools human depth perception into lining it straight beside Alnitak and Mintaka.',
      stat: 'Alnilam: ~2,000 ly · 537,000 L☉',
      lead: 'Next time you glance at the three crisp dots of Orion’s Belt, remember you are peering down a colossal corridor of space more than a thousand light-years deep.',
      specs: [
        { k: 'Alnitak (left)', v: '~1,260 light-years' },
        { k: 'Alnilam (center)', v: '~2,000 light-years' },
        { k: 'Mintaka (right)', v: '~1,200 light-years' },
        { k: 'Betelgeuse (shoulder)', v: '~548 light-years' }
      ],
      body: [
        'Because Alnilam outputs over half a million times the light of our Sun, it shines just as brightly in our winter sky as its far closer neighbors — flattening three wildly different distances into one iconic line.',
        'Swing Orion into <strong>3D depth view</strong> below to watch the belt stretch out dramatically toward the distant cosmic background.'
      ]
    },
    {
      id: 'betelgeuse-dimming',
      group: 'constellations',
      title: 'Betelgeuse is wide enough to swallow Mars — and nearing supernova',
      excerpt: 'When Orion’s ember shoulder abruptly dimmed in 2019–2020, astronomers watched a colossal sneeze of superheated dust cloud a dying red supergiant.',
      stat: '~760× Sun diameter · 548 ly',
      lead: 'Swap Betelgeuse into the center of our Solar System and Mercury, Venus, Earth, and Mars would all orbit completely buried inside its churning red plasma.',
      specs: [
        { k: 'Estimated radius', v: '~764 solar radii' },
        { k: 'Surface temp', v: '~3,600 K (cool ember red)' },
        { k: 'Supernova window', v: 'Within ~100,000 years' },
        { k: 'Safe distance?', v: 'Yes — safely outside kill zone' }
      ],
      body: [
        'If Betelgeuse exploded tonight, the light wouldn’t reach Earth for roughly 550 years — though once it arrived, it would blaze as bright as a <strong>half-moon</strong> in the daytime sky for months before slowly fading.',
        'Because it sits over 500 light-years away and its rotational pole doesn’t point straight at Earth, the explosion would offer humanity’s greatest sky show with zero danger to our atmosphere.'
      ]
    },
    {
      id: 'southern-cross-compass',
      group: 'constellations',
      title: 'The smallest constellation in the sky guided centuries of ocean voyaging',
      excerpt: 'Crux spans barely 68 square degrees — yet its long axis points cleanly toward the South Celestial Pole where no bright pole star exists.',
      stat: 'Crux · 68 sq deg',
      lead: 'Unlike northern sailors who rely on Polaris sitting calmly above true north, southern navigators had no bright pole star to follow — turning the compact Southern Cross into their compass.',
      specs: [
        { k: 'Official rank', v: '#88 (smallest of 88)' },
        { k: 'Brightest star', v: 'Acrux (0.76 mag)' },
        { k: 'Nearest red giant', v: 'Gacrux (88.6 ly)' },
        { k: 'Neighbor highlight', v: 'Jewel Box cluster & Coalsack' }
      ],
      body: [
        'Draw a straight imaginary line down the long stem of Crux (from Gacrux through Acrux) and extend it roughly 4.5 times its length to pinpoint true celestial south.',
        'Its backdrop cuts directly across one of the richest lanes of the southern Milky Way — right beside the dark silhouette of the dusty Coalsack Nebula.'
      ]
    },

    // ===================== SOLAR SYSTEM (9) =====================
    {
      id: 'venus-backward',
      group: 'solar',
      title: 'A day on Venus lasts longer than its entire year',
      excerpt: 'Venus spins backward so slowly that the Sun rises in the west and takes 243 Earth days to turn once on its axis.',
      stat: '243 d spin · 225 d orbit',
      lead: 'While Earth sweeps eastward every 24 hours, Venus creeps in the opposite direction — taking longer to complete a single rotation than to travel all the way around the Sun.',
      specs: [
        { k: 'Sidereal day', v: '243.025 Earth days' },
        { k: 'Orbital period', v: '224.7 Earth days' },
        { k: 'Axial tilt', v: '177.4 degrees' },
        { k: 'Surface temp', v: '464 °C (867 °F)' }
      ],
      body: [
        'Astronomers think a cataclysmic impact early in the Solar System’s history flipped Venus nearly upside down. Paired with the grinding atmospheric tides of its thick carbon dioxide envelope, its spin slowed to a crawl and reversed direction.',
        'Because Venus orbits the Sun while turning backward, the gap between two consecutive sunrises — a solar day — actually lasts <strong>117 Earth days</strong>. If you could survive the crushing 92-bar pressure and sulfuric acid clouds, you would watch the Sun drift westward once every four months.',
        'Even at night, the surface glows faintly dull red in near-infrared light from trapped greenhouse heat hot enough to melt lead and zinc.'
      ],
      callout: 'On Venus, the surface pressure equals standing 900 meters beneath Earth’s ocean — without a single drop of liquid water.'
    },
    {
      id: 'mars-canyon',
      group: 'solar',
      title: 'Olympus Mons towers nearly three times taller than Everest',
      excerpt: 'Mars hosts both the tallest volcano and a rift canyon system wide enough to stretch from New York to Los Angeles.',
      stat: '21.9 km tall · 4,000 km canyon',
      lead: 'Without moving tectonic plates to drag crust away from hot magma plumes, volcanic mountains on Mars simply kept piling upward for hundreds of millions of years.',
      specs: [
        { k: 'Olympus Mons height', v: '21.9 km (72,000 ft)' },
        { k: 'Base diameter', v: '624 km (~France)' },
        { k: 'Valles Marineris', v: '4,000 km long' },
        { k: 'Max canyon depth', v: '7 km' }
      ],
      body: [
        'Because Mars has only 38% of Earth’s surface gravity, rock can support vastly taller structures before buckling under its own weight. Its shield volcano Olympus Mons rises gradually at a gentle 5-degree slope — standing on its rim, the curve of the planet hides its base.',
        'A few thousand kilometers east sits <strong>Valles Marineris</strong>, a giant tectonic scar over four times deeper than the Grand Canyon and long enough to span the continental United States. Scientists believe swelling magma beneath the Tharsis bulge split the Martian crust open billions of years ago.'
      ],
      callout: 'If you stood inside Valles Marineris, the opposite canyon wall would be over 200 kilometers away — completely hidden below the horizon.'
    },
    {
      id: 'jupiter-red-spot',
      group: 'solar',
      title: 'Jupiter’s Great Red Spot is an anticyclone shrinking in real time',
      excerpt: 'Observed for over 350 years, the storm still swallows more than one Earth, yet measurements show it steadily tightening.',
      stat: '16,350 km wide · 430 km/h winds',
      lead: 'No solid ground exists beneath Jupiter’s crimson vortex to rob it of friction — so this single storm has outlived entire human civilizations.',
      specs: [
        { k: 'Width (modern)', v: '~16,350 km (1.3 Earths)' },
        { k: 'Storm depth', v: '~500 km deep' },
        { k: 'Peak rim winds', v: '430–680 km/h' },
        { k: 'Color source', v: 'Irradiated ammonia + sulfur' }
      ],
      body: [
        'In the late 1800s, the Great Red Spot stretched roughly 40,000 kilometers across — wide enough for three Earths side by side. Today NASA’s Juno spacecraft tracks it as a tighter, taller oval spinning counterclockwise once every six Earth days.',
        'Juno’s gravity measurements revealed the storm plunges about <strong>500 kilometers down</strong> into Jupiter’s atmosphere, far below the sunlit cloud tops where rain falls and lightning crackles across continent-sized cells.'
      ]
    },
    {
      id: 'saturn-hexagon',
      group: 'solar',
      title: 'Saturn’s rings are thinner than a single city block',
      excerpt: 'Spanning 282,000 kilometers wide, the main ice rings average just 10 meters thick — while a permanent six-sided jet stream crowns its north pole.',
      stat: '282,000 km wide · ~10 m thick',
      lead: 'If you shrunk Saturn’s magnificent ring plane down to the size of a sheet of paper, it would be roughly 10,000 times thinner than the paper itself.',
      specs: [
        { k: 'Main ring span', v: '282,000 km' },
        { k: 'Average thickness', v: '10–30 meters' },
        { k: 'Composition', v: '99.9% water ice' },
        { k: 'North polar hexagon', v: '29,000 km wide' }
      ],
      body: [
        'Billions of tumbling ice boulders — from microscopic frost dust to house-sized blocks — orbit Saturn in razor-flat lanes sculpted by tiny shepherd moons. Recent Cassini data suggests the rings are surprisingly young, likely formed 100 to 200 million years ago when an icy moon shredded past the Roche limit.',
        'At the north pole sits a geometric oddity: a <strong>standing six-sided jet stream</strong> wide enough to fit two Earths inside. Fluid-dynamics experiments show rotating winds naturally lock into crisp polygons when flanked by weaker currents.'
      ]
    },
    {
      id: 'uranus-sideways',
      group: 'solar',
      title: 'Uranus rolls around the Sun lying nearly flat on its side',
      excerpt: 'Its 97.8-degree axial tilt plunges each pole into 42 continuous years of harsh sunlight followed by 42 years of darkness.',
      stat: '97.8° tilt · 42 yr seasons',
      lead: 'While every other planet spins roughly upright like a top, Uranus barrels through its 84-year orbit like a bowling ball rolling sideways.',
      specs: [
        { k: 'Axial tilt', v: '97.77 degrees' },
        { k: 'Orbital period', v: '84 Earth years' },
        { k: 'Lowest recorded temp', v: '−224 °C (49 K)' },
        { k: 'Known rings', v: '13 narrow dark rings' }
      ],
      body: [
        'A collision with an Earth-sized protoplanet early in our Solar System likely knocked Uranus over. Its moons and delicate rings tilted right along with it, tracing a vertical bullseye across the dark sky.',
        'Stranger still, Uranus’s magnetic field is offset by a third of the planet’s radius and tilted 59 degrees off its spin axis — tumbling chaotically as the ice giant turns.'
      ]
    },
    {
      id: 'neptune-winds',
      group: 'solar',
      title: 'Supersonic winds whip across Neptune at 2,100 km/h',
      excerpt: 'Despite receiving 900 times less sunlight than Earth, the farthest planet drives the fastest sustained winds in the Solar System.',
      stat: '2,100 km/h · Mach 1.7',
      lead: 'On Earth, wind runs on solar warmth. Out at Neptune, 30 times farther from the Sun, icy methane clouds scream around the equator faster than the speed of sound.',
      specs: [
        { k: 'Peak wind speed', v: '~2,100 km/h (1,300 mph)' },
        { k: 'Distance from Sun', v: '4.5 billion km (30 AU)' },
        { k: 'Internal heat ratio', v: '2.6× energy absorbed' },
        { k: 'Orbital year', v: '164.8 Earth years' }
      ],
      body: [
        'Neptune radiates over two-and-a-half times more thermal energy than it absorbs from sunlight. That deep internal heat, combined with ultra-low atmospheric friction over smooth cold cloud layers, accelerates narrow jet streams to ferocious speeds.',
        'Neptune completed its very first full orbit since its 1846 discovery only in July 2011 — meaning it was mathematically predicted using gravity before anyone saw it through a telescope.'
      ]
    },
    {
      id: 'oort-cloud',
      group: 'solar',
      title: 'The Oort Cloud wraps our Sun halfway to the next star',
      excerpt: 'Trillions of frozen comets form a vast hollow sphere extending nearly 100,000 times farther from the Sun than Earth.',
      stat: '2,000–100,000 AU radius',
      lead: 'When you imagine the edge of the Solar System, Neptune is only the very beginning. Our Sun’s true gravitational reach stretches over a light-year into deep space.',
      specs: [
        { k: 'Inner edge', v: '~2,000 AU' },
        { k: 'Outer edge', v: '~100,000 AU (1.6 ly)' },
        { k: 'Voyager 1 travel', v: '~300 yrs to enter' },
        { k: 'Time to exit', v: '~30,000 years' }
      ],
      body: [
        'Voyager 1 has raced outward since 1977 and has crossed the heliopause — yet it still hasn’t reached the inner boundary of the Oort Cloud. At its current pace of 17 kilometers per second, it won’t begin passing through those icy remnants for another three centuries.',
        'Occasionally a passing star or galactic tide nudges one of those dormant icebergs inward, igniting a dazzling long-period comet that swings past Earth once every few thousand years.'
      ]
    },
    {
      id: 'mercury-shrinking',
      group: 'solar',
      title: 'Mercury is literally shrinking as its iron core cools',
      excerpt: 'Its oversized metallic core fills 85% of the planet’s radius, wrinkling the crust into cliff-like scarps up to 3 kilometers tall.',
      stat: '−7 km radius lost · 85% core',
      lead: 'Like a drying grape wrinkling its skin, Mercury’s entire surface is cracking and contracting around a cooling iron heart.',
      specs: [
        { k: 'Core radius fraction', v: '~85% of planet' },
        { k: 'Total contraction', v: '~7 km in radius' },
        { k: 'Daytime peak temp', v: '430 °C' },
        { k: 'Polar shadow craters', v: '−180 °C (with ice)' }
      ],
      body: [
        'Mercury has an abnormally massive iron-nickel core compared to Earth, Mars, or Venus. As that core slowly solidifies and shrinks inward, the rigid silicate crust above must crumple, thrusting jagged cliffs hundreds of kilometers long straight across ancient impact craters.',
        'Paradoxically, permanently shadowed craters near its poles stay colder than liquid nitrogen — cradling bright patches of ancient water ice right beside blazing equatorial rock.'
      ]
    },
    {
      id: 'europa-enceladus',
      group: 'solar',
      title: 'Tiny icy moons hide more liquid water than all of Earth’s oceans',
      excerpt: 'Europa and Enceladus flex under giant-planet gravity, heating hidden saltwater seas beneath kilometer-thick shells of frozen ice.',
      stat: '2× Earth’s ocean volume',
      lead: 'The Solar System’s largest oceans are not on Earth. They sit sealed beneath the cracked white shells of moons orbiting Jupiter and Saturn.',
      specs: [
        { k: 'Europa ocean depth', v: '60–150 km' },
        { k: 'Ice shell thickness', v: '15–25 km' },
        { k: 'Enceladus plumes', v: 'Water + organic molecules' },
        { k: 'Heat engine', v: 'Tidal flexing' }
      ],
      body: [
        'Europa is slightly smaller than our Moon, yet planetary scientists estimate its global subsurface ocean holds roughly <strong>twice the volume of all Earth’s oceans combined</strong>. Gravitational tugging from Jupiter stretches its core continuously, keeping the dark water warm.',
        'At Saturn’s tiny moon Enceladus, geysers blast frozen sea spray straight into space — allowing NASA’s Cassini probe to fly through the plume and detect hydrogen gas, salts, phosphorus, and carbon compounds essential for life.'
      ]
    },

    // ===================== PLANET MAKEUP (6) =====================
    {
      id: 'earth-inner-core',
      group: 'interiors',
      title: 'Earth’s solid iron inner core oscillates independently',
      excerpt: 'A sphere nearly as hot as the surface of the Sun floats suspended inside liquid iron 5,150 kilometers beneath your feet.',
      stat: '5,400 °C · 3.6M atm',
      lead: 'Seismic waves from earthquakes show our planet’s heart is a crystalline nickel-iron sphere kept solid solely by crushing planetary pressure.',
      specs: [
        { k: 'Inner core radius', v: '1,220 km (~70% Moon)' },
        { k: 'Center pressure', v: '3.6 million atmospheres' },
        { k: 'Temperature', v: '~5,400 °C' },
        { k: 'Outer core depth', v: '2,890–5,150 km' }
      ],
      body: [
        'Suspended inside a churning ocean of molten iron, Earth’s solid inner core isn’t bolted to the rest of the planet. Recent seismic studies suggest its rotation rate subtly speeds up and slows down on a roughly 70-year cycle relative to the crust above.',
        'That swirling liquid outer core powers Earth’s <strong>geodynamo magnetic shield</strong> — deflecting solar radiation that would otherwise strip away our atmosphere over geological time.'
      ]
    },
    {
      id: 'metallic-hydrogen',
      group: 'interiors',
      title: 'Jupiter and Saturn contain oceans of liquid metal hydrogen',
      excerpt: 'At millions of atmospheres of pressure, hydrogen gas squeezes so tightly its electrons roam free — turning gas into a shimmering conductor.',
      stat: '~80% of Jupiter’s radius',
      lead: 'Down inside the gas giants, there is no sharp shoreline separating sky from ocean. Atmosphere thickens seamlessly into supercritical fluid, then crushes into liquid metal.',
      specs: [
        { k: 'Transition pressure', v: '~2 million bars' },
        { k: 'Interior temp', v: '10,000–20,000 °C' },
        { k: 'Magnetic strength', v: '14× Earth (at cloud tops)' },
        { k: 'Core state', v: 'Dilute fuzzy rock + ice' }
      ],
      body: [
        'On Earth, hydrogen is the lightest invisible gas. Under the crushing weight of Jupiter’s outer layers, hydrogen molecules break apart and pack so tightly that electrons flow freely just like inside solid copper or liquid mercury.',
        'Sloshing currents of this colossal metallic ocean generate the Solar System’s most violent planetary magnetic field — trapping radiation belts strong enough to fry spacecraft electronics in hours.'
      ]
    },
    {
      id: 'diamond-rain',
      group: 'interiors',
      title: 'It literally rains diamonds inside Uranus and Neptune',
      excerpt: 'Extreme heat and pressure split methane molecules into carbon chains that crystallize into sinking hailstones of solid diamond.',
      stat: '~100–600 GPa · 5,000 K',
      lead: 'Beneath the serene blue haze of the ice giants lies a dense, electrically conductive mantle of hot “superionic” water, ammonia, and methane.',
      specs: [
        { k: 'Diamond zone depth', v: '~7,000–10,000 km' },
        { k: 'Mantle material', v: 'Hot water, ammonia, methane' },
        { k: 'Carbon phase', v: 'Nanodiamond crystals' },
        { k: 'Lab verification', v: 'SLAC X-ray laser tests' }
      ],
      body: [
        'In 2017 and again in later laser-shock experiments, physicists fired high-powered pulses through hydrocarbon plastics replicating Neptune’s deep pressure. Before their instruments’ eyes, carbon atoms snapped into real nanodiamonds in less than a billionth of a second.',
        'Scaled up over millions of years inside Uranus and Neptune, astronomers suspect carat-sized diamonds continuously hail downward toward the silicate core — releasing friction heat that helps warm both distant worlds.'
      ]
    },
    {
      id: 'frost-line',
      group: 'interiors',
      title: 'Why rocky planets stay small and close while giants roam far',
      excerpt: 'An invisible boundary called the frost line dictated which young worlds stayed iron-and-rock and which gorged on trillions of tons of ice.',
      stat: '~2.7–3 AU in early disk',
      lead: 'Planets are born sorted by temperature. Close to a newborn star, only metals and silicates can condense without vaporizing.',
      specs: [
        { k: 'Inner zone', v: 'Iron, nickel, silicates' },
        { k: 'Frost line zone', v: 'Present-day asteroid belt' },
        { k: 'Outer zone', v: 'Water, ammonia, methane ice' },
        { k: 'Growth speed', v: 'Ice cores grew 10× faster' }
      ],
      body: [
        'Inside the early Solar System’s frost line, temperatures exceeded the freezing point of water in vacuum. So Mercury, Venus, Earth, and Mars assembled strictly from scarce rocky dust and metals.',
        'Just past the asteroid belt, water froze solid — instantly multiplying the raw building material. Embryonic cores swelled quickly past ten Earth masses and triggered a runaway avalanche of hydrogen and helium gas, sculpting Jupiter and Saturn.'
      ]
    },
    {
      id: 'rogue-planets',
      group: 'interiors',
      title: 'Billions of rogue planets wander between stars with no sun',
      excerpt: 'Ejected during chaotic planetary formation, these orphan worlds drift through permanent midnight — yet thick hydrogen blankets could keep some warm.',
      stat: 'Trillions in Milky Way',
      lead: 'Not every planet orbits a star. Gravitational slingshots in crowded young nurseries toss entire worlds permanently out into interstellar darkness.',
      specs: [
        { k: 'Estimated count', v: 'Comparable to stars (or higher)' },
        { k: 'Detection method', v: 'Gravitational microlensing' },
        { k: 'Heat source', v: 'Radioactive core decay' },
        { k: 'Subsurface possibility', v: 'Liquid oceans under ice' }
      ],
      body: [
        'Without a host star, a rogue world sees only a vault of pinprick stars overhead. Yet scientists calculate that a thick, insulating atmosphere of hydrogen trapped under high gravity could trap internal geothermal warmth for billions of years.',
        'Even an Earth-sized rogue world wearing a thick icy shell could theoretically shelter dark liquid water heated purely by the radioactive decay of uranium and thorium deep inside its mantle.'
      ]
    },
    {
      id: 'lava-worlds',
      group: 'interiors',
      title: 'Carbon-rich exoplanets may conceal crusts of graphite and diamond',
      excerpt: 'Worlds orbiting so close to their stars that stone evaporates reveal interiors wildly stranger than anything around our Sun.',
      stat: '55 Cancri e · 2,400 °C',
      lead: 'With over 5,600 confirmed exoplanets, astronomers now catalog globes of magma oceans, glass rain, and iron vapor clouds.',
      specs: [
        { k: '55 Cancri e year', v: '17.7 hours' },
        { k: 'Day-side temp', v: '~2,400 °C (4,350 °F)' },
        { k: 'Mass', v: '8.6 Earth masses' },
        { k: 'WASP-76b rain', v: 'Vaporized molten iron' }
      ],
      body: [
        'Super-Earth <strong>55 Cancri e</strong> skims so close to its star that its entire day side glows as a churning ocean of liquid silicate lava beneath a sky thick with vaporized rock.',
        'On the ultra-hot gas giant <strong>WASP-76b</strong>, daytime temperatures exceed 2,400 °C — vaporizing solid iron metal into gas, which winds sweep across to the cooler night side where it condenses and falls straight down as droplets of liquid iron rain.'
      ]
    },

    // ===================== BLACK HOLES (9) =====================
    {
      id: 'phoenix-a',
      group: 'blackholes',
      title: 'Phoenix A may outweigh 100 billion Suns inside a single horizon',
      excerpt: 'Sitting at the center of a blazing galaxy cluster 5.8 billion light-years away, this ultramassive candidate dwarfs every known black hole.',
      stat: '~100 billion M☉ (est.)',
      lead: 'If Phoenix A replaced our Sun, its pitch-black event horizon would swallow the entire Solar System dozens of times over — stretching roughly 590 billion kilometers across.',
      specs: [
        { k: 'Estimated mass', v: '~100 billion solar masses' },
        { k: 'Horizon diameter', v: '~590 billion km (~3,900 AU)' },
        { k: 'Distance', v: '5.8 billion light-years' },
        { k: 'Light travel across', v: '~22.7 days' }
      ],
      body: [
        'Unlike ordinary supermassive black holes weighing millions of Suns, Phoenix A belongs to a terrifyingly rare class called <strong>ultramassive black holes</strong>. It likely grew through billions of years of colliding galaxy mergers and ferocious cooling-flow gas streams.',
        'To put its scale in perspective: light travels from the Sun to Pluto in 5.5 hours. Crossing Phoenix A’s event horizon from one edge to the other takes light nearly <strong>three full weeks</strong>.'
      ],
      callout: 'Phoenix A holds more mass in one silent shadow than the entire Milky Way’s 100+ billion stars combined might seem to suggest.'
    },
    {
      id: 'ton-618',
      group: 'blackholes',
      title: 'TON 618 shines brighter than 140 trillion Suns',
      excerpt: 'One of the most luminous quasars ever measured, its churning accretion disk feeds a 40-to-66-billion-solar-mass giant.',
      stat: '40–66 billion M☉ · 10.4B ly',
      lead: 'A black hole itself emits no light — yet the superheated whirlpool of gas grinding into TON 618 blinds entire galaxies across the observable cosmos.',
      specs: [
        { k: 'Estimated mass', v: '40–66 billion M☉' },
        { k: 'Quasar luminosity', v: '1.4 × 10¹⁴ Suns' },
        { k: 'Horizon diameter', v: '~240–390 billion km' },
        { k: 'Light lookback', v: '10.4 billion years' }
      ],
      body: [
        'Astronomers measure TON 618 using the Doppler broadening of glowing gas whipsawing around its gravity well at over 7,000 kilometers per second. That furious speed tells us its central mass rivals an entire small galaxy packed inside a fraction of a light-year.',
        'Wait for scale: Neptune orbits 4.5 billion km from our Sun. TON 618’s event horizon is roughly <strong>40 times wider than Neptune’s orbit</strong> — swallowing eleven complete Solar Systems laid edge to edge.'
      ]
    },
    {
      id: 'm87-sgr-a',
      group: 'blackholes',
      title: 'How we photographed two shadows 55 million light-years apart',
      excerpt: 'Linking radio dishes across Earth into a planet-sized mirror revealed the fiery golden rings framing M87* and our own Sagittarius A*.',
      stat: '6.5B M☉ (M87*) · 4.3M M☉ (Sgr A*)',
      lead: 'Seeing a black hole requires resolving detail roughly equivalent to reading a coin lying on the surface of the Moon from your backyard.',
      specs: [
        { k: 'M87* mass', v: '6.5 billion M☉' },
        { k: 'Sagittarius A* mass', v: '4.3 million M☉' },
        { k: 'Telescope baseline', v: 'Earth-diameter VLBI array' },
        { k: 'Data recorded', v: '5+ petabytes (hard drives)' }
      ],
      body: [
        'The Event Horizon Telescope synchronized radio observatories from Antarctica to Hawaii and the Andes, using atomic clocks precise to a billionth of a second. Their combined images revealed the exact lensed photon ring Einstein’s 1915 equations predicted.',
        'Even though <strong>Sagittarius A*</strong> is 2,000 times closer than M87*, it’s far smaller — meaning gas orbits it in minutes rather than weeks, making the Milky Way’s own central black hole flicker dramatically during a single exposure.'
      ]
    },
    {
      id: 'holmberg-15a',
      group: 'blackholes',
      title: 'Holmberg 15A cleared a giant hollow scar out of its own galaxy',
      excerpt: 'This 40-billion-solar-mass black hole flung millions of stars away during cosmic mergers, carving the largest flat core ever seen.',
      stat: '~40 billion M☉ · 700M ly',
      lead: 'Stars orbiting near Holmberg 15A move so violently that its host galaxy’s core looks hollowed out like a crater.',
      specs: [
        { k: 'Mass', v: '~40 billion M☉' },
        { k: 'Distance', v: '700 million light-years' },
        { k: 'Host cluster', v: 'Abell 85' },
        { k: 'Depleted core', v: '~15,000 light-years wide' }
      ],
      body: [
        'Unlike TON 618 and Phoenix A — whose light left billions of years ago — Holmberg 15A is comparatively nearby, allowing telescopes to weigh it directly from the frantic motions of surrounding stars.',
        'Its event horizon spans around 240 billion kilometers, easily wide enough to fit 15 Pluto orbits side by side inside pure darkness.'
      ]
    },
    {
      id: 'spaghettification',
      group: 'blackholes',
      title: 'Why falling into a giant black hole feels gentler than a small one',
      excerpt: 'Tidal stretching tears you apart far outside a stellar black hole, yet you could cross a supermassive horizon without noticing the moment.',
      stat: 'Tidal force ∝ 1 / M²',
      lead: 'It sounds backwards, yet the bigger a black hole gets, the smoother the drop across its point of no return.',
      specs: [
        { k: '10 M☉ horizon', v: '30 km radius (lethal tide)' },
        { k: '4.3M M☉ (Sgr A*)', v: '12.7M km radius' },
        { k: '66B M☉ (TON 618)', v: 'Gentle gradient at edge' },
        { k: 'Density of giant BH', v: 'Less than Earth air' }
      ],
      body: [
        'Tidal gravity depends on the <em>difference</em> in pull between your head and your feet. At the tiny 30-kilometer edge of a 10-solar-mass black hole, that difference rips steel and bone into a thin stream of atoms — spaghettification — well before you even cross the horizon.',
        'At an ultramassive horizon billions of kilometers wide, spacetime curves gently across your body’s height. You would drift straight across the boundary into irreversible darkness while noticing no sudden bump at all.'
      ]
    },
    {
      id: 'time-dilation-bh',
      group: 'blackholes',
      title: 'Gravity slows clocks to a crawl near an event horizon',
      excerpt: 'To a distant observer, a falling astronaut slows down, turns crimson, and freezes forever on the brink — while feeling time tick normally.',
      stat: 'dt / dτ → ∞ at horizon',
      lead: 'Time is not a universal drumbeat. Massive objects warp both space and the pace at which every heartbeat and atom ticks.',
      specs: [
        { k: 'Effect name', v: 'Gravitational time dilation' },
        { k: 'Everyday proof', v: 'GPS satellites (+38 µs/day)' },
        { k: 'Observer view', v: 'Redshifts & fades to zero' },
        { k: 'Infaller view', v: 'Normal watch tick rate' }
      ],
      body: [
        'You don’t need a black hole to witness this: clocks at the top of a skyscraper tick measurably faster than clocks in the basement, and GPS satellites must actively correct for relativistic time speed-up every single day.',
        'Hover just inches above a black hole’s photon sphere, and a single hour on your wristwatch could watch decades or centuries unfold across the distant stars above.'
      ]
    },
    {
      id: 'hawking-radiation',
      group: 'blackholes',
      title: 'Black holes slowly evaporate over unimaginable spans of time',
      excerpt: 'Quantum fluctuations beside the event horizon bleed tiny thermal photons away until even giants dissolve into empty light.',
      stat: '10⁶⁷ yrs (stellar BH)',
      lead: 'Stephen Hawking stunned physics in 1974 by proving black holes aren’t truly black — they radiate a whisper of heat proportional to how small they are.',
      specs: [
        { k: 'Sgr A* temperature', v: '10⁻¹⁴ Kelvin' },
        { k: 'Stellar BH lifespan', v: '~10⁶⁷ years' },
        { k: 'TON 618 lifespan', v: '~10¹⁰⁰ years' },
        { k: 'Current status', v: 'Gaining more CMB heat than lost' }
      ],
      body: [
        'Today every known black hole is far colder than the faint 2.7-Kelvin cosmic microwave background bathing space — so they actually gain more energy than they lose. Only far in the future, once the universe cools below trillionths of a degree above absolute zero, will net evaporation begin.',
        'The smaller a black hole becomes, the hotter and faster it evaporates — ending its unimaginable lifespan in a brief brilliant flash of high-energy gamma rays.'
      ]
    },
    {
      id: 'gravitational-waves',
      group: 'blackholes',
      title: 'Colliding black holes shake the fabric of space itself',
      excerpt: 'When two horizons spiral together, they briefly release more power than all the stars in the observable universe combined.',
      stat: 'GW150914 · 3 M☉ turned to wave',
      lead: 'In 2015 LIGO’s laser arms twitched by a fraction of a proton’s width — letting humanity literally listen to two black holes merge 1.3 billion light-years away.',
      specs: [
        { k: 'Peak power output', v: '3.6 × 10⁴⁹ watts' },
        { k: 'Mass converted', v: '3 solar masses → pure wave' },
        { k: 'Strain measured', v: '1/10,000 width of a proton' },
        { k: 'Audible chirp', v: '35 Hz → 250 Hz (0.2 sec)' }
      ],
      body: [
        'In the final fraction of a second before GW150914 merged, two black holes raced at over <strong>half the speed of light</strong>. Converting three whole Suns directly into pure ripples of curved spacetime outshone every glowing star in every galaxy across the cosmos for 0.2 seconds.',
        'Because gravitational waves pass undisturbed through thick dust and plasma, observatories now detect a black hole merger every few days.'
      ]
    },
    {
      id: 'primordial-bh',
      group: 'blackholes',
      title: 'Tiny black holes could have formed before the first stars existed',
      excerpt: 'If primordial density spikes collapsed in the first second after the Big Bang, mountain-heavy black holes smaller than an atom may still drift past us.',
      stat: 't < 1 second post-Big Bang',
      lead: 'Ordinary black holes must weigh at least ~3 Suns. Primordial black holes play by entirely different rules — born from pure pressure of the infant universe.',
      specs: [
        { k: 'Formation era', v: 'First fraction of a second' },
        { k: 'Asteroid-mass size', v: 'Microscopic (~1 atom wide)' },
        { k: 'Dark matter link', v: 'Open research candidate' },
        { k: 'Observational clue', v: 'Still unconfirmed' }
      ],
      body: [
        'In the turbulent soup just after inflation, ultra-dense pockets of radiation could have collapsed straight into horizons ranging from a grain of sand to thousands of Suns.',
        'Any smaller than a billion metric tons would already have exploded via Hawking radiation by now — leaving physicists watching the sky for silent micro-flashes of disappearing primordial relics.'
      ]
    },

    // ===================== WHITE HOLES (8) =====================
    {
      id: 'what-is-white-hole',
      group: 'whiteholes',
      title: 'A white hole is a black hole running strictly backward in time',
      excerpt: 'Because Einstein’s field equations are time-reversible, every black hole metric mathematically permits an anti-horizon nothing can ever enter.',
      stat: 'Time-reversed Schwarzschild',
      lead: 'Whereas nothing — not even light — can escape a black hole’s event horizon, nothing can ever cross inward into a white hole.',
      specs: [
        { k: 'Origin', v: 'Einstein’s general relativity' },
        { k: 'Horizon rule', v: 'Exit only · zero entry' },
        { k: 'Gravity outside', v: 'Still attractive!' },
        { k: 'Observations', v: 'Zero confirmed to date' }
      ],
      body: [
        'Here is a common misconception: white holes do <em>not</em> push things away from far away with “anti-gravity.” From millions of kilometers out, a 10-solar-mass white hole pulls planets into orbit with the exact same gravity as a black hole or star of equal mass.',
        'The reversal happens strictly at its event horizon. Space-time flows outward faster than light inside the boundary, meaning matter and energy may only burst <strong>outward</strong> into the universe — while any spacecraft aiming inward hits an impenetrable wall of infinite blueshift.'
      ],
      callout: 'To general relativity, running the film of a black hole backward is just as mathematically valid as playing it forward.'
    },
    {
      id: 'cant-enter-wh',
      group: 'whiteholes',
      title: 'Why not even a laser beam can cross into a white hole',
      excerpt: 'As light approaches the edge from outside, it takes infinite coordinate time to reach a threshold where outward space-time runs at light speed.',
      stat: 'Outflow velocity > c inside',
      lead: 'Try tossing a marble inward into a white hole and its own path curves infinitely away — blocked by pure geometry rather than a solid wall.',
      specs: [
        { k: 'Interior arrow', v: 'Every future points OUT' },
        { k: 'Blueshift barrier', v: 'Energy spikes infinitely' },
        { k: 'Instability issue', v: 'Collapses into a black hole' },
        { k: 'Stability timescale', v: 'Fraction of a second' }
      ],
      body: [
        'Inside a black hole, every possible future direction leads straight toward the central singularity. Flip time’s sign, and inside a white hole every future path leads irreversibly <strong>away</strong> from its past singularity out into open space.',
        'Ironically, that perfection makes white holes fragile. The moment even a single speck of stray dust falls toward the boundary, its gravity intensifies wildly — tipping the delicate math over and collapsing it into an ordinary black hole.'
      ]
    },
    {
      id: 'big-bang-white-hole',
      group: 'whiteholes',
      title: 'Could the Big Bang itself have behaved like a white hole?',
      excerpt: 'Both erupt matter, energy, and spacetime outward from an ultra-dense boundary — though crucial geometric differences keep physicists debating.',
      stat: '13.78 billion years ago',
      lead: 'At first glance, the birth of the universe looks eerily similar to a cosmic white hole: everything emerging outward from a singular beginning with no outside way back in.',
      specs: [
        { k: 'Similarity', v: 'One-way expansion from singularity' },
        { k: 'Difference', v: 'No empty exterior space' },
        { k: 'Entropy at birth', v: 'Astonishingly low & smooth' },
        { k: 'Alternative view', v: 'Cosmic bounce hypothesis' }
      ],
      body: [
        'Classical white holes sit embedded inside an already existing empty universe, pouring light out from a single point in space. The Big Bang happened <strong>everywhere at once</strong> — creating space and time themselves rather than erupting into a pre-existing room.',
        'Still, some theoretical cosmologists explore whether our expanding universe was seeded by the quantum rebound of a collapsing black hole inside a parent cosmos — turning one universe’s black hole into another’s dazzling birth.'
      ]
    },
    {
      id: 'einstein-rosen',
      group: 'whiteholes',
      title: 'Why theoretical wormholes pinch shut faster than light can cross',
      excerpt: 'Maximally extended black hole math stitches a black hole directly to a white hole via an Einstein-Rosen bridge — which instantly tears apart.',
      stat: 'Pinches off before c transit',
      lead: 'In 1935 Albert Einstein and Nathan Rosen found a tunnel linking a black hole mouth to a white hole exit in a mirror universe. Reality immediately slammed the door.',
      specs: [
        { k: 'Paper year', v: '1935 (Einstein & Rosen)' },
        { k: 'Bridge name', v: 'Schwarzschild wormhole' },
        { k: 'Required to stay open', v: 'Exotic negative-energy mass' },
        { k: 'Without exotic matter', v: 'Unsurvivable collapse' }
      ],
      body: [
        'On paper (drawn on a Penrose diagram — try the Blueprint section below!), an eternal black hole connects to a parallel white hole through a throat. Yet even a single photon racing at the speed of light cannot sprint across before the throat collapses to zero width.',
        'Keeping a wormhole traversable requires bizarre <strong>negative energy density</strong> — something quantum mechanics hints exists in microscopic Casimir gaps, though nobody knows how to gather enough to prop open a hallway.'
      ]
    },
    {
      id: 'entropy-problem',
      group: 'whiteholes',
      title: 'The Second Law of Thermodynamics argues fiercely against white holes',
      excerpt: 'Black holes soak up mess and increase cosmic disorder; white holes would spontaneously spit organized matter out of pure randomness.',
      stat: 'ΔS ≥ 0 (entropy arrow)',
      lead: 'Just like broken eggs never leap back together into neat shells, nature strongly prefers gravity collapsing forward into disorder rather than exploding neatly outward.',
      specs: [
        { k: 'Law challenged', v: '2nd Law of Thermodynamics' },
        { k: 'Black hole entropy', v: 'Proportional to surface area' },
        { k: 'White hole paradox', v: 'Order appearing from chaos' },
        { k: 'Key clue', v: 'Arrow of time itself' }
      ],
      body: [
        'When a star dies, trillions of atoms collapse irreversibly into an astronomically high-entropy black hole. A macroscopic white hole represents the exact mirror image — spitting structured light and matter into space while <em>lowering</em> entropy.',
        'Because nothing in our observed universe freely reverses entropy on large scales, most astrophysicists conclude macroscopic white holes almost never survive naturally — unless rescued by deep quantum gravity.'
      ]
    },
    {
      id: 'quantum-bounce',
      group: 'whiteholes',
      title: 'Loop quantum gravity predicts black holes bounce into white holes',
      excerpt: 'When collapsing star-stuff hits Planck density, quantum geometry may halt the crush and rebound slowly outward as a microscopic white hole.',
      stat: '10⁻³⁵ m Planck length',
      lead: 'Physicists Carlo Rovelli and collaborators argue that “infinity” doesn’t actually exist inside black holes — only a dense quantum bounce playing out in extreme slow motion.',
      specs: [
        { k: 'Framework', v: 'Loop Quantum Gravity' },
        { k: 'Bounce density', v: 'Planck density (~10⁹³ g/cm³)' },
        { k: 'Time dilation', v: 'Milliseconds inside = billions of yrs out' },
        { k: 'Dark matter tie', v: 'Tiny white-hole remnants' }
      ],
      body: [
        'Because extreme gravity slows external clocks near the horizon, a violent rebound taking a mere fraction of a second from the core’s perspective stretches into <strong>billions of years</strong> to telescopes outside.',
        'One tantalizing proposal suggests some of the universe’s elusive dark matter might consist of stable, grain-sized white hole remnants lingering after ancient black holes quietly evaporated and bounced.'
      ]
    },
    {
      id: 'cosmic-censorship',
      group: 'whiteholes',
      title: 'Does nature outlaw naked singularities?',
      excerpt: 'Roger Penrose’s Cosmic Censorship Hypothesis proposes that every singularity stays discreetly hidden behind an event horizon.',
      stat: 'Unproven conjecture (1969)',
      lead: 'An uncloaked singularity — exposed directly to view without an event horizon — would shatter physics’ power to predict what happens next.',
      specs: [
        { k: 'Proposer', v: 'Roger Penrose (1969)' },
        { k: 'Why it matters', v: 'Preserves determinism' },
        { k: 'Spinning limit', v: 'Kerr spin a ≤ M' },
        { k: 'Math status', v: 'Major open problem' }
      ],
      body: [
        'Because white holes expose a past singularity without hiding incoming predictability, they brush directly against the spirit of cosmic censorship. If a naked singularity ever existed, unpredictable information could erupt out of nowhere with zero physical cause.',
        'Checking whether realistic matter always forms a clean horizon remains one of mathematical relativity’s grand unsolved puzzles.'
      ]
    },
    {
      id: 'white-hole-sky',
      group: 'whiteholes',
      title: 'What a white hole would look like if one ever appeared in our sky',
      excerpt: 'Forget peaceful glowing portals — a real white hole would blaze like a blinding, instantaneous flash of ultra-high-energy radiation.',
      stat: 'Brief gamma/X-ray burst',
      lead: 'In 2011, theorists wondered whether an unexplained, eerily isolated gamma-ray burst called GRB 060614 was actually the brief flare of a white hole.',
      specs: [
        { k: 'Candidate flare', v: 'GRB 060614 (102 sec burst)' },
        { k: 'Expected spectrum', v: 'Extreme blueshifted gamma rays' },
        { k: 'Duration', v: 'Milliseconds to seconds' },
        { k: 'Mainstream verdict', v: 'Likely kilonova merger' }
      ],
      body: [
        'Unlike a steady black hole surrounded by a glowing amber accretion ring, an unstable white hole would dump its trapped energy rapidly — flaring with terrifying brightness before immediately collapsing into a quiet dark remnant.',
        'While astronomers later linked GRB 060614 to colliding neutron stars, the signature of a quantum white-hole bounce remains actively modeled in next-generation telescope surveys.'
      ]
    },

    // ===================== WHOLE UNIVERSE (9) =====================
    {
      id: 'observable-93b',
      group: 'universe',
      title: 'The observable universe is 93 billion light-years wide — not 13.8',
      excerpt: 'Space itself stretched relentlessly while ancient light raced toward our eyes, pushing the cosmic horizon far beyond light-travel age.',
      stat: '93 billion ly diameter',
      lead: 'Wait: if the universe is only 13.8 billion years old, why can we see things 46.5 billion light-years away in every direction?',
      specs: [
        { k: 'Cosmic age', v: '13.787 billion years' },
        { k: 'Comoving radius', v: '46.5 billion light-years' },
        { k: 'Estimated galaxies', v: '~2 trillion galaxies' },
        { k: 'Beyond horizon', v: 'At least 250× larger (flat)' }
      ],
      body: [
        'Picture an ant walking steadily toward you across a rubber treadmill that is simultaneously stretching longer behind and ahead of it. By the time the ant reaches your shoe, the starting mark it left has been dragged far farther away than the distance it personally walked.',
        'Light from the farthest galaxies we see today traveled for nearly 13 billion years — yet the expanding fabric of space has already carried those galaxies <strong>46.5 billion light-years away</strong>.'
      ],
      callout: 'Everything we have ever mapped — two trillion galaxies — is merely the bubble of light that has had time to reach Earth.'
    },
    {
      id: 'dark-sector',
      group: 'universe',
      title: 'Every star, planet, and atom you see is less than 5% of reality',
      excerpt: 'Invisible dark matter scaffolds every galaxy while mysterious dark energy pushes the entire cosmos to accelerate apart.',
      stat: '4.9% normal · 26.8% DM · 68.3% DE',
      lead: 'Humanity spent millennia mapping the heavens — only to discover ordinary atoms make up a rounding error in the total budget of the universe.',
      specs: [
        { k: 'Ordinary atoms', v: '4.9% of total energy' },
        { k: 'Dark matter', v: '26.8% (gravitational glue)' },
        { k: 'Dark energy', v: '68.3% (accelerating expansion)' },
        { k: 'Known particle ID', v: 'Still undiscovered' }
      ],
      body: [
        'Without dark matter’s invisible extra gravity, spiral galaxies like our Milky Way spin so fast they would fling their stars straight out into space like water flying off a bicycle wheel.',
        'Meanwhile, <strong>dark energy</strong> acts like a tiny built-in tension woven into empty space itself — overpowering gravity across huge distances roughly 5 billion years ago and driving galaxies faster and faster apart ever since.'
      ]
    },
    {
      id: 'cosmic-web',
      group: 'universe',
      title: 'Galaxies thread together like neurons inside a colossal Cosmic Web',
      excerpt: 'Zoom out hundreds of millions of light-years and random galaxies organize into glowing filaments surrounding vast dark voids.',
      stat: 'Filaments up to 1B+ ly',
      lead: 'At the grandest scale humans can map, the universe stops looking like scattered islands and begins looking like delicate lacework of light and gravity.',
      specs: [
        { k: 'Nodes', v: 'Galaxy superclusters' },
        { k: 'Filaments', v: 'Dark matter + gas highways' },
        { k: 'Voids', v: '~80% of cosmic volume' },
        { k: 'Largest structure', v: 'Hercules–Corona Borealis wall' }
      ],
      body: [
        'Subtle quantum ripples in the newborn universe sowed microscopic highs and lows of density. Over 13 billion years, gravity pulled gas into glowing bridges — feeding galaxy clusters where filaments intersect.',
        'Our own Milky Way sits quietly on the outskirts of a modest thread, gazing out over one of the richest networks of dark and luminous architecture in nature.'
      ]
    },
    {
      id: 'bootes-void',
      group: 'universe',
      title: 'The Boötes Void is a haunting desert 330 million light-years wide',
      excerpt: 'A region large enough for roughly 2,000 galaxies instead contains barely 60 — earning it the nickname “The Great Nothing.”',
      stat: '330M ly across · ~60 galaxies',
      lead: 'If the Milky Way sat at the dead center of the Boötes Void, humans wouldn’t have discovered another galaxy until the invention of powerful radio telescopes in the 1960s.',
      specs: [
        { k: 'Diameter', v: '~330 million light-years' },
        { k: 'Distance from Earth', v: '700 million light-years' },
        { k: 'Galaxies found', v: '~60 (vs ~2,000 expected)' },
        { k: 'Formation', v: 'Merger of smaller voids' }
      ],
      body: [
        'Even within such an eerie gap, galaxies aren’t completely absent — the few dozen discovered inside sit strung along faint tube-like mini-filaments like lonely waystations across an ocean.',
        'As dark energy stretches the universe faster, cosmic voids continue swelling wider and emptier over billions of years.'
      ]
    },
    {
      id: 'laniakea',
      group: 'universe',
      title: 'Our Milky Way rides a hidden gravitational river toward the Great Attractor',
      excerpt: 'Along with 100,000 neighboring galaxies inside the Laniakea Supercluster, we surge through space at over 600 kilometers every second.',
      stat: '520M ly wide · 630 km/s',
      lead: 'You are never truly sitting still. Earth orbits the Sun, the Sun circles the Milky Way — and our entire galaxy flows downhill along invisible gravity currents.',
      specs: [
        { k: 'Home supercluster', v: 'Laniakea (“immeasurable heaven”)' },
        { k: 'Span', v: '520 million light-years' },
        { k: 'Total mass', v: '10¹⁷ solar masses' },
        { k: 'Drift vs CMB', v: '630 km/s (2.2M km/h)' }
      ],
      body: [
        'Mapping the peculiar motions of thousands of galaxies revealed a hidden basin of mass tucked behind the dusty plane of our own Milky Way — nicknamed the <strong>Great Attractor</strong>. Its pull guides an entire watershed of galaxies into a shared cosmic river.',
        'Yet even Laniakea isn’t permanently bound together: accelerating dark energy will eventually stretch those distant galaxy threads apart over tens of billions of years.'
      ]
    },
    {
      id: 'cmb-baby-picture',
      group: 'universe',
      title: 'Old television static still captures the baby glow of creation',
      excerpt: 'The Cosmic Microwave Background is the stretched afterglow of plasma cooling to transparency 380,000 years after the Big Bang.',
      stat: '2.725 Kelvin · z = 1,100',
      lead: 'Point an old analog antenna at empty space between broadcast channels, and roughly one percent of the snow you see comes directly from the birth of the universe.',
      specs: [
        { k: 'Current temp', v: '2.725 K (−270.4 °C)' },
        { k: 'Temp when emitted', v: '~3,000 K (orange glow)' },
        { k: 'Uniformity', v: 'Smooth to 1 part in 100,000' },
        { k: 'Tiny ripples', v: 'Seeds of every future galaxy' }
      ],
      body: [
        'For its first 380,000 years, the cosmos was an opaque blazing fog of free electrons and nuclei. Once expansion cooled it to around 3,000 °C, electrons snapped onto protons to form transparent hydrogen — freeing a flash of amber light in every direction.',
        'Thirteen billion years of cosmic stretching shifted that fiery glow a thousandfold longer into crisp, chilled microwaves bathing every cubic centimeter of empty space around you.'
      ]
    },
    {
      id: 'andromeda-merger',
      group: 'universe',
      title: 'Andromeda will merge with the Milky Way without stars crashing into each other',
      excerpt: 'Hurtle two galaxies holding a trillion stars straight through each other at 110 km/s, and almost zero individual stars will physically collide.',
      stat: '4.5 billion yrs away',
      lead: 'Space is breathtakingly empty. Even the nearest star to our Sun sits 4.24 light-years away — leaving trillions of kilometers of clearance between neighboring suns.',
      specs: [
        { k: 'Approach speed', v: '~110 km/s (250,000 mph)' },
        { k: 'Current distance', v: '2.5 million light-years' },
        { k: 'Direct star hits', v: 'Virtually zero' },
        { k: 'Combined result', v: 'Giant elliptical “Milkomeda”' }
      ],
      body: [
        'Scaling the Sun down to the size of a ping-pong ball in London, the next closest star would sit roughly in central Tokyo. So when Andromeda arrives, stars slip effortlessly past one another like fleets of distant fireflies.',
        'Gas clouds <em>will</em> collide, igniting dazzling bursts of fresh star formation while gravity reshapes both spiral disks into a vast glowing elliptical galaxy.'
      ]
    },
    {
      id: 'olbers-paradox',
      group: 'universe',
      title: 'Why the night sky is dark even with two trillion glowing galaxies',
      excerpt: 'In an infinite, eternal, static universe, every sightline should end on a blazing star surface — proving our cosmos is young and expanding.',
      stat: 'Olbers’ paradox resolved',
      lead: 'The darkness between stars is one of the deepest observational proofs in science that the universe had a beginning.',
      specs: [
        { k: 'Historical question', v: 'Johannes Kepler & Heinrich Olbers' },
        { k: 'Reason 1', v: 'Finite age (13.8B years)' },
        { k: 'Reason 2', v: 'Redshift dims distant light' },
        { k: 'Result', v: 'Infrared/microwave sky instead' }
      ],
      body: [
        'If the universe existed forever without stretching, starlight from every distance would accumulate until the midnight sky shone bright as the surface of the Sun.',
        'Two forces keep the night velvet-dark: light from stars far enough away simply hasn’t had time to reach Earth yet, and cosmic expansion stretches ultra-distant starlight completely out of visible colors down into faint invisible infrared and microwaves.'
      ]
    },
    {
      id: 'no-center',
      group: 'universe',
      title: 'The universe has no center — and no edge you could bump into',
      excerpt: 'Stand on any distant galaxy and it looks identically like every other galaxy sits rushing straight away from you.',
      stat: 'Hubble flow: v = H₀ × d',
      lead: 'The Big Bang didn’t explode inside an empty dark room. It happened at every point simultaneously — so every point shares equal claim to being where it started.',
      specs: [
        { k: 'Expansion rate (H₀)', v: '~67–73 km/s per Mpc' },
        { k: 'Geometry', v: 'Flat within ~0.2% margin' },
        { k: 'Analogy', v: 'Raising bread / balloon surface' },
        { k: 'Special center', v: 'None' }
      ],
      body: [
        'Because distances between galaxy clusters multiply uniformly everywhere, an astronomer standing inside a galaxy 8 billion light-years away sees the exact same expanding cosmic horizon centered on themselves.',
        'Whether the full universe stretches infinitely far or quietly wraps around on itself like a colossal 3D torus remains one of cosmology’s grandest open questions.'
      ]
    },

    // ===================== STARS & DEEP TIME (8) =====================
    {
      id: 'neutron-stars',
      group: 'extremes',
      title: 'A sugar cube of neutron star weighs as much as Mount Everest',
      excerpt: 'Crushing a giant star’s core down to the width of Manhattan forces electrons straight into protons — leaving pure solid atomic nuclei.',
      stat: '10¹⁴ g/cm³ · ~20 km wide',
      lead: 'Only one step shy of collapsing into a black hole, neutron stars pack roughly twice the mass of our Sun inside a sphere smaller than a major city.',
      specs: [
        { k: 'Diameter', v: '~20 km (12 miles)' },
        { k: 'Typical mass', v: '1.4–2.1 solar masses' },
        { k: 'Surface gravity', v: '~200 billion× Earth' },
        { k: 'Crust mountains', v: 'A few millimeters tall max' }
      ],
      body: [
        'Drop a marshmallow onto a neutron star’s surface and its blistering gravity accelerates it so violently that the impact releases energy comparable to a tactical nuclear bomb.',
        'Beneath a solid iron-lattice crust harder than anything conceivable on Earth flows a frictionless superfluid of pure neutrons — spinning so smoothly physicists can time their pulses more accurately than atomic clocks.'
      ]
    },
    {
      id: 'magnetars',
      group: 'extremes',
      title: 'Magnetars harbor magnetic fields strong enough to stretch atoms into needles',
      excerpt: 'A thousand trillion times stronger than Earth’s magnet, a magnetar’s field could erase every credit card halfway across the Solar System.',
      stat: '10¹⁵ gauss magnetic field',
      lead: 'Magnetars are nature’s fiercest magnetic dynamos — rare young neutron stars whose crust literally cracks under magnetic tension.',
      specs: [
        { k: 'Field strength', v: '10¹⁴–10¹⁵ gauss' },
        { k: 'Earth comparison', v: '0.5 gauss' },
        { k: 'Starquake flare', v: 'SGR 1806−20 (2004)' },
        { k: 'Distance of impact', v: '50,000 ly ionized our sky' }
      ],
      body: [
        'In December 2004, a brief crust fracture on a magnetar <strong>50,000 light-years away</strong> blasted Earth with a 0.2-second spike of gamma rays that momentarily compressed our planet’s upper ionosphere — from the far side of the Milky Way.',
        'Approach within 1,000 kilometers of an active magnetar and its magnetic field would distort the electron shells inside your body’s molecules, making chemistry itself impossible.'
      ]
    },
    {
      id: 'pulsars',
      group: 'extremes',
      title: 'Millisecond pulsars spin faster than a kitchen blender',
      excerpt: 'Weighing more than our Sun, PSR J1748−2446ad completes 716 full revolutions every single second.',
      stat: '716 Hz · 24% speed of light',
      lead: 'Sweeping beams of radio light across space like cosmic lighthouses, pulsars clock time with precision rivaling humanity’s finest atomic instruments.',
      specs: [
        { k: 'Fastest known', v: 'PSR J1748−2446ad' },
        { k: 'Spin rate', v: '716 times / second' },
        { k: 'Equator speed', v: '~70,000 km/s (0.24c)' },
        { k: 'Power-up trigger', v: 'Stealing gas from a companion' }
      ],
      body: [
        'When Jocelyn Bell Burnell detected the first ticking pulsar in 1967, the regularity was so uncanny her team briefly dubbed the signal <em>LGM-1</em> (“Little Green Men”).',
        'The fastest millisecond pulsars achieve dizzying speeds by sipping swirling angular momentum off a nearby companion star — whirling a massive stellar corpse hundreds of times every blink of an eye.'
      ]
    },
    {
      id: 'gold-kilonova',
      group: 'extremes',
      title: 'Every atom of gold and platinum on Earth came from colliding stars',
      excerpt: 'Ordinary stars can fuse iron — never heavier. Precious metals ignite strictly during cataclysmic neutron-star smashups.',
      stat: 'r-process · GW170817',
      lead: 'The jewelry on your wrist and the iodine in your bloodstream are literal ash swept out of ancient relativistic collisions billions of years before Earth formed.',
      specs: [
        { k: 'Event observed', v: 'GW170817 (Aug 2017)' },
        { k: 'Gold forged', v: '~10–200 Earth masses' },
        { k: 'Distance', v: '130 million light-years' },
        { k: 'Fusion mechanism', v: 'Rapid neutron capture' }
      ],
      body: [
        'Stars gracefully fuse hydrogen into helium, carbon, oxygen, and eventually iron — at which point nuclear fusion absorbs energy instead of producing it, triggering instant core collapse.',
        'When two ultra-dense neutron stars spiral together in a <strong>kilonova</strong>, they fling trillions of tons of neutron-rich plasma outward, slamming neutrons straight into heavy elements in milliseconds and seeding future planets with gold, platinum, and uranium.'
      ]
    },
    {
      id: 'sun-lifecycle',
      group: 'extremes',
      title: 'Our Sun will swell into a red giant and end as an Earth-sized white dwarf',
      excerpt: 'Halfway through its 10-billion-year fuel supply, it will gently puff away its outer layers as a glowing nebula leaving a diamond-dense ember.',
      stat: '5B yrs left · 1M× dense ash',
      lead: 'The Sun will never explode as a supernova — it simply isn’t massive enough. Its quiet final act will nonetheless completely transform our Solar System.',
      specs: [
        { k: 'Current age', v: '4.6 billion years' },
        { k: 'Red giant phase', v: '~5 billion years from now' },
        { k: 'Final core', v: 'Carbon-oxygen white dwarf' },
        { k: 'Final diameter', v: '~Earth size (~12,700 km)' }
      ],
      body: [
        'As hydrogen core fuel runs low, helium fusion will puff our Sun outward roughly a hundredfold — engulfing Mercury, Venus, and scorching Earth’s surface before peeling its own glowing shroud into a delicate planetary nebula.',
        'What remains will be a radiant white dwarf cooling slowly over hundreds of billions of years, eventually crystallizing from the center out into a colossal crystal of carbon and oxygen.'
      ]
    },
    {
      id: 'quasars-ancient',
      group: 'extremes',
      title: 'Quasars were bright beacons lighting up the young universe',
      excerpt: 'Fed by frantic gas-rich galaxy mergers, young supermassive black holes outshone every star around them by factors of thousands.',
      stat: 'z > 7 · 13B yrs back',
      lead: 'Look back 10 to 13 billion years through James Webb’s infrared eyes, and space teems with hyper-active black holes glowing like cosmic lighthouses.',
      specs: [
        { k: 'Peak quasar era', v: '~10 billion years ago' },
        { k: 'Energy source', v: 'Accretion friction (up to 40% mc²)' },
        { k: 'Fusion comparison', v: '0.7% mc² efficiency' },
        { k: 'Size of bright disk', v: 'Roughly our Solar System' }
      ],
      body: [
        'Dropping matter straight into a spinning black hole is the single most efficient energy converter in nature — converting up to <strong>40% of matter’s mass</strong> directly into blazing light, dwarfing the nuclear fusion firing inside stars.',
        'Once early galaxies burned through their loose gas, those dazzling beacons dimmed quietly into dormant neighbors like our Milky Way’s calm Sagittarius A*.'
      ]
    },
    {
      id: 'hypernovae',
      group: 'extremes',
      title: 'Hypernovae outshine whole galaxies in a single brutal collapse',
      excerpt: 'Stars dozens of times heavier than our Sun collapse so fiercely they launch relativistic jets piercing straight through their own outer shells.',
      stat: '100× standard supernova',
      lead: 'When a colossal rapidly spinning star dies, its core plunges straight into a black hole — firing gamma-ray beacons visible halfway across the universe.',
      specs: [
        { k: 'Progenitor mass', v: '30–100+ solar masses' },
        { k: 'Energy output', v: '~10⁴⁶ joules' },
        { k: 'Jet speed', v: '99.99% speed of light' },
        { k: 'Observable relic', v: 'Long gamma-ray bursts' }
      ],
      body: [
        'Aimed directly at Earth, a hypernova’s twin narrow polar jets can appear brighter across billions of light-years than every star inside the entire Milky Way combined.',
        'Thankfully, nearby candidates in our own galactic neighborhood are scarce — keeping our fragile ozone layer peacefully shielded.'
      ]
    },
    {
      id: 'heat-death',
      group: 'extremes',
      title: 'We live at the vibrant sunrise of deep cosmic time',
      excerpt: 'The last faint red dwarf stars will burn steadily for another 10 trillion years before yielding quietly to the degenerate and black-hole eras.',
      stat: 'Stelliferous era · 10¹⁴ yrs',
      lead: 'Though 13.8 billion years feels ancient to human minds, cosmically speaking the universe has barely finished lighting its very first candles.',
      specs: [
        { k: 'Star-forming era', v: 'Ends ~10¹⁴ years' },
        { k: 'Degenerate era', v: '10¹⁴ to 10⁴⁰ years' },
        { k: 'Black hole era', v: '10⁴⁰ to 10¹⁰⁰ years' },
        { k: 'Dark era', v: 'Cold diffuse photons' }
      ],
      body: [
        'Tiny cool red dwarf stars sip their hydrogen fuel so conservatively that some born today will still shine calmly <strong>10 trillion years</strong> from now — over 700 times longer than the universe has existed so far.',
        'Long after the very last star dims, black holes will remain the sole landmarks in darkness, slowly radiating away until even spacetime itself reaches silent thermal equilibrium.'
      ]
    },

    // ===================== 12 NEW ENTRIES (STARS, WHITE HOLES & BLACK HOLES) =====================
    {
      id: 'stephenson-2-18',
      group: 'extremes',
      title: 'Stephenson 2-18 could fit 10 billion Suns inside its red surface',
      excerpt: 'Among the largest stars ever measured, swapping it into our Solar System would swallow Mercury, Venus, Earth, Mars, Jupiter, and nearly Saturn.',
      stat: '~2,150× Sun radius · 19k ly',
      lead: 'Picture a star so astronomically vast that a passenger jet flying non-stop around its equator would take over 500 years to make one single lap.',
      specs: [
        { k: 'Estimated radius', v: '~2,150 solar radii' },
        { k: 'Volume comparison', v: '~10 billion Suns' },
        { k: 'Distance', v: '~19,000 light-years' },
        { k: 'Surface temp', v: '~3,200 K (cool ember red)' }
      ],
      body: [
        'Despite its staggering girth, Stephenson 2-18 is astonishingly wispy near its outer envelope — closer to a glowing crimson vacuum than solid fire. Gravity holds its outermost gas so weakly it constantly sheds titanic clouds of dust into space.',
        'Light traveling around our Sun’s equator takes 14.5 seconds. Racing around Stephenson 2-18’s circumference takes light nearly <strong>9 full hours</strong>.'
      ],
      callout: 'If Saturn sat just outside its fiery surface, Earth would orbit hundreds of millions of kilometers deep inside the star’s churning plasma.'
    },
    {
      id: 'uy-scuti',
      group: 'extremes',
      title: 'UY Scuti pulses like a colossal breathing ember 9,500 light-years away',
      excerpt: 'This variable red supergiant expands and contracts slowly every 740 days — shifting brightness as outer shells heave across millions of kilometers.',
      stat: '~1,708× Sun radius · 740 d pulse',
      lead: 'Before refined Gaia parallax measurements, UY Scuti held the crown as the biggest star known — and it remains one of the fiercest cosmic monsters in the constellation Scutum.',
      specs: [
        { k: 'Estimated radius', v: '~1,708 solar radii' },
        { k: 'Pulsation period', v: '~740 Earth days' },
        { k: 'Luminosity', v: '~340,000 Suns' },
        { k: 'Eventual fate', v: 'Core-collapse supernova' }
      ],
      body: [
        'Supergiants burn through nuclear fuel furiously fast. Whereas our Sun lives 10 billion years, giants like UY Scuti exhaust their cores in a mere few million years before collapsing violently into a neutron star or black hole.',
        'Because thick dusty envelopes blur their exact edges, astronomers constantly refine their true diameters using infrared interferometry.'
      ]
    },
    {
      id: 'r136a1',
      group: 'extremes',
      title: 'R136a1 weighs over 200 Suns and outshines our star 6 million times',
      excerpt: 'Living inside the Tarantula Nebula, this fierce blue hypergiant blasts fierce stellar winds so intense it literally blows away its own mass.',
      stat: '~200 M☉ · 6.2M L☉',
      lead: 'While red supergiants win for sheer width, Wolf–Rayet hypergiant R136a1 stands near the absolute heavyweight mass limit for a single star.',
      specs: [
        { k: 'Mass', v: '~196–250 solar masses' },
        { k: 'Surface temp', v: '~46,000 K (blazing blue-white)' },
        { k: 'Location', v: 'Large Magellanic Cloud' },
        { k: 'Expected lifespan', v: 'Only ~2–3 million years' }
      ],
      body: [
        'If R136a1 replaced our Sun, the sky would bathe Earth in blinding ultraviolet fury, boiling oceans instantly and stripping our planet’s atmosphere away in days.',
        'Stars much heavier than this simply blow themselves apart via sheer internal light pressure (the Eddington limit) before they can finish forming.'
      ]
    },
    {
      id: 'thorne-zytkow',
      group: 'extremes',
      title: 'Thorne–Żytkow objects may be hybrid stars hiding a dead neutron star inside',
      excerpt: 'When a dying red giant swallows its neutron-star companion, the dense corpse can sink straight into its core — fusing bizarre elements inside a star within a star.',
      stat: 'Star-inside-a-star candidate',
      lead: 'It sounds pure science fiction: a living red supergiant powered from within by a swallowed city-sized zombie core.',
      specs: [
        { k: 'Proposed by', v: 'Kip Thorne & Anna Żytkow (1977)' },
        { k: 'Best candidate', v: 'HV 2112 (SMC)' },
        { k: 'Signature clue', v: 'Excess rubidium, lithium, molybdenum' },
        { k: 'Eventual end', v: 'Collapses into a black hole' }
      ],
      body: [
        'From outside, a Thorne–Żytkow object masquerades almost identically as an ordinary bloated red supergiant. Only by splitting its light into a razor-sharp chemical spectrum do astronomers spot uncanny spikes of rare metals forged around the hidden neutron core.'
      ]
    },
    {
      id: 'black-dwarfs',
      group: 'extremes',
      title: 'Not a single black dwarf exists yet anywhere in the universe',
      excerpt: 'A white dwarf takes tens of trillions of years to cool into a pitch-black crystal — far longer than the 13.8-billion-year age of the cosmos.',
      stat: 'Zero exist today',
      lead: 'Every white dwarf ever born in cosmic history still glows warm today, radiating leftover embers from ancient dead suns.',
      specs: [
        { k: 'Cooling time', v: '10¹⁵–10²⁰ years' },
        { k: 'Universe age', v: '1.38 × 10¹⁰ years' },
        { k: 'Composition', v: 'Solid diamond-dense C/O crystal' },
        { k: 'Ultimate fate', v: 'Quantum iron-star supernova?' }
      ],
      body: [
        'Long after every star extinguishes, cooling white dwarfs will finally freeze dark into silent, diamond-dense black dwarfs. Theoretical physicist Matt Caplan calculated that over unimaginably distant millennia (10¹¹⁰⁰ years), faint quantum tunneling inside the heaviest black dwarfs could spark silent iron-core explosions!'
      ]
    },
    {
      id: 'tidal-disruption',
      group: 'blackholes',
      title: 'Tidal Disruption Events shred stray stars into luminous glowing ribbons',
      excerpt: 'Wander too close to a dormant supermassive black hole, and gravity rips an entire star apart — flinging half away while spiraling the rest into a dazzling flare.',
      stat: 'Months-long X-ray flare',
      lead: 'Normally quiet central black holes stay invisible for millennia. When an unlucky star strays across its Roche limit, the darkness suddenly lights up brighter than a billion Suns.',
      specs: [
        { k: 'Event name', v: 'Tidal Disruption Event (TDE)' },
        { k: 'Mass consumed', v: '~50% forms glowing disk' },
        { k: 'Mass ejected', v: '~50% flung out at high speed' },
        { k: 'Flare duration', v: 'Weeks to several months' }
      ],
      body: [
        'Astronomers now catch dozens of live TDEs every year — tracking stretched golden streams of stellar plasma winding tightly around the horizon before brightening into fierce ultraviolet and X-ray flares visible across billions of light-years.'
      ]
    },
    {
      id: 'ergosphere',
      group: 'blackholes',
      title: 'The ergosphere forces empty space itself to spin faster than light',
      excerpt: 'Outside a rotating black hole’s event horizon lies an egg-shaped zone where standing still becomes physically impossible — letting clever physics steal rotational energy.',
      stat: 'Penrose Process extraction',
      lead: 'In 1969 Roger Penrose proved you can technically harvest up to 29% of a spinning black hole’s mass-energy without ever crossing its point of no return.',
      specs: [
        { k: 'Phenomenon', v: 'Relativistic frame-dragging' },
        { k: 'Shape', v: 'Oblate ellipsoid outside horizon' },
        { k: 'Max energy yield', v: '29% of rotating mass (mc²)' },
        { k: 'Sci-fi concept', v: 'Black hole starship battery' }
      ],
      body: [
        'Because spacetime swirls around a Kerr black hole like thick honey around a spinning marble, drop a probe inside the ergosphere, split off a waste packet onto a negative-energy orbit, and the escaping half blasts back out carrying <strong>more energy than it entered with</strong>.'
      ]
    },
    {
      id: 'ring-singularity',
      group: 'blackholes',
      title: 'Spinning black holes collapse into razor-thin rings — not dots',
      excerpt: 'Because virtually every star rotates, angular momentum stretches the singularity inside a real Kerr black hole into a spinning one-dimensional ring.',
      stat: 'Kerr solution (1963)',
      lead: 'Textbook diagrams show a zero-size point at the heart of a black hole. Real spinning black holes replace that dot with an infinitely thin glowing ring.',
      specs: [
        { k: 'Discoverer', v: 'Roy Kerr (1963)' },
        { k: 'Shape', v: 'Zero-thickness equatorial ring' },
        { k: 'Inner horizon', v: 'Unstable Cauchy horizon' },
        { k: 'Reality check', v: 'Quantum gravity takes over' }
      ],
      body: [
        'Pure classical math even suggests a hypothetical trajectory passing directly through the center of the ring — avoiding infinite crushing gravity — though physicists widely expect ferocious quantum instabilities to seal off any fantasy passage to another universe.'
      ]
    },
    {
      id: 'quasar-micro-jets',
      group: 'blackholes',
      title: 'Relativistic black hole jets pierce completely out of whole galaxies',
      excerpt: 'Twisted magnetic fields above spinning horizons launch superheated plasma beams traveling 99.9% the speed of light for hundreds of thousands of light-years.',
      stat: '0.999c · 1M+ ly plumes',
      lead: 'Black holes don’t only swallow gas — they act as cosmic leaf blowers, sculpting entire galaxies by firing magnetic lances straight into intergalactic space.',
      specs: [
        { k: 'M87* jet length', v: '~5,000 light-years' },
        { k: 'Record jets (Porphyrion)', v: '23 million light-years!' },
        { k: 'Optical illusion', v: 'Apparent “superluminal” speed' },
        { k: 'Power engine', v: 'Blandford–Znajek magnetic torque' }
      ],
      body: [
        'When a jet aims nearly straight at Earth at 99.9% light speed, light emitted later nearly catches up with light emitted earlier — creating an astonishing optical illusion where glowing knots appear to outrace light itself.'
      ]
    },
    {
      id: 'white-hole-echo',
      group: 'whiteholes',
      title: 'Fast Radio Bursts prompted theories about echoing quantum white holes',
      excerpt: 'Milliseconds-long flashes releasing as much energy as our Sun radiates in days briefly sparked wild hypotheses of Planck-scale black-to-white hole bounces.',
      stat: 'Millisecond radio spikes',
      lead: 'Whenever telescopes spot ultra-brief, ultra-bright flashes with zero warning, theorists check whether quantum white holes leave unmistakable repeating fingerprints.',
      specs: [
        { k: 'Typical burst', v: '< 5 milliseconds' },
        { k: 'Mainstream culprit', v: 'Flaring young magnetars' },
        { k: 'White hole clue', v: 'Specific redshift scaling curve' },
        { k: 'Status', v: 'Actively tested by radio arrays' }
      ],
      body: [
        'Even if most Fast Radio Bursts come from hyper-magnetized neutron stars, tracking exact microsecond pulse timing helps physicists rule out — or one day catch — the subtle whisper of a primordial black hole exploding and bouncing into a white hole.'
      ]
    },
    {
      id: 'kruskal-szekeres',
      group: 'whiteholes',
      title: 'Kruskal–Szekeres maps reveal hidden twin universes inside eternal math',
      excerpt: 'Stretch ordinary black hole coordinates cleanly across infinity, and the equations suddenly spawn a second mirror universe tied through a white hole.',
      stat: 'Maximal analytic extension',
      lead: 'When Martin Kruskal and George Szekeres removed the mathematical quirk at the event horizon in 1960, a startling four-region spacetime portrait popped right off the page.',
      specs: [
        { k: 'Region I', v: 'Our external universe' },
        { k: 'Region II', v: 'Black hole future interior' },
        { k: 'Region III', v: 'Parallel mirror universe' },
        { k: 'Region IV', v: 'Past white hole region' }
      ],
      body: [
        'A real black hole formed by a collapsing star covers over Regions III and IV with the dense dying star’s matter — meaning real astrophysical black holes almost certainly don’t carry a mirror exit door. Yet the diagram remains one of relativity’s most stunning mathematical discoveries.'
      ]
    },
    {
      id: 'cosmic-horizon-wh',
      group: 'whiteholes',
      title: 'Empty accelerating space creates an inverted “inside-out” cosmic horizon',
      excerpt: 'In a dark-energy universe, the cosmic horizon surrounding every observer behaves surprisingly like a gentle inverted white hole boundary beyond which light can never catch up.',
      stat: '~16B ly event horizon',
      lead: 'Move a galaxy beyond 16 billion light-years away today, and even a laser fired straight toward Earth right now will never arrive — dragged backward forever by expanding space.',
      specs: [
        { k: 'Current distance', v: '~16 billion light-years' },
        { k: 'Compare to BH', v: 'Nothing can enter inward' },
        { k: 'Gibbons–Hawking temp', v: '~10⁻³⁰ Kelvin (quantum glow)' },
        { k: 'Long-term sky', v: 'Only Local Group remains visible' }
      ],
      body: [
        'Just as a black hole traps photons inside a shrinking sphere, dark energy surrounds Earth with a vast cosmic boundary emitting an ultra-faint quantum warmth — ensuring that in 100 billion years, distant galaxies will quietly slip behind a one-way horizon forever.'
      ]
    },

    // ===================== NEW DISCOVERIES (v1.4 — 15 dossiers) =====================
    {
      id: 'oumuamua',
      group: 'solar',
      title: '1I/ʻOumuamua tumbled through our Solar System from another star',
      excerpt: 'In 2017 astronomers spotted a steep hyperbolic trajectory — proving a reddish, skyscraper-sized shard had wandered between stars before grazing the Sun.',
      stat: '87.7 km/s hyperbolic exit',
      lead: 'Its name means “scout” in Hawaiian. Unlike every comet or asteroid bound to the Sun, ʻOumuamua arrived too fast for gravity to ever catch.',
      specs: [
        { k: 'Discovered', v: 'Oct 2017 (Pan-STARRS1)' },
        { k: 'Estimated size', v: '~100–400 m elongated' },
        { k: 'Perihelion speed', v: '87.7 km/s (315,700 km/h)' },
        { k: 'Mystery', v: 'Tiny non-gravitational push' }
      ],
      body: [
        'Every 7 to 8 hours, ʻOumuamua’s brightness swung by a factor of ten — showing an extreme pancake or cigar shape tumbling chaotically end over end. As it swung away past Earth, it accelerated slightly faster than sunlight alone predicted, likely from unseen outgassing of trapped hydrogen or nitrogen ice.',
        'It now races outward past Neptune’s orbit, destined to wander interstellar darkness for hundreds of millions of years before brushing another star.'
      ],
      callout: 'Followed two years later by icy comet 2I/Borisov, ʻOumuamua proved interstellar wanderers visit our backyard far more often than anyone guessed.'
    },
    {
      id: 'wasp-76b',
      group: 'extremes',
      title: 'On exoplanet WASP-76b, iron evaporates at noon and falls as molten rain at night',
      excerpt: 'Tidally locked to a blazing F-type star, its day side exceeds 2,400 °C — hot enough to split molecules into atoms and boil solid metal into sky-high vapor.',
      stat: '2,400 °C iron rain',
      lead: 'Forget water clouds: across WASP-76b’s terminator line, supersonic winds carry iron gas from blistering daylight into darkness where it condenses into glowing liquid metal droplets.',
      specs: [
        { k: 'Distance', v: '640 ly (Pisces)' },
        { k: 'Day-side temp', v: '> 2,400 °C (4,350 °F)' },
        { k: 'Year length', v: '1.81 Earth days' },
        { k: 'Signature', v: 'Neutral iron vapor (VLT)' }
      ],
      body: [
        'Using the Very Large Telescope’s ESPRESSO spectrograph, astronomers detected a sharp iron vapor signal exclusively on the planet’s evening terminator — completely missing on the cooler morning side.',
        'That asymmetry reveals violent global wind jets hauling vaporized metal toward the night hemisphere, where droplets fall straight into an atmosphere hotter than any blast furnace on Earth.'
      ]
    },
    {
      id: 'hd-189733b',
      group: 'extremes',
      title: 'HD 189733 b looks serene cobalt blue — while howling sideways storms of glass',
      excerpt: 'From afar this hot Jupiter resembles a calm deep-ocean marble, yet its atmosphere shreds silicate grains into horizontal glass blades driven at seven times the speed of sound.',
      stat: '8,700 km/h glass winds',
      lead: 'The planet’s striking blue hue does not come from water oceans — it comes from high-altitude haze of heated silicate particles scattering blue starlight.',
      specs: [
        { k: 'Distance', v: '64.5 ly (Vulpecula)' },
        { k: 'Wind speed', v: '~8,700 km/h (~Mach 7)' },
        { k: 'Temperature', v: '~1,000 °C' },
        { k: 'Rain composition', v: 'Molten silicate glass' }
      ],
      body: [
        'Orbiting thirty times closer to its host star than Earth orbits the Sun, HD 189733 b endures relentless uneven heating between its sunlit and night faces.',
        'Thermal winds tear across the equator faster than two kilometers per second, flinging condensing drops of glass horizontally like an endless planetary sandblaster.'
      ]
    },
    {
      id: 'cancri-55e',
      group: 'interiors',
      title: 'Super-Earth 55 Cancri e may hide a scorching mantle rich in high-pressure diamond',
      excerpt: 'Eight times heavier than Earth and hugging its star in an 18-hour year, this lava world could trap a global magma ocean above crystalline carbon layers.',
      stat: '18-hour year · Lava ocean',
      lead: 'James Webb infrared data revealed hints of a volatile carbon-rich atmosphere actively replenishing above a hemisphere-wide sea of molten rock.',
      specs: [
        { k: 'Distance', v: '41 ly (Cancer)' },
        { k: 'Mass', v: '8.0 Earth masses' },
        { k: 'Day-side temp', v: '~2,400 °C magma sea' },
        { k: 'Atmosphere clue', v: 'CO / CO₂ outgassing (JWST)' }
      ],
      body: [
        'Early carbon-ratio models suggested up to a third of 55 Cancri e’s mass could compress into solid diamond deep beneath a crust of graphite and lava.',
        'Even if refined measurements lower its total carbon share, JWST confirmed its atmosphere is unexpectedly thick — bubbling upward fresh gas directly out of its churning planetary magma ocean.'
      ]
    },
    {
      id: 'pillars-of-creation',
      group: 'universe',
      title: 'The Pillars of Creation are towering gas nurseries five light-years tall',
      excerpt: 'Sculpted inside the Eagle Nebula by harsh ultraviolet radiation from newborn O-type stars, these dusty fingers forge fresh solar systems in real time.',
      stat: '5 light-years tall',
      lead: 'Our entire Solar System out past Pluto fits inside a tiny knot glowing at the tip of just one of these cosmic spires.',
      specs: [
        { k: 'Location', v: 'Eagle Nebula (M16)' },
        { k: 'Distance', v: '6,500–7,000 light-years' },
        { k: 'Tallest column', v: '~4–5 light-years' },
        { k: 'JWST view', v: 'Crimson protostar jets inside' }
      ],
      body: [
        'Dense hydrogen pockets resist erosion longer than surrounding haze, leaving jagged pillars pointing straight toward the hot young star cluster blasting them from above.',
        'When JWST pierced the dust in near-infrared light, hundreds of newborn ruby-red stars emerged from inside the columns — lighting the very gas walls slowly evaporating around them.'
      ]
    },
    {
      id: 'hoags-object',
      group: 'universe',
      title: 'Hoag’s Object is a nearly perfect blue ring of stars floating around an empty gap',
      excerpt: 'Almost zero spiral arms, almost zero bridge — just a glowing golden sphere of old stars suspended cleanly inside a giant detached halo of young blue suns.',
      stat: '121,000 ly outer ring',
      lead: 'Discovered by Arthur Hoag in 1950, this bizarre ring galaxy looks so eerily symmetric that astronomers even peer through the gap to see another ring galaxy far behind it.',
      specs: [
        { k: 'Distance', v: '613 million light-years' },
        { k: 'Ring diameter', v: '~121,000 light-years' },
        { k: 'Core stars', v: 'Old yellow spheroid' },
        { k: 'Formation puzzle', v: 'Likely grazing collision' }
      ],
      body: [
        'Only about 0.1% of known galaxies take on a clean ring geometry, and almost none rival Hoag’s Object for symmetry. A passing dwarf galaxy plunging cleanly through the disk billions of years ago may have sent out a circular shockwave of star formation.',
        'Look closely at the dark empty moat between core and ring in Hubble imagery and you can spot a second tiny distant ring galaxy shining straight through the gap.'
      ]
    },
    {
      id: 'bootes-void',
      group: 'universe',
      title: 'The Boötes Void spans 330 million light-years of astonishingly empty space',
      excerpt: 'Where average cosmic volume should pack roughly 2,000 galaxies, astronomers have found only ~60 isolated islands floating inside the “Great Nothing.”',
      stat: '330M ly empty sphere',
      lead: 'If the Milky Way sat at the dead center of the Boötes Void, we would not have discovered a single other galaxy until the 1960s.',
      specs: [
        { k: 'Diameter', v: '~330 million light-years' },
        { k: 'Distance', v: '~700 million light-years' },
        { k: 'Known galaxies', v: '~60 (vs ~2,000 expected)' },
        { k: 'Structure', v: 'Merged smaller cosmic voids' }
      ],
      body: [
        'Far from being a defect in the cosmos, colossal voids fill roughly 80% of the universe’s volume. Over billions of years, gravity drains sparse regions outward into dense galaxy filaments — merging modest pockets into jaw-dropping deserts.',
        'Astronomers think the Boötes Void formed like merging soap bubbles: smaller empty regions coalescing into one super-void spanning 0.27% of the observable universe’s width.'
      ]
    },
    {
      id: 'jades-gs-z14',
      group: 'universe',
      title: 'JADES-GS-z14-0 shines from just 290 million years after the Big Bang',
      excerpt: 'Spotted by James Webb far earlier and brighter than classic galaxy models predicted, this infant galaxy forces theorists to rethink how fast stars switch on.',
      stat: 'z = 14.32 · 290M yrs old',
      lead: 'The photons reaching JWST’s gold mirrors left this galaxy when the entire universe was only 2% of its current age.',
      specs: [
        { k: 'Redshift', v: 'z = 14.32 (record class)' },
        { k: 'Lookback age', v: '~290M yrs post-Big Bang' },
        { k: 'Present distance', v: '~33.8 billion light-years' },
        { k: 'Width', v: '1,600+ light-years' }
      ],
      body: [
        'Because expanding space stretched its ultraviolet glow nearly fifteenfold into mid-infrared wavelengths, only JWST’s cryogenic eyes could pull out both its crisp spectral signature and unexpected oxygen traces.',
        'Finding a galaxy hundreds of millions of Suns heavy so astonishingly early hints that nature ignites giant stars and seeds heavy elements far faster than anyone modeled.'
      ]
    },
    {
      id: 'laniakea',
      group: 'universe',
      title: 'Our Milky Way rides a vast gravity watershed called Laniakea',
      excerpt: 'Stretching 520 million light-years wide, this colossal supercluster funnels over 100,000 galaxies steadily inward toward the hidden Great Attractor.',
      stat: '520M ly · 100,000 galaxies',
      lead: 'Just like rain falling on either side of a mountain ridge flows to different oceans, galaxies inside Laniakea stream inward along branching rivers of gravity.',
      specs: [
        { k: 'Name meaning', v: '“Immeasurable heaven” (Hawaiian)' },
        { k: 'Span', v: '520 million light-years' },
        { k: 'Total mass', v: '~10¹⁷ Suns' },
        { k: 'Destination', v: 'Great Attractor basin' }
      ],
      body: [
        'Mapped in 2014 by tracking peculiar velocities of 8,000 nearby galaxies, Laniakea revealed Earth’s full cosmic address: Solar System, Orion Arm, Milky Way, Local Group, Virgo edge, Laniakea Supercluster.',
        'Because dark energy pulls faster than gravity binds at these scales, Laniakea isn’t permanently locked together — over tens of billions of years, cosmic expansion will gently pull its riverbanks apart.'
      ]
    },
    {
      id: 'tabbys-star',
      group: 'extremes',
      title: 'Tabby’s Star randomly dims by up to 22% — far more than any known planet',
      excerpt: 'When Jupiter crosses in front of our Sun, light drops by 1%. KIC 8462852 plunges irregularly by more than a fifth, sparking decades of detective work.',
      stat: '22% irregular light dips',
      lead: 'Discovered by citizen scientists scanning Kepler data, Tabby’s Star briefly ignited wild headlines about alien Dyson swarms before dust clues stepped in.',
      specs: [
        { k: 'Distance', v: '1,470 ly (Cygnus)' },
        { k: 'Star type', v: 'F-type (1.4× Sun mass)' },
        { k: 'Deepest dip', v: '22% brightness drop' },
        { k: 'Leading cause', v: 'Uneven fine dust clouds' }
      ],
      body: [
        'Follow-up observations showed blue wavelengths dimmed noticeably more than infrared light — the classic fingerprint of microscopic translucent dust grains rather than an opaque solid megastructure.',
        'Yet where so much erratic dust keeps coming from — shattered exocomets, a torn moon, or an unstable ring — remains an active astrophysical puzzle.'
      ]
    },
    {
      id: 'psr-j1748',
      group: 'extremes',
      title: 'The fastest-spinning known pulsar rotates 716 times every single second',
      excerpt: 'Imagine a sphere of pure neutrons heavier than the Sun squeezed to the size of a city, spinning faster than a kitchen blender’s blades.',
      stat: '716 Hz (43,000 RPM)',
      lead: 'At PSR J1748-2446ad’s equator, solid neutron crust races past at nearly 24% the speed of light — held together solely by ferocious gravity.',
      specs: [
        { k: 'Spin rate', v: '716 rotations/sec' },
        { k: 'Equatorial speed', v: '~70,000 km/s (0.24 c)' },
        { k: 'Location', v: 'Terzan 5 globular cluster' },
        { k: 'Radius limit', v: '< 16 km wide' }
      ],
      body: [
        'Millisecond pulsars earn their breakneck spin by siphoning swirling gas off a companion star like a cosmic waterwheel, whipping their rotation up to hundreds of hertz.',
        'Physicists watch PSR J1748-2446ad closely because spinning much faster than ~1,000 Hz would rip even ultra-dense neutron matter straight apart under centrifugal stress.'
      ]
    },
    {
      id: 'm82-starburst',
      group: 'universe',
      title: 'The Cigar Galaxy M82 blasts out stars ten times faster than our Milky Way',
      excerpt: 'A tidal encounter with neighboring spiral M81 triggered a furious starburst core, driving supersonic crimson hydrogen fountains thousands of light-years above its disk.',
      stat: '10× Milky Way starbirth',
      lead: 'Inside M82’s crowded heart, massive blue suns are born and detonate as supernovae so rapidly that their overlapping shockwaves blow entire winds of glowing gas straight out of the galaxy.',
      specs: [
        { k: 'Distance', v: '12 million light-years' },
        { k: 'Plume reach', v: '~20,000 light-years tall' },
        { k: 'Wind speed', v: 'Millions of km/h' },
        { k: 'Companion', v: 'Triggered by M81 gravity' }
      ],
      body: [
        'JWST revealed sharp emerald and ember filaments curving upward like vertical chimneys — tracing heavy carbon dust lifted out of the starburst core and seeded into intergalactic space.',
        'That recycling helps enrich future generations of planets far beyond the galaxy where the atoms were first forged.'
      ]
    },
    {
      id: 'hercules-wall',
      group: 'universe',
      title: 'The Hercules–Corona Borealis Great Wall stretches 10 billion light-years',
      excerpt: 'Mapped by clustering gamma-ray bursts across the sky, this controversial super-filament spans more than a tenth of the entire observable universe.',
      stat: '~10 billion light-years',
      lead: 'Classic cosmological models predict nothing should look non-uniform wider than 1.2 billion light-years — making this titanic wall a thrilling stress test of the Cosmological Principle.',
      specs: [
        { k: 'Estimated span', v: '~10 billion light-years' },
        { k: 'Light travel', v: '~10 billion years' },
        { k: 'Mapped via', v: 'Gamma-ray burst density' },
        { k: 'Status', v: 'Debated statistical giant' }
      ],
      body: [
        'Because gamma-ray bursts herald the collapse of extreme stars inside distant galaxies, unusual concentrations of bursts can expose hidden dense filaments billions of light-years away.',
        'Whether future all-sky surveys confirm it as a single bound filament or a lucky line-of-sight alignment, it remains the largest structure ever proposed in astronomy.'
      ]
    },
    {
      id: 'cmb-cold-spot',
      group: 'whiteholes',
      title: 'A giant mysterious Cold Spot chills the ancient afterglow of the Big Bang',
      excerpt: 'The cosmic microwave background is almost impossibly smooth — except for one eerie patch spanning 1.8 billion light-years that runs noticeably colder than average.',
      stat: '70 µK colder · 1.8B ly wide',
      lead: 'Spotted by WMAP and confirmed by Planck, this faint cosmic bruise sits right in the oldest light humans can ever photograph.',
      specs: [
        { k: 'Temp anomaly', v: '−70 microkelvin below mean' },
        { k: 'Apparent width', v: '~10° on the sky' },
        { k: 'Top explanation', v: 'Rare primordial fluctuation' },
        { k: 'Wild hypothesis', v: 'Supervoid / parallel bump' }
      ],
      body: [
        'Photons crossing a giant foreground supervoid lose a whisper of energy as expanding space stretches the void beneath them — explaining part of the chill, though not quite all of it.',
        'Most cosmologists favor an unusually rare random dip baked directly into quantum inflation, while bolder theorists keep checking whether exotic early-universe physics left its subtle thumbprint behind.'
      ]
    },
    {
      id: 'voyager-heliopause',
      group: 'solar',
      title: 'Voyager 1 crossed the Sun’s magnetic shoreline and still whispers home',
      excerpt: 'Over 24 billion kilometers away, a 1977 spacecraft powered by plutonium runs on less memory than a modern key fob — yet takes nearly a full day for radio light to reach Earth.',
      stat: '24.9B km · 23 hr light lag',
      lead: 'In 2012 Voyager 1’s plasma sensors felt the solar wind drop sharply while interstellar cosmic rays surged — marking humanity’s first crossing beyond the heliopause.',
      specs: [
        { k: 'Launched', v: 'September 5, 1977' },
        { k: 'Distance', v: '> 166 AU (~25 billion km)' },
        { k: 'One-way light', v: '~23 hours' },
        { k: 'Transmitter power', v: '23 watts (fridge bulb!)' }
      ],
      body: [
        'Even though Voyager 1 left the Solar System’s plasma bubble, it hasn’t left the Sun’s gravity — it will spend roughly 300 years simply reaching the inner edge of the Oort Cloud, and 30,000 years crossing to the far side.',
        'Carrying the Golden Record etched with Earth sounds and greetings, it remains our farthest silent emissary sailing into galactic space.'
      ],
      callout: 'NASA engineers still patch Voyager 1 across a nearly two-day round-trip conversation using 69 kilobytes of vintage onboard memory.'
    }
  ],

  // ===================== EXPLODED VIEW PLANETS (6) =====================
  planets: [
    {
      id: 'earth',
      name: 'Earth',
      subtitle: 'Silicate mantle over a dual-state iron dynamo core',
      radiusKm: '6,371 km',
      mass: '5.97 × 10²⁴ kg',
      layers: [
        {
          name: 'Atmosphere & clouds',
          comp: '78% nitrogen, 21% oxygen, water vapor & trace argon shield.',
          depth: '0–100 km',
          temp: '−85 to 50 °C',
          color: '#7da7c4',
          radiusFrac: 1.0,
          thickness: 0.08
        },
        {
          name: 'Oceanic & continental crust',
          comp: 'Brittle granite & basalt plates floating over molten rock.',
          depth: '5–70 km',
          temp: '15–900 °C',
          color: '#4e6f63',
          radiusFrac: 0.90,
          thickness: 0.12
        },
        {
          name: 'Upper & lower mantle',
          comp: 'Dense magnesium-iron silicate rock churning in slow convection.',
          depth: '70–2,890 km',
          temp: '1,000–3,700 °C',
          color: '#b85d38',
          radiusFrac: 0.78,
          thickness: 0.24
        },
        {
          name: 'Liquid outer core',
          comp: 'Swirling molten iron & nickel generating our magnetic field.',
          depth: '2,890–5,150 km',
          temp: '4,400–5,500 °C',
          color: '#e08b3e',
          radiusFrac: 0.54,
          thickness: 0.22
        },
        {
          name: 'Solid inner core',
          comp: 'Crystalline iron-nickel alloy kept solid by 3.6M atm pressure.',
          depth: '5,150–6,371 km',
          temp: '~5,400 °C',
          color: '#f5d287',
          radiusFrac: 0.30,
          thickness: 0.26
        }
      ]
    },
    {
      id: 'jupiter',
      name: 'Jupiter',
      subtitle: 'Vast oceans of liquid metallic hydrogen under banded clouds',
      radiusKm: '69,911 km',
      mass: '1.90 × 10²⁷ kg',
      layers: [
        {
          name: 'Ammonia cloud deck',
          comp: 'Swirling ammonia & ammonium hydrosulfide storm bands.',
          depth: '0–1,000 km',
          temp: '−145 to 200 °C',
          color: '#c9a27e',
          radiusFrac: 1.0,
          thickness: 0.10
        },
        {
          name: 'Molecular hydrogen',
          comp: 'Clear gas smoothly compressing into dense supercritical fluid.',
          depth: '1,000–20,000 km',
          temp: '200–6,000 °C',
          color: '#9e7f63',
          radiusFrac: 0.88,
          thickness: 0.22
        },
        {
          name: 'Metallic hydrogen ocean',
          comp: 'Conductive liquid hydrogen driving the strongest planetary magnet.',
          depth: '20,000–55,000 km',
          temp: '10,000–20,000 °C',
          color: '#6e7f91',
          radiusFrac: 0.68,
          thickness: 0.28
        },
        {
          name: 'Dilute rocky-ice core',
          comp: 'Fuzzy mixture of heavy metals, silicates & metallic hydrogen.',
          depth: '55,000–69,911 km',
          temp: '~24,000 °C',
          color: '#d9c6a3',
          radiusFrac: 0.36,
          thickness: 0.24
        }
      ]
    },
    {
      id: 'saturn',
      name: 'Saturn',
      subtitle: 'Low-density gas giant (less dense than liquid water)',
      radiusKm: '58,232 km',
      mass: '5.68 × 10²⁶ kg',
      layers: [
        {
          name: 'Golden haze & clouds',
          comp: 'Upper ammonia ice haze and high-altitude pale sulfur bands.',
          depth: '0–1,200 km',
          temp: '−178 °C',
          color: '#d4be8f',
          radiusFrac: 1.0,
          thickness: 0.10
        },
        {
          name: 'Liquid molecular hydrogen',
          comp: 'Thick envelope of hydrogen and settling helium raindrops.',
          depth: '1,200–30,000 km',
          temp: '100–6,000 °C',
          color: '#b0996e',
          radiusFrac: 0.88,
          thickness: 0.24
        },
        {
          name: 'Liquid metallic hydrogen',
          comp: 'Pressure-ionized fluid shielding the dense inner core.',
          depth: '30,000–45,000 km',
          temp: '6,000–11,700 °C',
          color: '#737d8c',
          radiusFrac: 0.64,
          thickness: 0.24
        },
        {
          name: 'Diffuse silicate-ice core',
          comp: 'About 15–20 Earth masses of iron, rock & high-pressure ice.',
          depth: '45,000–58,232 km',
          temp: '~11,700 °C',
          color: '#e0a458',
          radiusFrac: 0.38,
          thickness: 0.24
        }
      ]
    },
    {
      id: 'neptune',
      name: 'Neptune',
      subtitle: 'Superionic water-ammonia mantle where diamond rain falls',
      radiusKm: '24,622 km',
      mass: '1.02 × 10²⁶ kg',
      layers: [
        {
          name: 'Methane cloud decks',
          comp: 'Hydrogen, helium & methane absorbing red light for azure blue.',
          depth: '0–3,000 km',
          temp: '−214 °C',
          color: '#4e7ca8',
          radiusFrac: 1.0,
          thickness: 0.11
        },
        {
          name: 'Superionic ice mantle',
          comp: 'Pressurized hot water, ammonia & methane hosting diamond rain.',
          depth: '3,000–17,500 km',
          temp: '2,000–5,000 °C',
          color: '#34587a',
          radiusFrac: 0.84,
          thickness: 0.30
        },
        {
          name: 'Silicate & nickel-iron core',
          comp: 'Solid dense rock core ~1.2× Earth mass driving internal heat.',
          depth: '17,500–24,622 km',
          temp: '~5,400 °C',
          color: '#b8aa98',
          radiusFrac: 0.48,
          thickness: 0.28
        }
      ]
    },
    {
      id: 'mars',
      name: 'Mars',
      subtitle: 'Rust-red basalt crust over a quiet molten iron-sulfur core',
      radiusKm: '3,389 km',
      mass: '6.42 × 10²³ kg',
      layers: [
        {
          name: 'Thin CO₂ atmosphere',
          comp: '95% carbon dioxide, less than 1% of Earth’s surface pressure.',
          depth: '0–80 km',
          temp: '−140 to 20 °C',
          color: '#9c7864',
          radiusFrac: 1.0,
          thickness: 0.08
        },
        {
          name: 'Iron-oxide basalt crust',
          comp: 'Thick immobile single-plate crust stained red by rust dust.',
          depth: '0–50 km',
          temp: '−60 to 400 °C',
          color: '#b85c3a',
          radiusFrac: 0.90,
          thickness: 0.16
        },
        {
          name: 'Silicate mantle',
          comp: 'Dormant dense rock once feeding colossal Olympus Mons plumes.',
          depth: '50–1,560 km',
          temp: '400–1,800 °C',
          color: '#8c4430',
          radiusFrac: 0.72,
          thickness: 0.26
        },
        {
          name: 'Liquid iron-sulfur core',
          comp: 'Lighter sulfur-enriched molten core confirmed by InSight quakes.',
          depth: '1,560–3,389 km',
          temp: '~2,000 °C',
          color: '#e0a458',
          radiusFrac: 0.46,
          thickness: 0.30
        }
      ]
    },
    {
      id: 'sun',
      name: 'The Sun',
      subtitle: 'A gravity-balanced fusion reactor holding 99.86% of Solar System mass',
      radiusKm: '696,340 km',
      mass: '1.99 × 10³⁰ kg',
      layers: [
        {
          name: 'Photosphere',
          comp: 'Visible bubbling plasma surface where sunlight escapes into space.',
          depth: 'Surface (~500 km)',
          temp: '5,500 °C',
          color: '#f2c980',
          radiusFrac: 1.0,
          thickness: 0.09
        },
        {
          name: 'Convective zone',
          comp: 'Boiling plasma currents carrying energy outward across 200,000 km.',
          depth: '0–200,000 km',
          temp: '5,500–2M °C',
          color: '#e08b3e',
          radiusFrac: 0.88,
          thickness: 0.22
        },
        {
          name: 'Radiative zone',
          comp: 'Photons bounce for 100,000+ years navigating ultra-dense plasma.',
          depth: '200,000–520,000 km',
          temp: '2M–7M °C',
          color: '#c95e2c',
          radiusFrac: 0.66,
          thickness: 0.26
        },
        {
          name: 'Thermonuclear core',
          comp: 'Fuses 600 million tons of hydrogen into helium every single second.',
          depth: '520,000–696,340 km',
          temp: '15,000,000 °C',
          color: '#fff4d4',
          radiusFrac: 0.36,
          thickness: 0.28
        }
      ]
    }
  ],

  // ===================== BLUEPRINT PLATES (4) =====================
  blueprints: [
    {
      id: 'bh',
      label: 'Event horizon',
      caption: 'Kerr rotating black hole geometry: Rs = 2GM/c² · Photon ring sits at 1.5 Rs.'
    },
    {
      id: 'saturn',
      label: 'Saturn ring plane',
      caption: 'Cassini division orbital resonance · Roche limit defines icy ring survival zone.'
    },
    {
      id: 'whitehole',
      label: 'Penrose bridge',
      caption: 'Maximally extended Schwarzschild diagram linking Black Hole (II) and White Hole (IV).'
    },
    {
      id: 'pulsar',
      label: 'Magnetar field',
      caption: 'Misaligned magnetic dipole axis sweeps twin relativistic radiation beams across space.'
    }
  ],

  // ===================== TRUE-SCALE BLACK HOLES (7) =====================
  // Diameters in AU (1 AU ≈ 149.6M km). Neptune orbit diameter ≈ 60 AU!
  blackholes: [
    {
      id: 'sun',
      name: 'The Sun',
      massLabel: '1 M☉',
      diameterAu: 0.0093,
      diameterLabel: '1.39 million km',
      note: 'Our host star — shrinks to a single speck compared to supermassive horizons.'
    },
    {
      id: 'sgr-a',
      name: 'Sagittarius A*',
      massLabel: '4.3 million M☉',
      diameterAu: 0.17,
      diameterLabel: '25.4 million km',
      note: 'The Milky Way’s central horizon fits comfortably inside Mercury’s orbit.'
    },
    {
      id: 'neptune',
      name: 'Neptune orbit',
      massLabel: 'Solar System ref.',
      diameterAu: 60.1,
      diameterLabel: '9.0 billion km',
      note: 'The entire planetary Solar System from Neptune to Neptune across.'
    },
    {
      id: 'm87',
      name: 'M87*',
      massLabel: '6.5 billion M☉',
      diameterAu: 256,
      diameterLabel: '38.3 billion km',
      note: 'Over four times wider than Neptune’s orbit — photographed directly in 2019.'
    },
    {
      id: 'holmberg',
      name: 'Holmberg 15A',
      massLabel: '40 billion M☉',
      diameterAu: 1580,
      diameterLabel: '236 billion km',
      note: 'Twenty-six times wider than Neptune’s orbit — carved a void in Abell 85.'
    },
    {
      id: 'ton618',
      name: 'TON 618',
      massLabel: '66 billion M☉',
      diameterAu: 2600,
      diameterLabel: '389 billion km',
      note: 'A blazing quasar whose horizon wraps forty-three Neptune orbits across.'
    },
    {
      id: 'phoenix',
      name: 'Phoenix A',
      massLabel: '~100 billion M☉',
      diameterAu: 3940,
      diameterLabel: '590 billion km',
      note: 'Light takes nearly three full weeks to cross from one edge to the other.'
    }
  ]
};
