CHLOE'S CLOSET - how to add your own info
==========================================

WHAT'S IN HERE
  This is a Jekyll site (Jekyll is the static site generator GitHub Pages uses).
  index.html          the page: title, closet, character, music button
  style.css           all the styling (colours, fonts, layout, animations)
  main.js             all the code and most of your section text
  _config.yml         Jekyll settings: site title and description
  _data/projects.yml  YOUR PROJECTS: Jekyll puts these into the Projects panel
  README.md           a short readme for the portfolio's GitHub repo
  README.txt          this guide (it isn't published on the site)
  Keep everything together in one folder.

HOW TO VIEW IT
  - Double-clicking index.html works for everything EXCEPT the Projects panel,
    which only fills in once Jekyll builds the site.
  - To see all of it, put it on GitHub Pages (steps at the bottom). The artifact
    preview from Claude also shows everything.

HOW TO EDIT IT
  1. Open the folder in VS Code, or open the files one at a time in Notepad.
  2. Use Ctrl+F to find the bits below and type over them.
  3. Save (Ctrl+S), then refresh the browser tab (F5) to see your changes.
  Tip: keep a copy of the original files in case something breaks.

WHERE YOUR INFO GOES (search for these words with Ctrl+F)

  Your name / big title  -> index.html, search  <h1>Chloe's<br>Closet</h1>
  The intro line under it and the scrolling banner are in index.html too.
  The browser-tab title and description -> _config.yml

  PROJECTS -> _data/projects.yml
    One block per project: title, course, team, summary, role, stack, repo, video.
    Paste a link to a short pitch video into  video: ""  and a "watch the pitch"
    button appears. Leave it as "" to hide the button.

  Everything else is in main.js. Each outfit on the rail is one section. Search for its id:
    id:"about"     About Me           (off-shoulder crop top)
    id:"school"    Schooling          (white uniform shirt)
    id:"projects"  Projects           (pink plaid mini) - text comes from _data/projects.yml
    id:"skills"    Tech Stack         (corset)
    id:"awards"    Achievements       (frilly mini) - certificates + hackathons
    id:"hobbies"   Work Experience    (fishnets)

  Shelf items:
    id:"playlist"  Hobbies            (the mix CD) - hobbies, volunteering, leadership
    id:"resume"    Resume             (the mini bag)

  Contact (the little character in the corner opens this):
    id:"contact"
    Your email is in TWO places: search  chloecopping29@gmail.com
    (the phone screen, and the copy button). Change both if it ever changes.

  For each section, only edit the text inside the html:`...` part.
    title:"..."   the big heading on the pop-up
    size:"..."    the little line above the heading (like a clothing tag)
    label:"..."   the tag under the outfit on the rail
    html:`...`    the content of the pop-up

  Useful building blocks you can copy inside html:`...`
    a card:   <div class="card"><span class="meta">2026</span><h3>Heading</h3><p>Some text.</p></div>
    a tag:    <span class="chip">Photoshop</span>   (put chips inside <div class="chips"> ... </div>)
    a link:   <a class="pill" href="https://example.com" target="_blank">my project</a>

  STILL TO FILL IN: the pitch video links in _data/projects.yml (video: "").
  Your CV is CoppingChloe-CV.pdf. To update it, replace that file with the new PDF (same name).

  Fun extras you can change:
    the scrolling banner at the top:   index.html, search  welcome to my closet
    the visitor counter:               index.html, search  000427
    the music speed:                   main.js,    search  const BPM=82   (higher = faster)
    the colours:                       style.css,  the --gloss / --baby / --wall lines near the top

WATCH OUT FOR
  - Keep the three dashed lines (---) at the very top of index.html. Jekyll needs them.
  - In projects.yml, keep the quotes around text and the two-space indent.
  - Don't delete the backtick characters  `  around html:`...` or svg:`...`
  - Inside html:`...` don't use a backtick yourself.
  - Keep the commas and } brackets between sections.
  If the page goes blank after an edit, press F12 > Console to see which line
  has the mistake, or undo your last change (Ctrl+Z) and save again.

PUTTING IT ON GITHUB PAGES (you do this part)
  1. On GitHub, create a new PUBLIC repo called  chloecopping.github.io
     (that name makes the site address https://chloecopping.github.io).
  2. Upload everything in this folder to it (Add file > Upload files, including
     the _data folder), or push it with git.
  3. Settings > Pages > Source: "Deploy from a branch", Branch: main, folder: / (root). Save.
  4. Wait a minute or two, then open https://chloecopping.github.io
  5. Submit that URL on LEA in a text file.
