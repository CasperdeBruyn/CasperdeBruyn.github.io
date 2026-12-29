// === CASPER DE BRUYN — INTERACTIVE PORTFOLIO ENGINE ===
const PROJECT_DOSSIERS = {
  "diy-royal-system": {
    title: "DIY Royal System Wall Unit",
    tag: "// IN PROGRESS — FURNITURE DESIGN",
    sections: [
      {
        heading: "The Project",
        body: "Inspired by Poul Cadovius' iconic 1948 Royal System, I am designing and fabricating a custom modular mid-century modern wall unit and floating bench."
      },
      {
        heading: "Build & Engineering",
        body: "Built from 18mm birch and falcata multiplex with precision angled cuts, internal structural framing, and concealed French cleat wall mounts, this project bridges parametric digital planning with hands-on woodworking."
      }
    ],
    images: ["assets/images/site_header_logo-01.jpg"]
  },
  "linux-ai-homelab": {
    title: "Linux AI Homelab & Agent Team",
    tag: "// ACTIVE SYSTEM — AI HOMELAB",
    sections: [
      {
        heading: "The System",
        body: "My self-hosted Ubuntu Linux server in Delft acts as the neural backbone for both my smart home and personal development workflow."
      },
      {
        heading: "Architecture",
        body: "It runs OmniRoute on port :20128 to route prompts across multiple LLMs, Home Assistant for climate and Shelly ventilation automation, AdGuard DNS sinkholing, a custom Flask dashboard, and my Discord AI assistant."
      }
    ],
    images: ["assets/images/site_header_logo-01.jpg"]
  },
  "vr-learning-lab": {
    title: "Internship: VR Learning Lab",
    tag: "// XR & SPATIAL DESIGN",
    sections: [
      {
        heading: "The Internship",
        body: "During my internship at VR Learning Lab, I designed, prototyped, and user-tested immersive Virtual Reality learning experiences."
      },
      {
        heading: "Focus",
        body: "Focusing on intuitive spatial interaction, physical comfort in VR, and visual storytelling, I translated educational challenges into engaging 3D environments."
      }
    ],
    images: ["assets/images/site_header_logo-01.jpg"]
  },
  "generation-plastic-soup": {
    title: "Generation Plastic Soup",
    tag: "// 2025 — GAME JAM",
    sections: [
      {
        heading: "The Project",
        body: "During a Game Jam organized by EPIC-WE, Beeld & Geluid, HvA, and Dropstuff.nl, our team created a game to raise awareness about EU values, centered around the theme of rising sea levels."
      },
      {
        heading: "My Role",
        body: "I was responsible for designing the game pieces and playing cards, while the core concept and user interface were developed collaboratively as a team."
      },
      {
        heading: "The Game Idea",
        body: "It's a battle between the old and the new generation: profit versus a cleaner ocean. The older generation focuses on financial gain, driving further pollution of the waters, while the new generation fights to clean up the ocean for a better future.\n\nWho will win this battle—and can we still change the future? Check out the game for yourself on our itch.io page below."
      }
    ],
    links: [
      { label: "PLAY ON ITCH.IO ↗", url: "https://maartengroen.itch.io/hil-gj4-team-2" }
    ],
    images: [
      "assets/images/generation-plastic-soup_01_hero.jpg",
      "assets/images/generation-plastic-soup_02_item02.jpg",
      "assets/images/generation-plastic-soup_03_item03.jpg",
      "assets/images/generation-plastic-soup_04_item04.jpg",
      "assets/images/generation-plastic-soup_05_item05.jpg",
      "assets/images/generation-plastic-soup_06_item06.jpg",
      "assets/images/generation-plastic-soup_07_item07.jpg",
      "assets/images/generation-plastic-soup_08_item08.jpg"
    ]
  },
  "zeefdrukken": {
    title: "Street Fresh",
    tag: "// CONCEPT — 2023–2024",
    sections: [
      {
        heading: "The Project",
        body: "During a project week, our team was tasked with building a concept for a brand-new startup business from the ground up."
      },
      {
        heading: "My Role",
        body: "My role combined physical crafting with strategic design: I screen-printed the physical T-shirts, created the graphic design for one of the shirts, and helped shape the overall business model."
      },
      {
        heading: "The Concept",
        body: "We developed a subscription service for uniquely designed T-shirts. Every month, a new exclusive design is presented to subscribers before a single shirt is printed.\n\nCustomers always have the freedom to opt in for that month's drop or skip it. Through this on-demand, user-choice model, Street Fresh actively combats overproduction and eliminates dead stock."
      }
    ],
    images: [
      "assets/images/zeefdrukken_01_hero.jpg",
      "assets/images/zeefdrukken_02_item02.jpg",
      "assets/images/zeefdrukken_03_item03.jpg",
      "assets/images/zeefdrukken_04_item04.jpg",
      "assets/images/zeefdrukken_05_item05.jpg",
      "assets/images/zeefdrukken_06_item06.jpg",
      "assets/images/zeefdrukken_07_item07.jpg",
      "assets/images/zeefdrukken_08_item08.jpg",
      "assets/images/zeefdrukken_09_item09.jpg",
      "assets/images/zeefdrukken_10_item10.jpg",
      "assets/images/zeefdrukken_11_item11.jpg",
      "assets/images/zeefdrukken_12_item12.jpg"
    ]
  },
  "samen-spelen": {
    title: "Samen Spelen",
    tag: "// CONCEPT — 2023–2024",
    sections: [
      {
        heading: "The Project",
        body: "For the organization \"Samen Spelen\" (Playing Together), our team designed a braille-based concept game for use in public playgrounds."
      },
      {
        heading: "My Role",
        body: "I was responsible for designing the physical game pieces and game board, researching braille typography, and shaping the overall user interaction."
      },
      {
        heading: "The Concept",
        body: "Our main challenge was to spark conversations between parents at the playground and raise awareness that the space is fully accessible for children with disabilities.\n\nOur solution is an interactive braille game: children learn a new skill in a playful, informative way while naturally involving their parents—creating an organic icebreaker that makes it easier for parents to connect and start talking."
      }
    ],
    images: [
      "assets/images/samen-spelen_01_hero.jpg",
      "assets/images/samen-spelen_02_item02.jpg",
      "assets/images/samen-spelen_03_item03.jpg",
      "assets/images/samen-spelen_04_item04.jpg"
    ]
  },
  "grijpmachine": {
    title: "Grijpmachine (Lucky Grapple)",
    tag: "// DIY — 2023–2024",
    sections: [
      {
        heading: "The Project",
        body: "For a DIY school project, I designed and built a fully functional physical claw machine—the \"Lucky Grapple\"—to distribute bags of chips during a school exhibition."
      },
      {
        heading: "My Role",
        body: "I handled the complete physical construction of the installation: woodworking for the arcade cabinet, designing and cutting the mechanical parts for the claw, and engineering a custom control system using syringes to operate the machine's movements."
      },
      {
        heading: "The Concept",
        body: "The goal was to transform an ordinary task—handing out snacks at an expo—into a playful, engaging experience. Instead of simply being handed a bag of chips, visitors operated the custom syringe controls to play the game and grab their own snack.\n\nThis installation reflects my passion for Immersive Design: uniting hands-on physical craftsmanship with interactive user experiences."
      }
    ],
    images: [
      "assets/images/grijpmachine_01_hero.jpg",
      "assets/images/grijpmachine_02_item02.jpg",
      "assets/images/grijpmachine_03_item03.jpg",
      "assets/images/grijpmachine_04_item04.jpg",
      "assets/images/grijpmachine_05_item05.jpg",
      "assets/images/grijpmachine_06_item06.jpg",
      "assets/images/grijpmachine_07_item07.jpg",
      "assets/images/grijpmachine_08_item08.jpg",
      "assets/images/grijpmachine_09_item09.jpg",
      "assets/images/grijpmachine_10_item10.jpg",
      "assets/images/grijpmachine_11_item11.jpg",
      "assets/images/grijpmachine_12_item12.jpg",
      "assets/images/grijpmachine_13_item13.jpg",
      "assets/images/grijpmachine_14_item14.jpg",
      "assets/images/grijpmachine_15_item15.jpg",
      "assets/images/grijpmachine_16_item16.jpg",
      "assets/images/grijpmachine_17_item17.jpg",
      "assets/images/grijpmachine_18_item18.jpg"
    ]
  },
  "kodak": {
    title: "Kodak",
    tag: "// CONCEPT — 2023–2024",
    sections: [
      {
        heading: "The Project",
        body: "For a school assignment, I was tasked with creating a conceptual rebranding campaign for an iconic brand—and chose to focus on Kodak."
      },
      {
        heading: "My Role",
        body: "I was responsible for the complete visual and conceptual direction of the campaign, including designing the posters, developing the retro-inspired visual identity, and writing the core slogans."
      },
      {
        heading: "The Concept",
        body: "The core message is clear: shoot more analog and rely less on smartphones. In a world where people experience life through a screen, this concept encourages putting digital devices away.\n\nThrough bold retro typography and contrasting illustrations—the classic analog camera versus the smartphone—the posters promote a \"Screenfree\" lifestyle: a call to embrace the tangible experience of analog photography and truly live in the moment."
      }
    ],
    images: [
      "assets/images/kodak_01_hero.jpg",
      "assets/images/kodak_02_item02.jpg",
      "assets/images/kodak_03_item03.jpg",
      "assets/images/kodak_04_item04.jpg",
      "assets/images/kodak_05_item05.jpg",
      "assets/images/kodak_06_item06.jpg",
      "assets/images/kodak_07_item07.jpg",
      "assets/images/kodak_08_item08.jpg"
    ]
  },
  "bomby-bird": {
    title: "Bomby Bird",
    tag: "// CODING & DESIGN — 2023–2024",
    sections: [
      {
        heading: "The Project",
        body: "To get familiar with the world of coding, I created my own spin on the classic game Flappy Bird, which I named \"Bomby Bird.\""
      },
      {
        heading: "My Role",
        body: "For this personal learning project, I both wrote the code to understand the fundamentals of game mechanics and designed the custom digital illustrations and character models."
      },
      {
        heading: "The Concept",
        body: "The primary goal was educational—stepping out of my comfort zone to learn programming. Rather than settling for placeholder art, I gave the game its own visual identity with custom 2D and 3D illustrations of the main character: a flying bomb that might look familiar to retro gaming fans.\n\nEven though the original game files have been lost to time, these visual assets remain a great snapshot of my first steps into coding and game design."
      }
    ],
    images: [
      "assets/images/bomby-bird_01_hero.jpg",
      "assets/images/bomby-bird_02_item02.jpg",
      "assets/images/bomby-bird_03_item03.jpg",
      "assets/images/bomby-bird_04_item04.jpg",
      "assets/images/bomby-bird_05_item05.jpg",
      "assets/images/bomby-bird_06_item06.jpg",
      "assets/images/bomby-bird_07_item07.jpg"
    ]
  },
  "picknicken-met-sophie": {
    title: "Picknicken met Sophie",
    tag: "// CONCEPT — 2023–2024",
    sections: [
      {
        heading: "The Project",
        body: "For a school project commissioned by a real client, our team developed a visual concept and physical mockup for a cookbook titled \"Picknicken met Sophie\" (Picnicking with Sophie)."
      },
      {
        heading: "My Role",
        body: "My work spanned both the conceptual and physical phases: I explored and developed the initial concepts for the line-art illustrations and took the lead in crafting the final physical mockup of the book to present to the client."
      },
      {
        heading: "The Concept",
        body: "The client wanted a clear vision of the book's layout and illustration style before moving into full production.\n\nWe created a playful, approachable design with custom hand-drawn line-art and clean, readable typography. By crafting a physical cookbook mockup instead of presenting digital files alone, we gave the client a tangible feel for how ingredients, instructions, and illustrations come together on the page."
      }
    ],
    images: [
      "assets/images/picknicken-met-sophie_01_hero.jpg",
      "assets/images/picknicken-met-sophie_02_item02.jpg",
      "assets/images/picknicken-met-sophie_03_item03.jpg"
    ]
  },
  "osrs-kerstposter": {
    title: "OSRS Kerst",
    tag: "// A TOUCH OF OLDSCHOOL CHRISTMAS",
    sections: [
      {
        heading: "The Project",
        body: "A festive, custom-designed Christmas poster created to celebrate the holidays with my Old School RuneScape (OSRS) gaming clan."
      },
      {
        heading: "My Role",
        body: "I was fully responsible for the visual design and composition: recreating the nostalgic low-poly aesthetic, building the wintery scenes, and designing the final layout for our community announcements."
      },
      {
        heading: "The Concept",
        body: "Managing a gaming community of over 500 members is all about bringing people together, and I wanted to create something special for the holiday season. The goal was promotional art that captured the iconic retro style of OSRS with a cozy festive twist.\n\nPlayful details—like the classic ducks wearing Santa hats in a winter landscape—added extra immersion and holiday spirit to our digital space, showing how I love using design to engage and entertain online communities."
      }
    ],
    images: [
      "assets/images/osrs-kerstposter_01_hero.jpg",
      "assets/images/osrs-kerstposter_02_item02.jpg",
      "assets/images/osrs-kerstposter_03_item03.jpg",
      "assets/images/osrs-kerstposter_04_item04.jpg"
    ]
  },
  "de-grinch-sloopt-de-kerstboom": {
    title: "De Grinch sloopt de kerstboom",
    tag: "// IT'S ALL A GAME — 1-WEEK PROTOTYPE",
    sections: [
      {
        heading: "The Project",
        body: "To kick off the holiday season, our team was challenged to conceptualize, build, and playtest a fully playable tabletop game prototype in just a single week."
      },
      {
        heading: "My Role",
        body: "During this rapid prototyping sprint, I focused heavily on hands-on creation—crafting the DIY catapults and physical Christmas tree, and laying out the rule sheets and scorecards."
      },
      {
        heading: "The Concept",
        body: "Inspired by the mechanics of \"Penguin Panic!\", we built a chaotic, interactive tabletop game: \"De Grinch sloopt de kerstboom\" (The Grinch Destroys the Christmas Tree).\n\nIn one week we built the complete experience from scratch: a tiered 3D Christmas tree, DIY popsicle-stick catapults, custom packaging, rule sheets, and scorecards. Players launch projectiles at the tree, and the ultimate loser has to wear a physical Grinch mask. The highlight was immediate playtesting—watching people gather around the table laughing proved that a strong, playful concept doesn't need months of polish to bring people together."
      }
    ],
    images: [
      "assets/images/de-grinch-sloopt-de-kerstboom_01_hero.jpg",
      "assets/images/de-grinch-sloopt-de-kerstboom_02_item02.jpg",
      "assets/images/de-grinch-sloopt-de-kerstboom_03_item03.jpg",
      "assets/images/de-grinch-sloopt-de-kerstboom_04_item04.jpg",
      "assets/images/de-grinch-sloopt-de-kerstboom_05_item05.jpg",
      "assets/images/de-grinch-sloopt-de-kerstboom_06_item06.jpg",
      "assets/images/de-grinch-sloopt-de-kerstboom_07_item07.jpg"
    ]
  },
  "vechtclub-xl": {
    title: "Vechtclub XL",
    tag: "// CONCEPT — 2023–2024",
    sections: [
      {
        heading: "The Project",
        body: "Commissioned by Vechtclub XL, our team developed a concept to bring their community of creative entrepreneurs closer together."
      },
      {
        heading: "My Role",
        body: "I conducted the initial user research, designed the user interface (UI) for the interactive floorplan, and helped conceptualize the community solutions."
      },
      {
        heading: "The Concept",
        body: "Talking directly with tenants revealed two clear insights: people barely knew who else worked in the building, and standard networking events didn't appeal to them.\n\nTo solve the visibility problem, we designed a clickable interactive digital floorplan where tenants and visitors can search, navigate, and discover who is located where. Alongside the digital screen, we advised Vechtclub XL to introduce a physical \"swap spot\" (ruilhok)—a low-threshold space for sharing and trading items that sparks organic interaction far more naturally than forced networking."
      }
    ],
    images: [
      "assets/images/vechtclub-xl_01_hero.jpg",
      "assets/images/vechtclub-xl_02_item02.jpg",
      "assets/images/vechtclub-xl_03_item03.jpg",
      "assets/images/vechtclub-xl_04_item04.jpg",
      "assets/images/vechtclub-xl_05_item05.jpg",
      "assets/images/vechtclub-xl_06_item06.jpg",
      "assets/images/vechtclub-xl_07_item07.jpg",
      "assets/images/vechtclub-xl_08_item08.jpg",
      "assets/images/vechtclub-xl_09_item09.jpg",
      "assets/images/vechtclub-xl_10_item10.jpg"
    ]
  },
  "hu-begeleidt": {
    title: "HU Begeleidt",
    tag: "// CONCEPT — 2022–2023",
    sections: [
      {
        heading: "The Project",
        body: "Commissioned by Hogeschool Utrecht, our team was tasked with increasing student awareness for \"HU Begeleidt\"—the university's student guidance and support service."
      },
      {
        heading: "My Role",
        body: "I designed the campaign mascot, created the visual assets for the mood tracker smileys, and developed the functional voting system powering the interactive screens."
      },
      {
        heading: "The Concept",
        body: "To make student support visible and approachable, we placed physical \"happiness meters\" (mood trackers) in the university hallways, backed by informative posters and visual nudges like colorful floor footprints guiding students to the screens.\n\nThe most impactful element was the live data loop: student input from the happiness meters updated a digital dashboard in the teachers' lounge in real time, giving faculty immediate insight into student well-being and stress levels and bridging the gap between students and support staff."
      }
    ],
    images: [
      "assets/images/hu-begeleidt_01_hero.jpg",
      "assets/images/hu-begeleidt_02_item02.jpg",
      "assets/images/hu-begeleidt_03_item03.jpg",
      "assets/images/hu-begeleidt_04_item04.jpg",
      "assets/images/hu-begeleidt_05_item05.jpg",
      "assets/images/hu-begeleidt_06_item06.jpg",
      "assets/images/hu-begeleidt_07_item07.jpg",
      "assets/images/hu-begeleidt_08_item08.jpg",
      "assets/images/hu-begeleidt_09_item09.jpg",
      "assets/images/hu-begeleidt_10_item10.jpg",
      "assets/images/hu-begeleidt_11_item11.jpg",
      "assets/images/hu-begeleidt_12_item12.jpg",
      "assets/images/hu-begeleidt_13_item13.jpg",
      "assets/images/hu-begeleidt_14_item14.jpg",
      "assets/images/hu-begeleidt_15_item15.jpg",
      "assets/images/hu-begeleidt_16_item16.jpg",
      "assets/images/hu-begeleidt_17_item17.jpg"
    ]
  },
  "school-projecten": {
    title: "Dan maar hier!",
    tag: "// CONCEPT — 2022–2023",
    sections: [
      {
        heading: "The Project",
        body: "Inspired by an article from investigative journalism platform Follow the Money on the shifting housing market, our team developed a conceptual guerrilla campaign raising awareness about absurdly high housing prices."
      },
      {
        heading: "My Role",
        body: "I helped conceptualize the core message, illustrated the satirical line-art, and executed the physical guerrilla marketing out in the city."
      },
      {
        heading: "The Concept",
        body: "Titled \"#DANMAARHIER\" (If I can't afford a house, I'll just live here!), the campaign placed classic real-estate \"For Sale\" posters with humorous line-art in absurd public spots—a tree, a bus shelter, and a public trash bin.\n\nBy advertising unlivable spots like a trash can as a \"Room with a jacuzzi\" alongside a QR code, the guerrilla posters made passersby stop, laugh, and reflect on the harsh reality of the housing crisis."
      }
    ],
    images: [
      "assets/images/school-projecten_01_hero.jpg",
      "assets/images/school-projecten_02_item02.jpg",
      "assets/images/school-projecten_03_item03.jpg",
      "assets/images/school-projecten_04_item04.jpg",
      "assets/images/school-projecten_05_item05.jpg",
      "assets/images/school-projecten_06_item06.jpg",
      "assets/images/school-projecten_07_item07.jpg"
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('.live-archive-year, #live-archive-year').forEach(el => {
    el.textContent = currentYear;
  });

  // Mobile Dropdown Navigation
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mainNav = document.getElementById('main-nav');
  if (menuBtn && mainNav) {
    const closeMenu = () => {
      mainNav.classList.remove('open');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mainNav.classList.toggle('open');
      menuBtn.classList.toggle('open', isOpen);
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });
    mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('click', (e) => {
      if (mainNav.classList.contains('open') && !mainNav.contains(e.target) && !menuBtn.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // Project Dossier Modal
  const modal = document.getElementById('project-modal');
  const modalWindow = document.getElementById('modal-window') || (modal && modal.querySelector('.modal-window'));
  const modalTrack = document.getElementById('modal-content-track') || (modal && modal.querySelector('.modal-split-layout'));
  const modalTitle = document.getElementById('modal-title');
  const modalTag = document.getElementById('modal-tag');
  const modalDesc = document.getElementById('modal-desc');
  const modalLinks = document.getElementById('modal-links');
  const dossierPosEl = document.getElementById('dossier-position');
  const dossierPrevBtn = document.getElementById('dossier-prev');
  const dossierNextBtn = document.getElementById('dossier-next');
  const dossierPrevSide = document.getElementById('dossier-prev-side');
  const dossierNextSide = document.getElementById('dossier-next-side');
  const dossierPrevTitle = document.getElementById('dossier-prev-title');
  const dossierNextTitle = document.getElementById('dossier-next-title');
  const carouselStage = document.getElementById('carousel-stage') || (modal && modal.querySelector('.carousel-stage'));
  const counterEl = document.getElementById('carousel-counter');
  const thumbsEl = document.getElementById('carousel-thumbs');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const closeBtn = document.getElementById('modal-close');

  const cardNodes = Array.from(document.querySelectorAll('.project-card'));
  const dossierOrder = cardNodes
    .map(card => card.getAttribute('data-project'))
    .filter(slug => slug && PROJECT_DOSSIERS[slug]);

  let activeDossierIndex = 0;
  let currentMedia = [];
  let currentMediaIndex = 0;
  let isAnimatingClose = false;
  let isSwitchingDossier = false;

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"');
  }

  function setGenieOriginFromCard(cardEl) {
    if (!modalWindow) return;
    if (!cardEl) {
      modalWindow.style.setProperty('--genie-x', '0px');
      modalWindow.style.setProperty('--genie-y', '90px');
      modalWindow.style.setProperty('--genie-skew', '-6deg');
      return;
    }
    const rect = cardEl.getBoundingClientRect();
    const dx = (rect.left + rect.width / 2) - (window.innerWidth / 2);
    const dy = (rect.top + rect.height / 2) - (window.innerHeight / 2);
    const clampedX = Math.max(-window.innerWidth * 0.45, Math.min(window.innerWidth * 0.45, dx));
    const clampedY = Math.max(-window.innerHeight * 0.45, Math.min(window.innerHeight * 0.45, dy));
    const skew = clampedX >= 0 ? '-7deg' : '7deg';
    modalWindow.style.setProperty('--genie-x', Math.round(clampedX) + 'px');
    modalWindow.style.setProperty('--genie-y', Math.round(clampedY) + 'px');
    modalWindow.style.setProperty('--genie-skew', skew);
  }

  function buildMediaList(data) {
    const items = [];
    if (Array.isArray(data.images)) {
      data.images.forEach(src => items.push({ type: 'image', src }));
    }
    if (data.video) items.push(data.video);
    if (!items.length) items.push({ type: 'image', src: 'assets/images/site_header_logo-01.jpg' });
    return items;
  }

  function renderSlide() {
    if (!currentMedia.length || !carouselStage) return;
    const item = currentMedia[currentMediaIndex];
    if (item.type === 'iframe') {
      carouselStage.innerHTML = `<iframe src="${escapeHtml(item.src)}" title="Project video" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
    } else if (item.type === 'video') {
      carouselStage.innerHTML = `<video src="${escapeHtml(item.src)}" controls playsinline preload="metadata"></video>`;
    } else {
      carouselStage.innerHTML = `<img id="carousel-main-img" src="${escapeHtml(item.src)}" alt="Project slide ${currentMediaIndex + 1}">`;
    }

    if (counterEl) counterEl.textContent = `${currentMediaIndex + 1} / ${currentMedia.length}`;
    const controls = document.querySelector('.carousel-controls');
    if (controls) controls.style.visibility = currentMedia.length > 1 ? 'visible' : 'hidden';

    if (thumbsEl) {
      if (currentMedia.length <= 1) {
        thumbsEl.innerHTML = '';
        return;
      }
      thumbsEl.innerHTML = currentMedia.map((media, idx) => {
        const activeCls = idx === currentMediaIndex ? ' active' : '';
        if (media.type === 'video' || media.type === 'iframe') {
          return `<div class="carousel-thumb carousel-thumb-video${activeCls}" data-idx="${idx}" title="Video">▶</div>`;
        }
        return `<img src="${escapeHtml(media.src)}" class="carousel-thumb${activeCls}" data-idx="${idx}" alt="Slide ${idx + 1}">`;
      }).join('');
      thumbsEl.querySelectorAll('.carousel-thumb').forEach(th => {
        th.addEventListener('click', (e) => {
          e.stopPropagation();
          currentMediaIndex = parseInt(th.dataset.idx, 10) || 0;
          renderSlide();
        });
      });
    }
  }

  function populateDossier(slug) {
    const data = PROJECT_DOSSIERS[slug];
    if (!data) return;

    if (modalTitle) modalTitle.textContent = data.title;
    if (modalTag) modalTag.textContent = data.tag;

    if (modalDesc) {
      if (Array.isArray(data.sections) && data.sections.length) {
        modalDesc.innerHTML = data.sections.map(sec => {
          const paras = String(sec.body || '').split(/\n\n+/).map(p => `<p>${escapeHtml(p)}</p>`).join('');
          const h = sec.heading ? `<h3 class="dossier-section-heading">${escapeHtml(sec.heading)}</h3>` : '';
          return h + paras;
        }).join('');
      } else {
        const paras = String(data.desc || '').split(/\n\n+/);
        modalDesc.innerHTML = paras.map(p => `<p>${escapeHtml(p)}</p>`).join('');
      }
    }

    if (modalLinks) {
      if (Array.isArray(data.links) && data.links.length) {
        modalLinks.innerHTML = data.links.map(l =>
          `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="dossier-ext-btn">${escapeHtml(l.label)}</a>`
        ).join('');
      } else {
        modalLinks.innerHTML = '';
      }
    }

    currentMedia = buildMediaList(data);
    currentMediaIndex = 0;
    renderSlide();

    const total = dossierOrder.length;
    const prevIdx = (activeDossierIndex - 1 + total) % total;
    const nextIdx = (activeDossierIndex + 1) % total;
    if (dossierPosEl) {
      dossierPosEl.textContent = `DOSSIER ${String(activeDossierIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    }
    if (dossierPrevTitle) dossierPrevTitle.textContent = PROJECT_DOSSIERS[dossierOrder[prevIdx]].title;
    if (dossierNextTitle) dossierNextTitle.textContent = PROJECT_DOSSIERS[dossierOrder[nextIdx]].title;
    if (modalTrack) modalTrack.scrollTop = 0;
  }

  function openProjectModal(slug, originCard) {
    const idx = dossierOrder.indexOf(slug);
    if (idx === -1 || !modal || !modalWindow) return;
    isAnimatingClose = false;
    activeDossierIndex = idx;
    populateDossier(slug);

    setGenieOriginFromCard(originCard || cardNodes[idx]);
    modalWindow.classList.remove('genie-out', 'genie-in');
    modal.classList.remove('closing');
    void modalWindow.offsetWidth;
    modal.classList.add('active');
    modalWindow.classList.add('genie-in');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal || !modalWindow || !modal.classList.contains('active') || isAnimatingClose) return;
    isAnimatingClose = true;
    setGenieOriginFromCard(cardNodes[activeDossierIndex]);
    modalWindow.classList.remove('genie-in');
    void modalWindow.offsetWidth;
    modalWindow.classList.add('genie-out');
    modal.classList.add('closing');

    setTimeout(() => {
      modal.classList.remove('active', 'closing');
      modalWindow.classList.remove('genie-out');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (carouselStage) carouselStage.innerHTML = '';
      isAnimatingClose = false;
    }, 340);
  }

  function switchDossier(direction) {
    if (isSwitchingDossier || !dossierOrder.length || !modalTrack) return;
    isSwitchingDossier = true;
    const outClass = direction > 0 ? 'switching-next' : 'switching-prev';
    const inOffset = direction > 0 ? '28px' : '-28px';

    modalTrack.classList.add(outClass);
    setTimeout(() => {
      activeDossierIndex = (activeDossierIndex + direction + dossierOrder.length) % dossierOrder.length;
      populateDossier(dossierOrder[activeDossierIndex]);

      modalTrack.style.transition = 'none';
      modalTrack.classList.remove(outClass);
      modalTrack.style.opacity = '0';
      modalTrack.style.transform = `translateX(${inOffset})`;
      void modalTrack.offsetWidth;

      modalTrack.style.transition = 'opacity 0.26s ease, transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)';
      modalTrack.style.opacity = '1';
      modalTrack.style.transform = 'translateX(0)';

      setTimeout(() => {
        modalTrack.style.transition = '';
        modalTrack.style.opacity = '';
        modalTrack.style.transform = '';
        isSwitchingDossier = false;
      }, 300);
    }, 180);
  }

  cardNodes.forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const slug = card.getAttribute('data-project');
      if (slug) openProjectModal(slug, card);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!currentMedia.length) return;
      currentMediaIndex = (currentMediaIndex - 1 + currentMedia.length) % currentMedia.length;
      renderSlide();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!currentMedia.length) return;
      currentMediaIndex = (currentMediaIndex + 1) % currentMedia.length;
      renderSlide();
    });
  }

  [dossierPrevBtn, dossierPrevSide].forEach(btn => {
    if (btn) btn.addEventListener('click', (e) => { e.stopPropagation(); switchDossier(-1); });
  });
  [dossierNextBtn, dossierNextSide].forEach(btn => {
    if (btn) btn.addEventListener('click', (e) => { e.stopPropagation(); switchDossier(1); });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  if (modalWindow) {
    let touchStartX = 0;
    let touchStartY = 0;
    let startedInCarousel = false;

    modalWindow.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      startedInCarousel = Boolean(carouselStage && carouselStage.contains(e.target));
    }, { passive: true });

    modalWindow.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.35) return;

      if (startedInCarousel && currentMedia.length > 1) {
        currentMediaIndex = dx < 0
          ? (currentMediaIndex + 1) % currentMedia.length
          : (currentMediaIndex - 1 + currentMedia.length) % currentMedia.length;
        renderSlide();
      } else {
        switchDossier(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  document.addEventListener('keydown', (e) => {
    if (!modal || !modal.classList.contains('active')) return;
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft') {
      if (e.shiftKey || currentMedia.length <= 1) switchDossier(-1);
      else if (prevBtn) prevBtn.click();
    }
    if (e.key === 'ArrowRight') {
      if (e.shiftKey || currentMedia.length <= 1) switchDossier(1);
      else if (nextBtn) nextBtn.click();
    }
  });

  // Interactive Homelab Frame Diagram
  const readout = document.getElementById('hl-node-readout');
  document.querySelectorAll('.hl-node-box').forEach(box => {
    const activateBox = () => {
      document.querySelectorAll('.hl-node-box').forEach(b => b.classList.remove('active'));
      box.classList.add('active');
      if (readout) readout.textContent = '> ' + (box.getAttribute('data-info') || '');
    };
    box.addEventListener('mouseenter', activateBox);
    box.addEventListener('click', activateBox);
  });

  // Contact Form (FormSubmit AJAX -> casper.debruyn@hotmail.com)
  const form = document.getElementById('transmission-form');
  const formSuccess = document.getElementById('form-success');
  const formError = document.getElementById('form-error');
  const submitBtn = document.getElementById('submit-btn');
  const sendAnotherBtn = document.getElementById('send-another-btn');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (formError) {
        formError.classList.remove('visible');
        formError.textContent = '';
      }

      const nameVal = (form.querySelector('#name')?.value || '').trim();
      const emailVal = (form.querySelector('#email')?.value || '').trim();
      const msgVal = (form.querySelector('#message')?.value || '').trim();
      const honeyVal = (form.querySelector('[name="_honey"]')?.value || '').trim();
      if (honeyVal) return;

      const subjectText = `Contact Request Portfolio : ${nameVal || 'Visitor'}`;
      const subjInput = document.getElementById('form-subject');
      if (subjInput) subjInput.value = subjectText;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'TRANSMITTING...';
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);
      try {
        const resp = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            access_key: 'e53377c0-76f3-49e5-9b57-7cb15199d631',
            subject: subjectText,
            from_name: nameVal || 'Portfolio Visitor',
            name: nameVal,
            email: emailVal,
            replyto: emailVal,
            message: msgVal,
            botcheck: ''
          })
        });
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && data.success) {
          form.style.display = 'none';
          if (formSuccess) formSuccess.classList.add('visible');
          form.reset();
        } else {
          throw new Error(data.message || 'Endpoint rejected transmission');
        }
      } catch (err) {
        const errMsg = err.name === 'AbortError' ? 'Request timed out' : err.message;
        if (formError) {
          formError.innerHTML = `Transmission failed (${escapeHtml(errMsg)}). You can email directly at <a href="mailto:casper.debruyn@hotmail.com?subject=${encodeURIComponent(subjectText)}">casper.debruyn@hotmail.com</a>.`;
          formError.classList.add('visible');
        }
      } finally {
        clearTimeout(timeoutId);
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'EXECUTE TRANSMISSION';
        }
      }
    });
  }

  if (sendAnotherBtn && form && formSuccess) {
    sendAnotherBtn.addEventListener('click', () => {
      formSuccess.classList.remove('visible');
      form.style.display = 'grid';
    });
  }

  // Seamless Motherboard Pattern & Cursor Flashlight
  let canvas = document.getElementById('pcb-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'pcb-canvas';
    document.body.prepend(canvas);
  }
  const ctx = canvas.getContext('2d');
  let mouseX = -1000, mouseY = -1000;
  let targetX = -1000, targetY = -1000;

  const tileSize = 360;
  const pcbTile = document.createElement('canvas');
  pcbTile.width = tileSize;
  pcbTile.height = tileSize;
  const tCtx = pcbTile.getContext('2d');

  function drawSeamless(fn) {
    for (let ox = -tileSize; ox <= tileSize; ox += tileSize) {
      for (let oy = -tileSize; oy <= tileSize; oy += tileSize) {
        tCtx.save();
        tCtx.translate(ox, oy);
        fn();
        tCtx.restore();
      }
    }
  }

  function drawSolderPin(px, py, radius) {
    tCtx.fillStyle = '#C88A3E';
    tCtx.beginPath();
    tCtx.arc(px, py, radius + 2.0, 0, Math.PI * 2);
    tCtx.fill();

    tCtx.fillStyle = '#18120C';
    tCtx.beginPath();
    tCtx.arc(px, py, radius + 0.7, 0, Math.PI * 2);
    tCtx.fill();

    const pinGrad = tCtx.createRadialGradient(px - radius * 0.35, py - radius * 0.35, 0.4, px, py, radius);
    pinGrad.addColorStop(0, '#FFFDF8');
    pinGrad.addColorStop(0.35, '#DCD6C8');
    pinGrad.addColorStop(0.75, '#7C7262');
    pinGrad.addColorStop(1, '#2A231B');
    tCtx.fillStyle = pinGrad;
    tCtx.beginPath();
    tCtx.arc(px, py, radius, 0, Math.PI * 2);
    tCtx.fill();
  }

  function buildMotherboardTile() {
    tCtx.fillStyle = '#120E0A';
    tCtx.fillRect(0, 0, tileSize, tileSize);
    tCtx.lineCap = 'round';
    tCtx.lineJoin = 'round';

    drawSeamless(() => {
      tCtx.strokeStyle = '#A67032';
      tCtx.lineWidth = 1.9;
      for (let i = 0; i < 12; i++) {
        const off = i * 6.5;
        tCtx.beginPath();
        tCtx.moveTo(off, 0);
        tCtx.lineTo(off + 90, 90);
        tCtx.lineTo(off + 90, 150);
        tCtx.lineTo(off + 210, 270);
        tCtx.lineTo(off + 270, 270);
        tCtx.lineTo(off + 360, 360);
        tCtx.stroke();
      }

      tCtx.strokeStyle = '#C4883E';
      tCtx.lineWidth = 1.35;
      for (let i = 0; i < 16; i++) {
        const d = i * 4.5;
        tCtx.beginPath();
        tCtx.moveTo(175 + d, 0);
        tCtx.lineTo(235 + d, 60);
        tCtx.lineTo(235 + d, 110);
        tCtx.lineTo(365 + d, 240);
        tCtx.lineTo(415 + d, 240);
        tCtx.lineTo(535 + d, 360);
        tCtx.stroke();
      }

      tCtx.strokeStyle = '#8F5E28';
      tCtx.lineWidth = 1.5;
      for (let i = 0; i < 8; i++) {
        const s = i * 7;
        tCtx.beginPath();
        tCtx.moveTo(15 + s, 195);
        tCtx.lineTo(55 + s, 235);
        tCtx.lineTo(135 + s, 235);
        tCtx.lineTo(185 + s, 285);
        tCtx.stroke();
      }

      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 7; col++) {
          drawSolderPin(58 + col * 14 + row * 9, 105 + col * 11 - row * 11, 4.0);
        }
      }
      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 8; col++) {
          drawSolderPin(212 + col * 14 + row * 9, 248 + col * 11 - row * 11, 3.8);
        }
      }
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 6; col++) {
          drawSolderPin(310 + col * 13 + row * 8, 45 + col * 10 - row * 10, 3.6);
        }
      }

      const vias = [
        [90, 90], [103, 90], [116, 90], [129, 90],
        [210, 270], [223, 270], [236, 270],
        [235, 110], [248, 110], [261, 110],
        [55, 235], [135, 235], [185, 285]
      ];
      for (let v = 0; v < vias.length; v++) {
        tCtx.fillStyle = '#D6994A';
        tCtx.beginPath();
        tCtx.arc(vias[v][0], vias[v][1], 2.8, 0, Math.PI * 2);
        tCtx.fill();
        tCtx.fillStyle = '#120E0A';
        tCtx.beginPath();
        tCtx.arc(vias[v][0], vias[v][1], 1.2, 0, Math.PI * 2);
        tCtx.fill();
      }
    });
  }
  buildMotherboardTile();

  let pcbPattern = null;
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    pcbPattern = ctx.createPattern(pcbTile, 'repeat');
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  function drawPcbFlashlight() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    mouseX += (targetX - mouseX) * 0.24;
    mouseY += (targetY - mouseY) * 0.24;

    if (mouseX > -500 && mouseY > -500 && pcbPattern) {
      const flashlightRadius = 150;
      ctx.save();
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, flashlightRadius, 0, Math.PI * 2);
      ctx.clip();

      ctx.fillStyle = pcbPattern;
      ctx.fillRect(mouseX - flashlightRadius, mouseY - flashlightRadius, flashlightRadius * 2, flashlightRadius * 2);

      const fadeGrad = ctx.createRadialGradient(mouseX, mouseY, 10, mouseX, mouseY, flashlightRadius);
      fadeGrad.addColorStop(0, 'rgba(22, 20, 18, 0.04)');
      fadeGrad.addColorStop(0.42, 'rgba(22, 20, 18, 0.32)');
      fadeGrad.addColorStop(0.75, 'rgba(22, 20, 18, 0.82)');
      fadeGrad.addColorStop(1, 'rgba(22, 20, 18, 1.0)');
      ctx.fillStyle = fadeGrad;
      ctx.fillRect(mouseX - flashlightRadius, mouseY - flashlightRadius, flashlightRadius * 2, flashlightRadius * 2);
      ctx.restore();
    }
    requestAnimationFrame(drawPcbFlashlight);
  }
  requestAnimationFrame(drawPcbFlashlight);
});
