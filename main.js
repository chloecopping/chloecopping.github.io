/* Chloe's Closet - outfits, closet doors, rail, pop-up panels, sparkles and music */

const INK="#3a1f5c";
const hanger=`<path d="M82 4a7 7 0 1 1 7 7c-4 0-7 3-7 7v4" fill="none" stroke="#e3e6ee" stroke-width="3" stroke-linecap="round"/>
  <path d="M82 22 L22 52 Q16 56 24 57 H140 Q148 56 142 52 Z" fill="#e3e6ee" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;

/* Each garment = one portfolio section. Example text is placeholder: swap in your own. */
const PIECES=[
  {id:"about",label:"ABOUT ME",size:"OFF-SHOULDER CROP ✦ FISHNET CUFFS",title:"About Me",
   svg:`<path d="M58 57 L56 76 M106 57 L108 76" stroke="#14061f" stroke-width="1.6"/>
        <path d="M40 72 Q82 84 124 72 L150 184 L133 189 L118 106 V152 H46 V106 L31 189 L14 184 Z" fill="#4a1f55" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M144 162 L150 184 L133 189 L129 167 Z M20 162 L14 184 L31 189 L35 167 Z" fill="#2a1235"/>
        <path d="M144 162 L150 184 L133 189 L129 167 Z M20 162 L14 184 L31 189 L35 167 Z" fill="url(#fishnet)" opacity=".9"/>
        <path d="M40 72 Q82 84 124 72" fill="none" stroke="#14061f" stroke-width="4.5"/>
        <path d="M118 106 Q112 130 118 152 M46 106 Q52 130 46 152 M60 150 Q66 140 64 128 M104 150 Q98 142 100 132" fill="none" stroke="#2a1235" stroke-width="1.6" opacity=".8"/>
        <path d="M137 120 Q131 140 136 160 M27 120 Q33 140 28 160" fill="none" stroke="#2a1235" stroke-width="1.4"/>
        <circle cx="82" cy="114" r="15" fill="none" stroke="#d9d0e2" stroke-width="1.4" opacity=".75"/>
        <path d="M88 101 A15 15 0 1 0 95 123 A11 11 0 1 1 88 101Z" fill="#e9e1ef"/>
        <path d="M74 98 L80 130" stroke="#d9dce6" stroke-width="2.2"/><path d="M70 104 L82 102" stroke="#d9dce6" stroke-width="2.2"/><path d="M79 125 l1 7 1.6-6.4z" fill="#d9dce6"/>
        <path d="M100 100 l1.2 2.6 2.8 .3 -2.1 1.9 .6 2.8 -2.5-1.4 -2.5 1.4 .6-2.8 -2.1-1.9 2.8-.3z M64 124 l.9 1.9 2 .2 -1.5 1.4 .4 2 -1.8-1 -1.8 1 .4-2 -1.5-1.4 2-.2z" fill="#e47fb4"/>
        <text x="82" y="144" text-anchor="middle" font-family="UnifrakturMaguntia,serif" font-size="12" fill="#e9c6e0">midnight</text>
        <path d="M46 152 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0 a3 3 0 0 0 6 0" fill="none" stroke="#14061f" stroke-width="1.4"/>`,
   html:`<span class="meta">SHE / HER ✦ MONTREAL AREA, QC</span>
         <p>I'm <b>Chloe</b>, a <b>Computer Science Technology</b> student at <b>John Abbott College</b>, graduating in 2027. Technology has been a big part of my life since I was a child, and it's what drives me to build a career in computer science and become a successful woman in STEM. I'm focused on <b>web programming</b> and <b>networking</b>, and I tend to take the lead in my school projects.</p>
         <p><b>What I'm looking for:</b> an internship (stage) in web development or networking, where I can build real products with a team and keep growing my skills.</p>
         <div class="chips"><span class="chip">Web programming</span><span class="chip">Networking</span><span class="chip">Bilingual EN / FR</span><span class="chip">Team leadership</span></div>`},
  {id:"school",label:"SCHOOLING",size:"SCHOOL UNIFORM SHIRT ✦ EDUCATION",title:"Schooling",
   svg:`<path d="M36 60 L64 50 L82 62 L100 50 L128 60 L148 110 L129 118 L122 106 V196 H42 V106 L35 118 L16 110 Z" fill="#faf8fc" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M148 110 L129 118 L126 110 L144 102 Z M16 110 L35 118 L38 110 L20 102 Z" fill="#ece8f1" stroke="#14061f" stroke-width="1.2"/>
        <path d="M64 50 L82 62 L72 78 Z M100 50 L82 62 L92 78 Z" fill="#14061f" stroke="#14061f" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M78 62 H86 L87.5 70 L82 74 L76.5 70 Z" fill="url(#stripes)" stroke="#14061f" stroke-width="1"/>
        <path d="M79 73 H85 L92 150 L83 160 L74 150 Z" fill="url(#stripes)" stroke="#14061f" stroke-width="1.2" stroke-linejoin="round" transform="rotate(4 82 73)"/>
        <g fill="#14061f"><circle cx="94" cy="96" r="1.6"/><circle cx="94" cy="118" r="1.6"/><circle cx="94" cy="140" r="1.6"/><circle cx="94" cy="162" r="1.6"/><circle cx="94" cy="184" r="1.6"/></g>
        <path d="M96 78 V196" stroke="#b9aec4" stroke-width="1.2"/>
        <rect x="102" y="94" width="16" height="16" rx="1.5" fill="none" stroke="#b9aec4" stroke-width="1.3"/>
        <circle cx="110" cy="100" r="4.5" fill="#e47fb4" stroke="#14061f" stroke-width="1"/><path d="M110 103 C107 101 107.6 98.4 110 99.8 C112.4 98.4 113 101 110 103Z" fill="#14061f"/>
        <g stroke="#d9dce6" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M50 120 L62 117"/><circle cx="63.5" cy="116.6" r="1.6"/></g>
        <path d="M42 186 Q60 192 82 186 Q104 192 122 186" fill="none" stroke="#b9aec4" stroke-width="1.2"/>`,
   html:`<div class="card"><span class="meta">AUG 2024 – PRESENT ✦ GRADUATING 2027</span><h3>Computer Science Technology, John Abbott College</h3><p>Sainte-Anne-de-Bellevue, QC. On the Dean's List in Fall 2024 and Winter 2025. Skills built here include Python, Kotlin, C#, JavaScript, TypeScript, React, MongoDB, SQL, Linux, Git, Jira and Agile / Scrum.</p><p><b>Activities:</b> Robotics (Fall 2024), where I helped design the project's website and built its video page, and Rotaract Charity (2024 – 2026), where I help organize fundraising events.</p></div>
         <div class="card"><span class="meta">SEPT 2019 – JUNE 2024 ✦ D.E.S.</span><h3>École secondaire du Chêne-Bleu</h3><p>Pincourt, QC. Secondary school diploma (D.E.S.).</p><p><b>Activities:</b> Fab Lab IoT club.</p></div>
         <div class="chips"><span class="chip">Web programming</span><span class="chip">Networking</span><span class="chip">Databases</span><span class="chip">Software development</span></div>`},
  {id:"projects",label:"PROJECTS",size:"PINK PLAID MINI ✦ STUDDED BELT",title:"Projects",
   svg:`<path d="M44 62 H120 L144 186 H20 Z" fill="url(#plaidPink)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M58 76 L44 186 M70 76 L62 186 M82 76 L82 186 M94 76 L102 186 M106 76 L120 186" stroke="#14061f" stroke-width="1.3" opacity=".45"/>
        <path d="M44 186 L50 176 L56 186 M62 186 L66 176 L72 186 M92 186 L98 176 L102 186 M112 186 L116 176 L122 186" fill="none" stroke="#14061f" stroke-width="1" opacity=".5"/>
        <path d="M20 186 H144" stroke="#14061f" stroke-width="2"/>
        <rect x="36" y="60" width="92" height="14" rx="2" fill="#14061f"/>
        <g fill="#d9dce6" stroke="#14061f" stroke-width=".6"><path d="M46 63 l3 4 -3 4 -3 -4z"/><path d="M56 63 l3 4 -3 4 -3 -4z"/><path d="M66 63 l3 4 -3 4 -3 -4z"/><path d="M98 63 l3 4 -3 4 -3 -4z"/><path d="M108 63 l3 4 -3 4 -3 -4z"/><path d="M118 63 l3 4 -3 4 -3 -4z"/></g>
        <rect x="73" y="58" width="18" height="18" rx="2" fill="none" stroke="#d9dce6" stroke-width="2.6"/><path d="M82 60 V74" stroke="#d9dce6" stroke-width="2"/>
        <path d="M40 76 Q48 114 76 122 Q100 114 110 76" fill="none" stroke="#d9dce6" stroke-width="2.2" stroke-dasharray="3.5 2"/>
        <path d="M48 76 Q58 98 78 102" fill="none" stroke="#d9dce6" stroke-width="1.8" stroke-dasharray="3 2"/>
        <path d="M76 128 C70 123 72 118 76 121 C80 118 82 123 76 128Z" fill="#c2124f" stroke="#14061f" stroke-width="1"/><path d="M76 122 V117" stroke="#d9dce6" stroke-width="1.4"/>
        <g stroke="#d9dce6" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M112 150 L125 153"/><circle cx="126.5" cy="153.5" r="1.8"/></g>`,
   html:``},
  {id:"skills",label:"SKILLS",size:"LACE-UP CORSET ✦ INDIGO",title:"Tech Stack",
   svg:`<path d="M60 57 L56 78 M104 57 L108 78" stroke="#14061f" stroke-width="1.6"/>
        <path d="M44 78 Q63 66 82 80 Q101 66 120 78 L126 168 L82 186 L38 168 Z" fill="#2f2a72" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M56 76 L50 172 M108 76 L114 172 M68 74 L66 180 M96 74 L98 180" stroke="#4d47a8" stroke-width="2"/>
        <path d="M44 78 Q63 66 82 80 Q101 66 120 78" fill="none" stroke="#14061f" stroke-width="5" stroke-dasharray="1.5 2.5" stroke-linecap="round"/>
        <path d="M76 82 V164 M88 82 V164" stroke="#14061f" stroke-width="1.2" opacity=".6"/>
        <path d="M76 90 L88 104 M88 90 L76 104" stroke="#f3eef3" stroke-width="1.6"/><path d="M76 104 L88 118 M88 104 L76 118" stroke="#f3eef3" stroke-width="1.6"/><path d="M76 118 L88 132 M88 118 L76 132" stroke="#f3eef3" stroke-width="1.6"/><path d="M76 132 L88 146 M88 132 L76 146" stroke="#f3eef3" stroke-width="1.6"/><path d="M76 146 L88 160 M88 146 L76 160" stroke="#f3eef3" stroke-width="1.6"/>
        <g fill="#d9dce6" stroke="#14061f" stroke-width=".8"><circle cx="76" cy="90" r="2"/><circle cx="88" cy="90" r="2"/><circle cx="76" cy="104" r="2"/><circle cx="88" cy="104" r="2"/><circle cx="76" cy="118" r="2"/><circle cx="88" cy="118" r="2"/><circle cx="76" cy="132" r="2"/><circle cx="88" cy="132" r="2"/><circle cx="76" cy="146" r="2"/><circle cx="88" cy="146" r="2"/><circle cx="76" cy="160" r="2"/><circle cx="88" cy="160" r="2"/></g>
        <path d="M82 164 q-8 8 -5 18 M82 164 q8 8 5 18" fill="none" stroke="#f3eef3" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M82 186 l3.5 4.5 -3.5 6 -3.5 -6z" fill="#c2124f" stroke="#14061f" stroke-width="1"/>`,
   html:`<span class="meta">PROGRAMMING LANGUAGES</span>
         <div class="chips"><span class="chip">Python</span><span class="chip">Kotlin</span><span class="chip">C#</span><span class="chip">JavaScript</span><span class="chip">TypeScript</span><span class="chip">HTML</span><span class="chip">CSS</span><span class="chip">SQL</span><span class="chip">Bash</span></div>
         <span class="meta">FRAMEWORKS</span>
         <div class="chips"><span class="chip">React</span><span class="chip">Jetpack Compose</span><span class="chip">WPF / .NET</span></div>
         <span class="meta">DATA &amp; SYSTEMS</span>
         <div class="chips"><span class="chip">MongoDB</span><span class="chip">Microsoft SQL Server</span><span class="chip">Linux</span></div>
         <span class="meta">WORKFLOW</span>
         <div class="chips"><span class="chip">Git</span><span class="chip">Jira</span><span class="chip">Agile</span><span class="chip">Scrum</span><span class="chip">Working on existing codebases</span></div>
         <span class="meta">SPOKEN LANGUAGES</span>
         <div class="chips"><span class="chip">English</span><span class="chip">French</span></div>
         <span class="meta">CREATIVE &amp; OFFICE</span>
         <div class="chips"><span class="chip">Adobe Photoshop</span><span class="chip">Adobe Premiere Pro</span><span class="chip">Excel</span><span class="chip">Word</span><span class="chip">PowerPoint</span><span class="chip">Outlook</span></div>`},
  {id:"awards",label:"ACHIEVEMENTS",size:"FRILLY RUFFLE MINI ✦ FIVE LAYERS + TULLE",title:"Achievements",
   svg:`<path d="M26 136 H138 L144 160 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 Z" fill="#1b1022" stroke="#14061f" stroke-width="1.3" stroke-linejoin="round"/><path d="M40.7 139 q2 12.0 0 22.0 M61.3 139 q2 12.0 0 22.0 M82.0 139 q2 12.0 0 22.0 M102.7 139 q2 12.0 0 22.0 M123.3 139 q2 12.0 0 22.0" fill="none" stroke="#3a2a48" stroke-width="1.1" stroke-linecap="round"/><path d="M144 160 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0 a3.44 3.44 0 0 1 -6.89 0" fill="none" stroke="#6b5a78" stroke-width="1.4" stroke-dasharray="1.5 2"/>
        <path d="M30 126 H134 L139 150 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 Z" fill="#f1ebf3" stroke="#14061f" stroke-width="1.3" stroke-linejoin="round"/><path d="M44.0 129 q2 12.0 0 22.0 M63.0 129 q2 12.0 0 22.0 M82.0 129 q2 12.0 0 22.0 M101.0 129 q2 12.0 0 22.0 M120.0 129 q2 12.0 0 22.0" fill="none" stroke="#c9bfd2" stroke-width="1.1" stroke-linecap="round"/><path d="M139 150 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0 a3.56 3.56 0 0 1 -7.12 0" fill="none" stroke="#14061f" stroke-width="1.4" stroke-dasharray="1.5 2"/>
        <path d="M34 110 H130 L135 134 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 Z" fill="#1b1022" stroke="#14061f" stroke-width="1.3" stroke-linejoin="round"/><path d="M46.7 113 q2 12.0 0 22.0 M64.3 113 q2 12.0 0 22.0 M82.0 113 q2 12.0 0 22.0 M99.7 113 q2 12.0 0 22.0 M117.3 113 q2 12.0 0 22.0" fill="none" stroke="#3a2a48" stroke-width="1.1" stroke-linecap="round"/><path d="M135 134 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0 a3.53 3.53 0 0 1 -7.07 0" fill="none" stroke="#e9e1ef" stroke-width="1.4" stroke-dasharray="1.5 2"/>
        <path d="M38 94 H126 L130 118 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 Z" fill="#f1ebf3" stroke="#14061f" stroke-width="1.3" stroke-linejoin="round"/><path d="M50.0 97 q2 12.0 0 22.0 M66.0 97 q2 12.0 0 22.0 M82.0 97 q2 12.0 0 22.0 M98.0 97 q2 12.0 0 22.0 M114.0 97 q2 12.0 0 22.0" fill="none" stroke="#c9bfd2" stroke-width="1.1" stroke-linecap="round"/><path d="M130 118 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0 a3.43 3.43 0 0 1 -6.86 0" fill="none" stroke="#14061f" stroke-width="1.4" stroke-dasharray="1.5 2"/>
        <path d="M42 78 H122 L126 102 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 Z" fill="#1b1022" stroke="#14061f" stroke-width="1.3" stroke-linejoin="round"/><path d="M52.7 81 q2 12.0 0 22.0 M67.3 81 q2 12.0 0 22.0 M82.0 81 q2 12.0 0 22.0 M96.7 81 q2 12.0 0 22.0 M111.3 81 q2 12.0 0 22.0" fill="none" stroke="#3a2a48" stroke-width="1.1" stroke-linecap="round"/><path d="M126 102 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0 a3.38 3.38 0 0 1 -6.77 0" fill="none" stroke="#e9e1ef" stroke-width="1.4" stroke-dasharray="1.5 2"/>
        <path d="M46 64 H118 L121 86 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 Z" fill="#f1ebf3" stroke="#14061f" stroke-width="1.3" stroke-linejoin="round"/><path d="M56.0 67 q2 11.0 0 20.0 M69.0 67 q2 11.0 0 20.0 M82.0 67 q2 11.0 0 20.0 M95.0 67 q2 11.0 0 20.0 M108.0 67 q2 11.0 0 20.0" fill="none" stroke="#c9bfd2" stroke-width="1.1" stroke-linecap="round"/><path d="M121 86 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0 a3.55 3.55 0 0 1 -7.09 0" fill="none" stroke="#14061f" stroke-width="1.4" stroke-dasharray="1.5 2"/>
        <path d="M38 98 Q82 104 126 98" fill="none" stroke="#e47fb4" stroke-width="2.2"/>
        <path d="M30 130 Q82 137 134 130" fill="none" stroke="#e47fb4" stroke-width="2.2"/>
        <rect x="44" y="58" width="76" height="9" rx="1.5" fill="#14061f"/>
        <path d="M82 63 q-9 -7 -12 1 q3 7 12 -1 q9 -7 12 1 q-3 7 -12 -1z" fill="#e47fb4" stroke="#14061f" stroke-width="1"/>
        <path d="M82 63 l-6 13 M82 63 l6 13" stroke="#e47fb4" stroke-width="2.4" stroke-linecap="round"/>
        <circle cx="82" cy="63" r="2.2" fill="#c2124f" stroke="#14061f" stroke-width=".8"/>
        <g fill="#d9dce6" stroke="#14061f" stroke-width="1"><rect x="44" y="52" width="8" height="10" rx="1.5"/><rect x="112" y="52" width="8" height="10" rx="1.5"/></g>`,
   html:`<div class="card"><span class="meta">FALL 2024 ✦ WINTER 2025</span><h3>Dean's List, John Abbott College</h3><p>Two semesters on the Dean's List.</p></div>
         <div class="card"><span class="meta">HACKATHON ✦ 2026</span><h3>Participant, JAC Hacks 2026</h3><p>An overnight, 24-hour coding challenge run by John Abbott College's Computer Science department, as part of Major League Hacking (MLH).</p></div>
         <div class="card"><span class="meta">LINKEDIN LEARNING ✦ 2026</span><h3>Ace Your Remote Interviews: Tips for Virtual Candidates</h3><p>Madecraft and Brittany Hayles</p></div>
         <div class="card"><span class="meta">LINKEDIN LEARNING</span><h3>Mastering Common Interview Questions</h3></div>
         <div class="card"><span class="meta">LINKEDIN LEARNING</span><h3>How to Rock an Interview</h3></div>
         <div class="chips"><span class="chip">Hackathons</span><span class="chip">Interview preparation</span><span class="chip">Remote work</span></div>`},
  {id:"hobbies",label:"EXPERIENCE",size:"RIPPED FISHNETS ✦ ARM WARMER",title:"Work Experience",
   svg:`<path d="M68 58 H92 L89 150 H71 Z" fill="url(#stripes)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M71 150 H89 L90 158 H70 Z" fill="#14061f"/><ellipse cx="80" cy="134" rx="3.5" ry="5" fill="#2a1838" stroke="#14061f" stroke-width="1"/>
        <path d="M42 58 H62 L59 182 H45 Z" fill="#d9b9a0" opacity=".28"/><path d="M42 58 H62 L59 182 H45 Z" fill="url(#fishnetL)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M102 58 H122 L119 178 H105 Z" fill="#d9b9a0" opacity=".28"/><path d="M102 58 H122 L119 178 H105 Z" fill="url(#fishnetL)" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M47 104 q4.5 -3.5 9 1.4000000000000001 q-0.9 7.700000000000001 -4.05 12.6 q-4.95 -3.5 -4.95 -14z" fill="#2a0b47" stroke="#14061f" stroke-width=".8"/><path d="M48 108.2 l7.5 1.68 M48.5 112.4 l6.5 -1.12" stroke="#e9dff0" stroke-width=".8" stroke-linecap="round" opacity=".8"/><path d="M50 150 q3.5 -2.75 7 1.1 q-0.7000000000000001 6.050000000000001 -3.15 9.9 q-3.8500000000000005 -2.75 -3.8500000000000005 -11z" fill="#2a0b47" stroke="#14061f" stroke-width=".8"/><path d="M51 153.3 l5.5 1.3199999999999998 M51.5 156.6 l4.5 -0.88" stroke="#e9dff0" stroke-width=".8" stroke-linecap="round" opacity=".8"/><path d="M108 88 q4.0 -3.0 8 1.2000000000000002 q-0.8 6.6000000000000005 -3.6 10.8 q-4.4 -3.0 -4.4 -12z" fill="#2a0b47" stroke="#14061f" stroke-width=".8"/><path d="M109 91.6 l6.5 1.44 M109.5 95.2 l5.5 -0.96" stroke="#e9dff0" stroke-width=".8" stroke-linecap="round" opacity=".8"/><path d="M106 134 q5.0 -3.75 10 1.5 q-1.0 8.25 -4.5 13.5 q-5.5 -3.75 -5.5 -15z" fill="#2a0b47" stroke="#14061f" stroke-width=".8"/><path d="M107 138.5 l8.5 1.7999999999999998 M107.5 143.0 l7.5 -1.2" stroke="#e9dff0" stroke-width=".8" stroke-linecap="round" opacity=".8"/>
        <path d="M45 182 a1.75 1.75 0 0 0 3.5 0 a1.75 1.75 0 0 0 3.5 0 a1.75 1.75 0 0 0 3.5 0 a1.75 1.75 0 0 0 3.5 0" fill="none" stroke="#14061f" stroke-width="1.2"/><path d="M105 178 a1.75 1.75 0 0 0 3.5 0 a1.75 1.75 0 0 0 3.5 0 a1.75 1.75 0 0 0 3.5 0 a1.75 1.75 0 0 0 3.5 0" fill="none" stroke="#14061f" stroke-width="1.2"/>
        <rect x="41" y="58" width="22" height="11" fill="#14061f"/><path d="M41 69 a2.75 2.75 0 0 0 5.5 0 a2.75 2.75 0 0 0 5.5 0 a2.75 2.75 0 0 0 5.5 0 a2.75 2.75 0 0 0 5.5 0" fill="#14061f"/>
        <rect x="101" y="58" width="22" height="11" fill="#14061f"/><path d="M101 69 a2.75 2.75 0 0 0 5.5 0 a2.75 2.75 0 0 0 5.5 0 a2.75 2.75 0 0 0 5.5 0 a2.75 2.75 0 0 0 5.5 0" fill="#14061f"/>
        <path d="M52 63 q-5 -4 -7 1 q2 4 7 -1 q5 -4 7 1 q-2 4 -7 -1z M112 63 q-5 -4 -7 1 q2 4 7 -1 q5 -4 7 1 q-2 4 -7 -1z" fill="#e47fb4"/>
        <g transform="translate(52 86) scale(1)"><circle r="3.6" fill="#14061f"/><rect x="-2.2" y="2" width="4.4" height="2.6" rx=".6" fill="#14061f"/><circle cx="-1.3" cy="-.2" r=".9" fill="#e9e1ef"/><circle cx="1.3" cy="-.2" r=".9" fill="#e9e1ef"/></g><g transform="translate(53 130) scale(0.9)"><circle r="3.6" fill="#14061f"/><rect x="-2.2" y="2" width="4.4" height="2.6" rx=".6" fill="#14061f"/><circle cx="-1.3" cy="-.2" r=".9" fill="#e9e1ef"/><circle cx="1.3" cy="-.2" r=".9" fill="#e9e1ef"/></g><g transform="translate(54 170) scale(0.8)"><circle r="3.6" fill="#14061f"/><rect x="-2.2" y="2" width="4.4" height="2.6" rx=".6" fill="#14061f"/><circle cx="-1.3" cy="-.2" r=".9" fill="#e9e1ef"/><circle cx="1.3" cy="-.2" r=".9" fill="#e9e1ef"/></g><g transform="translate(113 112) scale(1)"><circle r="3.6" fill="#14061f"/><rect x="-2.2" y="2" width="4.4" height="2.6" rx=".6" fill="#14061f"/><circle cx="-1.3" cy="-.2" r=".9" fill="#e9e1ef"/><circle cx="1.3" cy="-.2" r=".9" fill="#e9e1ef"/></g><g transform="translate(112 158) scale(0.85)"><circle r="3.6" fill="#14061f"/><rect x="-2.2" y="2" width="4.4" height="2.6" rx=".6" fill="#14061f"/><circle cx="-1.3" cy="-.2" r=".9" fill="#e9e1ef"/><circle cx="1.3" cy="-.2" r=".9" fill="#e9e1ef"/></g>`,
   html:`<div class="card"><span class="meta">AUG 2026 – PRESENT ✦ PART-TIME</span><h3>Team Member, Poulet Rouge</h3><p>L'Île-Perrot, QC. I prepare custom meals in a fast-paced restaurant that's focused on great customer service. I serve over 50 customers a day in English and French, answering questions and resolving issues quickly, as part of a team of 5 to 6.</p></div>
         <div class="card"><span class="meta">JAN – FEB 2025 ✦ SEASONAL</span><h3>Textbook Making, John Abbott Printing Services</h3><p>Sainte-Anne-de-Bellevue, QC. I bound, coiled and hole-punched over 20 textbooks a day, working both on my own and with the team.</p></div>
         <div class="chips"><span class="chip">Customer service</span><span class="chip">Teamwork</span><span class="chip">Bilingual communication</span><span class="chip">Working under pressure</span></div>`}
];
const ACCESSORIES=[
  {id:"contact",label:"FLIP PHONE",size:"GET IN TOUCH ✦ ENQUIRIES WELCOME",title:"Contact",
   svg:`<svg viewBox="0 0 60 100" aria-hidden="true"><rect x="8" y="4" width="44" height="44" rx="10" fill="#c7a6ff" stroke="${INK}" stroke-width="3"/><rect x="15" y="11" width="30" height="24" rx="3" fill="#c9f5c0" stroke="${INK}" stroke-width="2"/><rect x="8" y="50" width="44" height="46" rx="10" fill="#c7a6ff" stroke="${INK}" stroke-width="3"/><g fill="#fff" stroke="${INK}" stroke-width="1.5"><circle cx="20" cy="62" r="3.5"/><circle cx="30" cy="62" r="3.5"/><circle cx="40" cy="62" r="3.5"/><circle cx="20" cy="74" r="3.5"/><circle cx="30" cy="74" r="3.5"/><circle cx="40" cy="74" r="3.5"/><circle cx="20" cy="86" r="3.5"/><circle cx="30" cy="86" r="3.5"/><circle cx="40" cy="86" r="3.5"/></g><path d="M50 6 l6 -4" stroke="${INK}" stroke-width="3"/></svg>`,
   html:`<div class="phone-screen">NEW MSG (1)<br>&gt; chloecopping29@gmail.com</div>
         <button class="pill copy" id="copyEmail">copy email</button>
         <a class="pill" href="https://www.linkedin.com/in/chloe-copping-3a1131380" target="_blank" rel="noopener">connect on LinkedIn ↗</a>
         <a class="pill" href="https://github.com/chloecopping" target="_blank" rel="noopener">GitHub ↗</a>`},
  {id:"playlist",label:"HOBBIES",size:"BURNED ✦ HOBBIES + COMMUNITY",title:"Hobbies & Community",
   svg:`<svg viewBox="0 0 90 90" aria-hidden="true"><defs><linearGradient id="cd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd1f0"/><stop offset=".35" stop-color="#c9f0ff"/><stop offset=".65" stop-color="#e5d4ff"/><stop offset="1" stop-color="#fff6c9"/></linearGradient></defs><circle cx="45" cy="45" r="40" fill="url(#cd)" stroke="${INK}" stroke-width="3"/><circle cx="45" cy="45" r="12" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="45" cy="45" r="4" fill="#e9dcff" stroke="${INK}" stroke-width="2"/><path d="M24 30 Q30 20 42 18" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`,
   html:`<p>Outside of school and work, here's what keeps me creative and involved.</p>
         <div class="card"><span class="meta">VOLUNTEERING ✦ FALL 2025</span><h3>Volunteer, Starlight event (Rotaract)</h3><p>We built themed rooms and handed out candy to children with disabilities who couldn't take part in Halloween.</p></div>
         <div class="card"><span class="meta">COMMUNITY ✦ 2024 – 2026</span><h3>Rotaract Charity</h3><p>I help organize fundraising events.</p></div>
         <div class="card"><span class="meta">LEADERSHIP</span><h3>Taking the lead in team projects</h3><p>In group projects, like the Innovation Hub's Active Portfolio app, I usually take on the leadership role.</p></div>
         <div class="card"><span class="meta">HOBBIES</span><h3>Reading, cooking and drawing</h3></div>
         <div class="chips"><span class="chip">Reading</span><span class="chip">Cooking</span><span class="chip">Drawing</span></div>`},
  {id:"resume",label:"RESUME",size:"BAGUETTE ✦ HOLDS ESSENTIALS",title:"Resume",
   svg:`<svg viewBox="0 0 110 80" aria-hidden="true"><path d="M30 30 Q55 -6 80 30" fill="none" stroke="#e3e6ee" stroke-width="4" stroke-dasharray="6 3"/><rect x="6" y="28" width="98" height="46" rx="14" fill="#ff1fa9" stroke="${INK}" stroke-width="3"/><path d="M6 46 H104" stroke="${INK}" stroke-width="2" stroke-dasharray="4 4"/><rect x="46" y="40" width="18" height="12" rx="3" fill="#e3e6ee" stroke="${INK}" stroke-width="2"/></svg>`,
   html:`<a class="pill" href="CoppingChloe-CV.pdf" target="_blank" rel="noopener">download my CV (PDF) ↗</a>
         <div class="card"><span class="meta">EDUCATION</span><h3>Computer Science Technology, John Abbott College (2024 – 2027)</h3><p>D.E.S., École secondaire du Chêne-Bleu (2019 – 2024)</p></div>
         <div class="card"><span class="meta">WORK</span><h3>Team Member, Poulet Rouge (2026 – present)</h3><p>Textbook Making, John Abbott Printing Services (2025)</p></div>
         <div class="card"><span class="meta">PROJECTS</span><h3>Innovation Hub: Active Portfolio (Kotlin) and Theatre Ticketing System (React)</h3><p>Man Fairy (JavaScript), Pokémon battle game (C# / WPF), Harry Potter site (JavaScript)</p></div>
         <div class="card"><span class="meta">STACK</span><h3>Python, Kotlin, C#, JS / TS, React, MongoDB, SQL, Linux, Git</h3></div>
         <div class="card"><span class="meta">ACHIEVEMENTS</span><h3>Dean's List (Fall 2024, Winter 2025) · JAC Hacks 2026 · 3 LinkedIn Learning certificates</h3></div>`}
];
/* Projects come from _data/projects.yml. Jekyll (GitHub Pages) writes them into index.html as JSON,
   and this builds the cards for the Projects panel. */
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
(function(){
  const p=PIECES.find(x=>x.id==="projects");
  let list=null;
  try{ list=JSON.parse(document.getElementById("projects-data").textContent); }catch(e){}
  if(!Array.isArray(list)){
    p.html=`<p class="note">Projects appear when Jekyll builds the site (on GitHub Pages, or locally with bundle exec jekyll serve).</p>`;
    return;
  }
  p.html=list.map(x=>`<div class="card">
      <span class="meta">${esc(x.course)} ✦ ${esc(x.team)}</span>
      <h3>${esc(x.title)}</h3>
      <p>${esc(x.summary)}</p>
      <p><b>My part:</b> ${esc(x.role)}</p>
      <div class="chips">${(x.stack||[]).map(t=>`<span class="chip">${esc(t)}</span>`).join("")}</div>
      ${x.repo||x.video?`<div class="links">${x.repo?`<a class="pill" href="${esc(x.repo)}" target="_blank" rel="noopener">view the code on GitHub ↗</a>`:""}${x.video?`<a class="pill" href="${esc(x.video)}" target="_blank" rel="noopener">▶ watch the pitch</a>`:""}</div>`:""}
    </div>`).join("");
})();

const ALL=[...PIECES,...ACCESSORIES];

const track=document.getElementById("track"), shelf=document.getElementById("shelf");
track.innerHTML=PIECES.map((p,i)=>`<button class="piece" role="listitem" data-id="${p.id}" style="animation-delay:${i*.1}s"><svg viewBox="0 0 164 230" aria-hidden="true">${hanger}<g filter="url(#cloth)">${p.svg}</g></svg><span class="tag">${p.label}</span></button>`).join("");
shelf.innerHTML=ACCESSORIES.filter(a=>a.id!=="contact").map(a=>`<button class="acc" role="listitem" data-id="${a.id}">${a.svg}<span class="tag">${a.label}</span></button>`).join("");

const closet=document.getElementById("closet"), toggle=document.getElementById("toggle");
function setOpen(o){
  closet.classList.toggle("open",o);
  toggle.textContent=o?"close the doors":"open the doors";
  document.querySelectorAll(".door").forEach(d=>d.setAttribute("aria-hidden",o));
}
document.getElementById("doorL").onclick=document.getElementById("doorR").onclick=()=>setOpen(true);
toggle.onclick=()=>setOpen(!closet.classList.contains("open"));

/* browsing: the arrows move the highlight round the rail in a loop.
   The clothes never leave the rail; the one you land on sways on its hook. */
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
let cur=0;
function setActive(i,swing=true){
  const kids=[...track.children];
  cur=(i+kids.length)%kids.length;
  kids.forEach((k,j)=>k.classList.toggle("active",j===cur));
  const k=kids[cur];
  if(swing&&!reduce){k.classList.remove("sway");void k.offsetWidth;k.classList.add("sway");}
  /* slide the rail so the chosen outfit is centred (only the rail scrolls, never the page) */
  track.scrollTo({left:k.offsetLeft-(track.clientWidth-k.offsetWidth)/2,behavior:reduce||!swing?"auto":"smooth"});
}
track.addEventListener("animationend",e=>{if(e.animationName==="sway")e.target.classList.remove("sway")});
setActive(cur,false);
document.getElementById("prev").onclick=()=>setActive(cur-1);
document.getElementById("next").onclick=()=>setActive(cur+1);

/* tag panel */
const panel=document.getElementById("panel"), scrim=document.getElementById("scrim");
let lastFocus=null;
function openPanel(id){
  const it=ALL.find(x=>x.id===id); if(!it) return;
  lastFocus=document.activeElement;
  document.getElementById("panelTitle").textContent=it.title;
  document.getElementById("panelSize").textContent=it.size;
  document.getElementById("panelBody").innerHTML=it.html;
  panel.hidden=scrim.hidden=false;
  document.getElementById("close").focus();
  if(location.hash!=="#"+id) history.replaceState(null,"","#"+id);
  const c=document.getElementById("copyEmail");
  if(c) c.onclick=()=>{
    const t="chloecopping29@gmail.com";
    navigator.clipboard.writeText(t).then(()=>c.textContent="copied ✦").catch(()=>{
      const r=document.createRange();r.selectNodeContents(document.querySelector(".phone-screen"));
      const s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent="selected, press ctrl+c";
    });
  };
}
function closePanel(){
  panel.hidden=scrim.hidden=true;
  history.replaceState(null,"",location.pathname+location.search);
  lastFocus&&lastFocus.focus();
}
document.getElementById("close").onclick=closePanel; scrim.onclick=closePanel;
track.addEventListener("click",e=>{const b=e.target.closest(".piece");if(b)openPanel(b.dataset.id)});
shelf.addEventListener("click",e=>{const b=e.target.closest(".acc");if(b)openPanel(b.dataset.id)});
document.getElementById("buddy").onclick=()=>openPanel("contact");

/* floating glow motes inside the closet */
(function(){
  const cv=document.getElementById("motes"), ctx=cv.getContext("2d");
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const cols=["255,90,200","180,110,255","255,255,255"];
  let W=0,H=0,dots=[];
  function size(){
    const r=closet.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2);
    W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);
    if(!dots.length) dots=Array.from({length:38},()=>({x:Math.random()*W,y:Math.random()*H,r:1+Math.random()*2.6,s:.15+Math.random()*.45,w:Math.random()*6.28,c:cols[Math.floor(Math.random()*3)]}));
  }
  function frame(t){
    ctx.clearRect(0,0,W,H);
    for(const p of dots){
      if(!still){p.y-=p.s;p.x+=Math.sin(t/1400+p.w)*.25;if(p.y<-10){p.y=H+10;p.x=Math.random()*W}}
      const a=.55+.45*Math.sin(t/600+p.w), g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);
      g.addColorStop(0,`rgba(${p.c},${.9*a})`);g.addColorStop(1,`rgba(${p.c},0)`);
      ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*5,0,6.28);ctx.fill();
    }
    if(!still) requestAnimationFrame(frame);
  }
  size(); new ResizeObserver(size).observe(closet); requestAnimationFrame(frame);
})();

document.addEventListener("keydown",e=>{
  if(!panel.hidden){ if(e.key==="Escape") closePanel(); return; }
  if(!closet.classList.contains("open")) return;
  if(e.key==="ArrowRight"){e.preventDefault();setActive(cur+1)}
  if(e.key==="ArrowLeft"){e.preventDefault();setActive(cur-1)}
});

/* open on load, and honour #about style links */
function fromHash(){const id=location.hash.slice(1); if(ALL.some(x=>x.id===id)){setOpen(true);openPanel(id)}}
window.addEventListener("hashchange",fromHash);
setOpen(false);
setTimeout(()=>{setOpen(true);fromHash()},matchMedia("(prefers-reduced-motion:reduce)").matches?0:700);

/* background music: a dreamy lo-fi loop made live with the Web Audio API (no files to load).
   Browsers only allow sound after a click, so it starts from the CD button. */
(function(){
  const btn=document.getElementById("music"), label=document.getElementById("musicLabel");
  let ctx=null, master, wet, timer=null, step=0, next=0, playing=false;
  const BPM=82, EIGHTH=60/BPM/2;
  const mtof=m=>440*Math.pow(2,(m-69)/12);
  /* Am9 - Fmaj7 - Cmaj7 - Em7, one chord per bar */
  const PROG=[[57,60,64,67,71],[53,57,60,64,69],[48,55,59,64,67],[52,55,59,62,66]];
  const ARP=[0,2,4,3,1,3,4,2];
  function setup(){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain(); master.gain.value=.16;
    const lp=ctx.createBiquadFilter(); lp.type="lowpass"; lp.frequency.value=5200;
    master.connect(lp).connect(ctx.destination);
    /* soft echo for a dreamy room */
    const d=ctx.createDelay(1), fb=ctx.createGain(), wlp=ctx.createBiquadFilter();
    d.delayTime.value=EIGHTH*3; fb.gain.value=.32; wlp.type="lowpass"; wlp.frequency.value=2400;
    wet=ctx.createGain(); wet.gain.value=.35;
    wet.connect(d); d.connect(wlp).connect(fb).connect(d); wlp.connect(master);
  }
  function voice(type,freq,t,dur,vol,att,rel,cut,send){
    const o=ctx.createOscillator(), g=ctx.createGain(), f=ctx.createBiquadFilter();
    o.type=type; o.frequency.value=freq; f.type="lowpass"; f.frequency.value=cut;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(vol,t+att);
    g.gain.setValueAtTime(vol,t+Math.max(att,dur-rel)); g.gain.linearRampToValueAtTime(0,t+dur);
    o.connect(f).connect(g); g.connect(master); if(send) g.connect(wet);
    o.start(t); o.stop(t+dur+.05);
  }
  function noise(t,dur,vol,type,freq){
    const n=ctx.createBufferSource(), b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*dur),ctx.sampleRate), c=b.getChannelData(0);
    for(let i=0;i<c.length;i++) c[i]=Math.random()*2-1;
    const f=ctx.createBiquadFilter(), g=ctx.createGain();
    n.buffer=b; f.type=type; f.frequency.value=freq;
    g.gain.setValueAtTime(vol,t); g.gain.exponentialRampToValueAtTime(.001,t+dur);
    n.connect(f).connect(g).connect(master); n.start(t);
  }
  function kick(t){
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.frequency.setValueAtTime(120,t); o.frequency.exponentialRampToValueAtTime(42,t+.18);
    g.gain.setValueAtTime(.55,t); g.gain.exponentialRampToValueAtTime(.001,t+.32);
    o.connect(g).connect(master); o.start(t); o.stop(t+.35);
  }
  function play(i,t){
    const bar=Math.floor(i/8)%PROG.length, pos=i%8, ch=PROG[bar];
    if(pos===0){
      ch.forEach(m=>{ voice("sawtooth",mtof(m)*1.003,t,EIGHTH*8,.035,.6,.8,900,true); voice("triangle",mtof(m),t,EIGHTH*8,.045,.5,.8,1400,true); });
      voice("sine",mtof(ch[0]-12),t,EIGHTH*3.5,.22,.02,.3,600,false);
    }
    if(pos===4) voice("sine",mtof(ch[0]-12),t,EIGHTH*3.5,.2,.02,.3,600,false);
    voice("triangle",mtof(ch[ARP[pos]]+12),t,EIGHTH*1.6,.05,.005,EIGHTH*1.4,3200,true);
    if(pos===0||pos===4) kick(t);
    if(pos===2||pos===6) noise(t,.18,.09,"bandpass",1800);
    if(pos%2===1) noise(t,.05,.035,"highpass",7500);
  }
  function tick(){
    while(next<ctx.currentTime+.15){ play(step,next); step++; next+=EIGHTH; }
  }
  function set(on){
    playing=on; btn.classList.toggle("on",on); btn.setAttribute("aria-pressed",on);
    btn.setAttribute("aria-label",on?"Pause background music":"Play background music");
    label.textContent=on?"now playing":"play music ♪";
  }
  btn.addEventListener("click",async()=>{
    try{
      if(!ctx) setup();
      if(!playing){
        await ctx.resume(); next=ctx.currentTime+.08;
        master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(.16,ctx.currentTime);
        timer=setInterval(tick,25); set(true);
      }else{
        clearInterval(timer); timer=null; set(false);
        setTimeout(()=>{ if(!playing&&ctx) ctx.suspend(); },400);
      }
    }catch(e){ label.textContent="sound unavailable"; }
  });
})();
