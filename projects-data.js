/* ───────────────────────────────────────────────
   Divinify — Project data (single source of truth)
   Consumed by work.js (category grids) and project.js (detail pages).

   Video projects carry extra case-study fields:
     client, location, services[], deliverables[], timeline{}, overview[],
     testimonial{quote,author}, video or videos[] (see the Video Production note below),
     page (clean filename), href (detail page).
─────────────────────────────────────────────── */
/* Where the video files live. To move them, change this one line. */
var VIDEO_BASE = 'https://divinify-media.zerva.us/video/';

window.PROJECTS = [
  /* ── Software & Web ── */

  /* ── Website builds & refreshes ──
     Anonymized client work. The card shows a browser-frame desktop screenshot;
     `layout: 'web'` renders a light overview page (project.js) with the who /
     what / why and mobile screenshots. `liveUrl` powers the "Visit live site"
     button on that page. */
  {
    slug: 'construction-brand-site', name: 'Construction Brand Site', category: 'website', tag: 'Web Development',
    description: "Complete new website build for a residential and commercial construction company, designed for a premium, professional feel that positions them as a serious market competitor. Clean, credible, and expertise-forward.",
    action: 'web', layout: 'web', page: 'construction-brand-site', href: 'construction-brand-site.html',
    liveUrl: 'https://www.capitaldevelopmenthomes.com/',
    screenshot: './Assets/web/web-construction.jpg', screenshotMobile: './Assets/web/web-construction-m.jpg',
    mobileShots: ['./Assets/web/web-construction-m.jpg', './Assets/web/web-construction-m2.jpg'],
    summary: 'A premium brand site that positions a growing builder as a serious market competitor.',
    client: 'A residential and commercial construction company building custom homes and commercial spaces across metro Atlanta.',
    services: ['Web Design', 'Development', 'Responsive Build', 'Copywriting', 'Brand Direction'],
    overview: [
      "We designed and built a brand-new website from the ground up — a clean, credible, expertise-forward presence built to make a growing builder look like an established market leader.",
      "Confident typography, a clear service architecture, and real project imagery carry the brand, with fast, fully responsive pages and calls-to-action that route serious inquiries straight to the team."
    ],
    benefit: "The new site repositions the company as a premium, serious competitor — earning trust on first impression and turning more visitors into qualified project leads."
  },
  {
    slug: 'roofing-brand-site', name: 'Roofing Brand Site', category: 'website', tag: 'Web Development',
    description: "Complete new website build for a residential and commercial roofing company, built with an edgy, sleek aesthetic that commands authority in a competitive market. Sleek, modern, and professional.",
    action: 'web', layout: 'web', page: 'roofing-brand-site', href: 'roofing-brand-site.html',
    liveUrl: 'https://www.elevatedsolutionsrd.com/',
    screenshot: './Assets/web/web-roofing.jpg', screenshotMobile: './Assets/web/web-roofing-m.jpg',
    mobileShots: ['./Assets/web/web-roofing-m.jpg', './Assets/web/web-roofing-m2.jpg'],
    summary: 'An edgy, authority-commanding presence for a competitive roofing market.',
    client: 'A residential and commercial roofing company serving metro Atlanta and all of Georgia.',
    services: ['Web Design', 'Development', 'Responsive Build', 'Motion', 'Lead Capture'],
    overview: [
      "A complete new-build website with an edgy, sleek aesthetic engineered to command authority in a crowded roofing market.",
      "Bold dark UI, sharp motion, and a confident layout separate the brand from the templated competition, while quote and contact flows are surfaced at every scroll depth."
    ],
    benefit: "The site gives the company a premium, authoritative presence that justifies higher-value work and drives more quote requests from the homeowners and businesses they want."
  },
  {
    slug: 'direct-sales-recruiting-site', name: 'Direct Sales Recruiting Site', category: 'website', tag: 'Web Development',
    description: "Full website refresh for a direct sales organization, designed with an earthy, warm tone that reflects the team's culture and builds trust with recruits. Personal, warm, and professional.",
    action: 'web', layout: 'web', page: 'direct-sales-recruiting-site', href: 'direct-sales-recruiting-site.html',
    liveUrl: 'https://www.horizonsalesolutions.com/',
    screenshot: './Assets/web/web-sales-1.jpg', screenshotMobile: './Assets/web/web-sales-1-m.jpg',
    mobileShots: ['./Assets/web/web-sales-1-m.jpg', './Assets/web/web-sales-1-m2.jpg'],
    summary: 'A warm, people-first refresh that builds trust with recruits.',
    client: 'A direct sales organization focused on recruiting and developing the next generation of entrepreneurs.',
    services: ['Web Design', 'Refresh', 'Responsive Build', 'Copywriting', 'Recruiting UX'],
    overview: [
      "A full website refresh built around an earthy, warm tone that mirrors the team's culture.",
      "Approachable typography, soft gradients, and people-first copy make the brand feel personal and trustworthy, with clear recruiting pathways guiding prospects toward joining."
    ],
    benefit: "The warmer, more human presence builds immediate trust with recruits — making the organization feel like a place people want to belong, and lifting recruiting conversions."
  },
  {
    slug: 'commercial-real-estate-site', name: 'Commercial Real Estate Site', category: 'website', tag: 'Web Development',
    description: "Complete website rebuild for a commercial real estate brokerage, designed with a bright, premium feel that positions the firm as a leader in its markets. Modern, minimal, and built around one clear next step.",
    action: 'web', layout: 'web', page: 'commercial-real-estate-site', href: 'commercial-real-estate-site.html',
    liveUrl: 'https://taillefer-commercial-group-website.vercel.app/',
    screenshot: './Assets/web/web-commercial.jpg', screenshotMobile: './Assets/web/web-commercial-m.jpg',
    mobileShots: ['./Assets/web/web-commercial-m.jpg'],
    summary: 'A bright, premium rebuild that positions a multi-market brokerage as an industry leader.',
    client: 'A commercial-only real estate brokerage based in metro Atlanta, with brokers in seven markets across four states.',
    services: ['Web Design', 'Development', 'Responsive Build', 'Interactive Map', 'Brand Direction'],
    overview: [
      "We rebuilt the firm's templated site as a fully custom one: bright, minimal and detailed, in the colors the brand already owned.",
      "An interactive markets map shows each office and the brokers behind it, current listings sit one click away, and every page points to the same next step: call the team."
    ],
    benefit: "The new site presents the brokerage as an established, multi-market leader, and makes it simple for buyers, sellers, tenants and landlords to reach the right broker."
  },
  {
    slug: 'sales-team-site-refresh', name: 'Sales Team Site Refresh', category: 'website', tag: 'Web Development',
    description: "Full website refresh for a high-performing direct sales team, built to feel inviting and polished while balancing personality with professionalism. Sleek, inviting, and modern.",
    action: 'web', layout: 'web', page: 'sales-team-site-refresh', href: 'sales-team-site-refresh.html',
    liveUrl: 'https://www.firstcoastsalesgroup.com/',
    screenshot: './Assets/web/web-sales-2.jpg', screenshotMobile: './Assets/web/web-sales-2-m.jpg',
    mobileShots: ['./Assets/web/web-sales-2-m.jpg', './Assets/web/web-sales-2-m2.jpg'],
    summary: 'An inviting, polished refresh balancing personality and professionalism.',
    client: 'A high-performing, privately owned direct sales team headquartered in Jacksonville, Florida.',
    services: ['Web Design', 'Refresh', 'Responsive Build', 'Copywriting', 'Brand Cues'],
    overview: [
      "A full website refresh built to feel inviting and polished while balancing personality with professionalism.",
      "A clean, modern layout, coastal brand cues, and clear team storytelling present the group as both approachable and serious."
    ],
    benefit: "The refreshed site elevates how the team is perceived — inviting enough to attract new talent, polished enough to earn client and partner confidence."
  },
  {
    slug: 'sales-org-rebrand-site', name: 'Sales Org Rebrand', category: 'website', tag: 'Web Development',
    description: "Full website refresh for a competitive direct sales company, designed with a dominant, minimal aesthetic that emphasizes team identity and performance culture. Minimal, competitive, and community-driven.",
    action: 'web', layout: 'web', page: 'sales-org-rebrand-site', href: 'sales-org-rebrand-site.html',
    liveUrl: 'https://w1nsalesinc.com/',
    screenshot: './Assets/web/web-sales-3.jpg', screenshotMobile: './Assets/web/web-sales-3-m.jpg',
    mobileShots: ['./Assets/web/web-sales-3-m.jpg', './Assets/web/web-sales-3-m2.jpg'],
    summary: 'A dominant, minimal rebrand built around team identity and performance.',
    client: 'A competitive direct sales company built on team identity and a performance culture.',
    services: ['Web Design', 'Refresh', 'Responsive Build', 'Brand System', 'Performance Messaging'],
    overview: [
      "A full website refresh with a dominant, minimal aesthetic that puts team identity and performance front and center.",
      "A black-and-gold system, restrained layout, and strong typographic hierarchy communicate discipline and a winning culture without clutter."
    ],
    benefit: "The minimal, dominant design reinforces the company's competitive identity — projecting strength and culture that attracts driven recruits and signals a team that performs."
  },

  /* ── AI & Automation ── */
  {
    slug: 'n8n-workflow-engine', name: 'n8n Workflow Engine', category: 'ai', tag: 'AI & Automation', shape: 'lattice',
    description: 'Automated applicant fan-out: Google Drive folder creation, Sheets logging, and Gmail notifications, all triggered by a single form submission.',
    stat: 'Reduced applicant intake time by 60%', action: 'case'
  },
  {
    slug: 'robly-ai-agent', name: 'Robly AI Agent', category: 'ai', tag: 'AI & Automation', shape: 'orb',
    description: 'AI-powered email campaign intelligence layer built in n8n with a Slack interface. Analyzes performance and surfaces optimization recommendations.',
    stat: 'Campaign insights delivered in Slack', action: 'case'
  },
  {
    slug: 'voice-ai-integration', name: 'Voice AI Integration', category: 'ai', tag: 'AI & Automation', shape: 'helix',
    description: 'Bilingual (English/Spanish) voice agent built with Retell AI + ElevenLabs for a commercial real estate firm, handling inbound lead qualification.',
    stat: '24/7 bilingual lead qualification', action: 'case'
  },

  /* ── Video Production ──
     Thumbnails live in Assets/video/. Video files live on the media address
     (VIDEO_BASE above) and play on the page in our own player.
     `video` is one film; `videos` is several ({ url, poster, title }).
     Three or more vertical films ({ vertical: true, length }) get the player-and-list layout.
     A Vimeo player URL still works and loads as an embed. */
  {
    slug: 'swift-running', page: 'swiftrunning', name: 'Swift Running',
    category: 'video', tag: 'Video Production',
    tagline: 'Bold • Explosive • Driven • Performance',
    image: 'Assets/video/swift-running.jpg',
    href: 'swiftrunning.html', video: VIDEO_BASE + 'swift-running-brand-video.mp4', action: 'watch',
    client: 'Swift Running, a performance footwear brand built on one promise: Fly Free.',
    location: 'United States',
    services: ['Video Production', 'Drone', 'Editing', 'Talent Casting', 'Location Scouting', 'Voiceover', 'Scripting', 'Photography'],
    deliverables: ['Primary brand film', 'Three testimonial films'],
    timeline: { crew: '3', turnaround: '2 weeks', onsite: '16 hrs', post: '20 hrs' },
    overview: [
      "Swift Running came to us with a name, a motto (Fly Free) and no film yet. We made their first one. We wrote the story, cast the runners, scouted the locations and shot it with a clean, athletic look.",
      "A small crew filmed product detail, runners in motion and drone footage. From that we cut one main brand film and three testimonial films."
    ],
    testimonial: null
  },
  {
    slug: 'sole-play', page: 'soleplay', name: 'Sole Play',
    category: 'video', tag: 'Video Production',
    tagline: 'Cultural • Unified • Edgy • Fashion',
    image: 'Assets/video/sole-play.jpg',
    href: 'soleplay.html', video: VIDEO_BASE + 'sole-play-teaser.mp4', action: 'watch',
    client: 'Sole Play ATL, an Atlanta streetwear boutique that mixes exclusive footwear, gaming and community.',
    location: 'Atlanta, Georgia',
    services: ['Video Production', 'Lighting', 'Photography', 'Editing', 'Talent Coordination', 'Location Scouting', 'Crew Sourcing', 'Conceptualization'],
    deliverables: ['Launch campaign film', 'Photography set'],
    timeline: { crew: '4', turnaround: '2 weeks', onsite: '8 hrs', post: '16 hrs' },
    overview: [
      "Sole Play ATL sells sneakers, hosts gamers and brings people together, so a plain product video wouldn't fit. We tied a sneaker release to Atlanta's gaming scene and put the misfits and creatives who make up that scene on camera.",
      "Our four-person crew handled all of it over two weeks: concept, location scouting, lighting, interviews, audio, photography and the edit. The campaign drew people in and turned attention into sales."
    ],
    testimonial: null
  },
  {
    slug: 'transcend-roofing', page: 'transcendroofing', name: 'Transcend Roofing',
    category: 'video', tag: 'Video Production',
    tagline: 'Creative • Original • Trendy • Strategic',
    image: 'Assets/video/transcend-roofing.jpg',
    href: 'transcendroofing.html', action: 'watch',
    videos: [
      { url: VIDEO_BASE + 'transcend-roofing-trip-recap.mp4', poster: 'Assets/video/clips/transcend-roofing-trip-recap.jpg', title: 'Transcend Roofing Trip Hype Recap' },
      { url: 'https://player.vimeo.com/video/1203883374?autoplay=1', poster: 'https://vumbnail.com/1203883374.jpg', title: 'Team Meeting Recap', vertical: true }
    ],
    client: 'Transcend Roofing Systems, a faith-based roofing company serving greater Atlanta from Cumming, GA.',
    location: 'Cumming, Georgia',
    services: ['Video Production', 'Photography', 'Editing', 'Audio', 'Drone', 'Conceptualization'],
    deliverables: ['Brand films', 'Social-first reels'],
    timeline: null,
    overview: [
      "Most roofing content is easy to scroll past. Transcend Roofing wanted people to stop and watch. We set up a steady content plan for them: polished brand films alongside short reels built on current trends, all true to who they are.",
      "The work had two jobs: raise the brand and bring in real leads. We treated a roofing company like a brand people want to watch, and gave Transcend an online presence that matches the quality of their work."
    ],
    testimonial: null
  },
  {
    slug: 'capital-development', page: 'capitaldevelopment', name: 'Capital Development',
    category: 'video', tag: 'Video Production',
    tagline: 'Strategic • Professional • Consistent • Coordinated',
    image: 'Assets/video/capital-development.jpg',
    href: 'capitaldevelopment.html', action: 'watch',
    videos: [
      { url: VIDEO_BASE + 'capital-development-kitchen-reveal.mp4', poster: 'Assets/video/clips/capital-development-kitchen-reveal.jpg', title: 'Kitchen reveal', length: '0:20', vertical: true },
      { url: VIDEO_BASE + 'capital-development-bathroom-reveal.mp4', poster: 'Assets/video/clips/capital-development-bathroom-reveal.jpg', title: 'Bathroom reveal', length: '0:29', vertical: true },
      { url: VIDEO_BASE + 'capital-development-steel-beam-install.mp4', poster: 'Assets/video/clips/capital-development-steel-beam-install.jpg', title: 'Steel beam install', length: '1:29', vertical: true },
      { url: VIDEO_BASE + 'capital-development-home-exterior.mp4', poster: 'Assets/video/clips/capital-development-home-exterior.jpg', title: 'Home exterior', length: '0:14', vertical: true },
      { url: VIDEO_BASE + 'capital-development-commercial-interior.mp4', poster: 'Assets/video/clips/capital-development-commercial-interior.jpg', title: 'Commercial interior', length: '0:17', vertical: true },
      { url: VIDEO_BASE + 'capital-development-bathroom-feature-tour.mp4', poster: 'Assets/video/clips/capital-development-bathroom-feature-tour.jpg', title: 'Bathroom feature tour', length: '0:47', vertical: true },
      { url: VIDEO_BASE + 'capital-development-concrete-work.mp4', poster: 'Assets/video/clips/capital-development-concrete-work.jpg', title: 'Concrete work on site', length: '0:32', vertical: true }
    ],
    client: 'Capital Development, a builder of high-quality residential and commercial projects.',
    location: 'Atlanta, Georgia',
    services: ['Video Production', 'Photography', 'Editing', 'Drone', 'Social Media', 'Conceptualization'],
    deliverables: ['Ongoing branded content', 'Project showcase films'],
    timeline: null,
    overview: [
      "This is a long-term partnership. Capital Development builds at a high level, and the content has to hold up to the work.",
      "We show the craftsmanship up close and give it energy and style, so the content gets noticed. Every piece is planned ahead to set them apart from other builders and keep the brand consistent wherever it shows up."
    ],
    testimonial: null
  },
  {
    slug: 'project-vegas', page: 'projectvegas', name: 'Project Vegas',
    category: 'video', tag: 'Video Production',
    tagline: 'Adventurous • Bold • Hype • Passionate',
    image: 'Assets/video/project-vegas.jpg',
    href: 'projectvegas.html', video: 'https://player.vimeo.com/video/1203882556?autoplay=1', action: 'watch',
    client: 'Divinify. An in-house passion project.',
    location: 'Open desert',
    services: ['Video Production', 'Drone', 'FPV Drone', 'Photography', 'Editing', 'Location Scouting', 'Conceptualization'],
    deliverables: ['Cinematic short film'],
    timeline: { crew: '3', turnaround: '3 weeks', onsite: '4 hrs', post: '18 hrs' },
    overview: [
      "Project Vegas is a record of one trip: adventure, a diverse group of friends and a lot of energy. There was no script and no storyline. We filmed real moments as they happened across the open desert.",
      "A three-person crew shot it with cinema cameras, a drone and an FPV drone. Four hours on the ground became eighteen hours in the edit, and a film worth rewatching. FPV by MemeFPV."
    ],
    testimonial: null
  },
  {
    slug: 'south-forsyth-1', page: 'southforsyth1', name: 'South Forsyth',
    category: 'video', tag: 'Video Production',
    tagline: 'Hype • Dominant • Confident • Victorious',
    image: 'Assets/video/south-forsyth-1.jpg',
    href: 'southforsyth1.html', action: 'watch',
    videos: [
      { url: 'https://player.vimeo.com/video/1203883564?autoplay=1', poster: 'https://vumbnail.com/1203883564.jpg', title: 'South Game (3.22.24)' },
      { url: 'https://player.vimeo.com/video/1203883876?autoplay=1', poster: 'https://vumbnail.com/1203883876.jpg', title: 'Varsity Hype Video' }
    ],
    client: 'South Forsyth Soccer (War Eagles), a GHSA Class 7A program in Cumming, GA.',
    location: 'Cumming, Georgia',
    services: ['Video Production', 'Lighting', 'Team Coordination', 'Editing', 'Conceptualization'],
    deliverables: ['Pre-season hype film', 'Championship-run film', 'Boys JV edit'],
    timeline: null,
    overview: [
      "South Forsyth Soccer is a state-championship program, and their content needed to look the part. For Pre-Season Media Day we made a hype film built for the stadium jumbotron, with cinematic lighting, tight team coordination and fast editing. It was made to show pride and give the team a home-field edge.",
      "We came back to film their run at a regional title, through heavy rain and a lot of emotion. Each project also came with a short cut for the boys' JV team, so the next group up gets the same treatment."
    ],
    testimonial: { quote: 'Carter and Merritt have been such a huge blessing. They created quality videos that rival professional teams.', author: 'South Forsyth Soccer' }
  },
  {
    slug: 'jambos-donates', page: 'jambosdonates', name: 'Jambos Donates',
    category: 'video', tag: 'Video Production',
    tagline: 'Impactful • Uplifting • Heartfelt • Community',
    image: 'Assets/video/jambos-donates.jpg',
    href: 'jambosdonates.html', video: VIDEO_BASE + 'jambos-golf-fundraiser.mp4', action: 'watch',
    client: 'Jambos Donates, a Buford, GA nonprofit that gives new pajamas to children entering foster care.',
    location: 'Buford, Georgia',
    services: ['Conceptualization', 'Drone', 'Video Production', 'Editing'],
    deliverables: ['Golf tournament recap film'],
    timeline: null,
    overview: [
      "Jambos Donates gives brand-new pajamas to kids entering foster care, so their content needs both energy and heart. For their golf tournament we made a recap film that shows the fun of the day and the cause behind it.",
      "The film gives them something to promote with. It shows what the event does for the community, which makes the next tournament easier to fill."
    ],
    testimonial: { quote: 'We love working with Divinify! They do excellent work, and they truly care about our organization.', author: 'Jambos Donates' }
  },
  {
    slug: 'twisted-cycle', page: 'twistedcycle', name: 'Twisted Cycle',
    category: 'video', tag: 'Video Production',
    tagline: 'Relentless • Empowering • Explosive • Transformative',
    image: 'Assets/video/twisted-cycle.jpg',
    href: 'twistedcycle.html', video: VIDEO_BASE + 'twisted-cycle.mp4', action: 'watch',
    client: 'Twisted Cycle, an indoor cycling, HIIT and strength studio with locations across Georgia and Alabama.',
    location: 'Georgia & Alabama',
    services: ['Video Production', 'Audio', 'Editing', 'Conceptualization'],
    deliverables: ['Brand campaign film', 'Auburn location social cut'],
    timeline: null,
    overview: [
      "Twisted Cycle is diverse, driven and bold, but their content didn't show it. In a crowded fitness market they needed video that shows how intense and how welcoming the room is, well enough to bring in new members.",
      "We handled the creative planning, filming and editing. The film captures hard workouts and a real community, and we made a separate social cut for their Auburn, Alabama location."
    ],
    testimonial: null
  },
  {
    slug: 'jah-and-nez', page: 'jahandnez', name: 'Jah & Nez',
    category: 'video', tag: 'Video Production',
    tagline: 'Timeless • Romantic • Elegant • Emotional',
    image: 'Assets/video/jah-and-nez.jpg',
    href: 'jahandnez.html', video: VIDEO_BASE + 'jah-and-nez-wedding-film.mp4', action: 'watch',
    client: 'Jah & Nez, a couple who wanted to remember the best day of their lives.',
    location: 'Georgia',
    services: ['Video Production', 'Lighting', 'Team Coordination', 'Editing', 'Conceptualization'],
    deliverables: ['Wedding film'],
    timeline: null,
    overview: [
      "Jah & Nez's wedding film follows the whole day, from the tears to the dance floor. We planned ahead with them so nothing important was missed.",
      "We filmed it with a cinematic look and took our time in the edit. The result is emotional and full of life, and made to be watched again for years."
    ],
    testimonial: null
  },
  {
    slug: 'divinify', page: 'divinify', name: 'Divinify Clothing',
    category: 'video', tag: 'Video Production',
    tagline: 'Seamless • Earthy • Aesthetic • Fashion',
    image: 'Assets/video/divinify.jpg',
    href: 'divinify.html', video: VIDEO_BASE + 'divinify-fall-drop.mp4', poster: 'Assets/video/clips/divinify-fall-drop.jpg', action: 'watch',
    client: 'Divinify Clothing, our in-house apparel brand.',
    location: 'Georgia',
    services: ['Video Production', 'Editing', 'Team Coordination', 'Conceptualization'],
    deliverables: ['Seasonal drop film'],
    timeline: null,
    overview: [
      "A last-minute fall drop gave us a chance to show what we'd do for our own brand. We wanted the launch to feel calm, cinematic and intentional, not like an ad.",
      "The film tells a short story with a clear look: unhurried pacing, fall textures and smooth motion. It brought a quick wave of engagement and sales in a short window."
    ],
    testimonial: null
  },
  {
    slug: 'eden-smoothies', page: 'edensmoothies', name: 'Eden Smoothies',
    category: 'video', tag: 'Video Production',
    tagline: 'Vibey • Tropical • Dynamic • Colorful',
    image: 'Assets/video/eden-smoothies.jpg',
    href: 'edensmoothies.html', video: VIDEO_BASE + 'eden-smoothies-promo.mp4', action: 'watch',
    client: 'Eden Smoothies, a Georgia smoothie and juice bar (Atlanta, Marietta, Woodstock) serving 100% whole-food smoothies, bowls and juices.',
    location: 'Atlanta · Marietta · Woodstock, GA',
    services: ['Video Production', 'Lighting', 'Team Coordination', 'Editing', 'Conceptualization'],
    deliverables: ['Brand personality film', 'Social content set'],
    timeline: null,
    overview: [
      "Eden Smoothies is fresh, tropical and playful, and the content needed to feel the same. We filmed the brand's personality, the in-store experience and the full menu in fun pieces made for social media.",
      "The work fits their modern, whole-food identity and gives them a library of content to keep their audience engaged and bring people through the door."
    ],
    testimonial: { quote: 'They captured the essence of our brand. Professional and creative throughout.', author: 'Eden Smoothies' }
  }
];
