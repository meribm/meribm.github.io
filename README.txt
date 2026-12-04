A LITTLE JOURNAL — personal journal by Meribel

Design concept
A Little Journal is a personal journal site styled like a vintage fashion magazine
crossed with an old commonplace book: an ivory paper ground, delicate double rules,
floral flourishes, sepia-treated plates and small editorial sections. The home page
is a warm welcome plus a "little things" collection; About Me is an editorial
interest page; Contact is a simple front-end note form.

Template credit
Adapted from the Quill template by uiCookies.

Palette ("vintage journal" — ivory, dusty rose, muted lavender and sage green)
  --ivory     #FBF6EE  warm page ground
  --paper     #F5EEE3  slightly deeper paper
  --card      #FFFDF8  cards and framed images
  --rose      #C58B98  dusty rose lines and floral marks
  --rose-deep #A96F7E  links and small accents
  --lavender  #A99BC0  muted lavender washes
  --sage      #93A98D  soft green notes and progress marks
  --ink       #4B3A41  soft plum-brown text
  --rule      #E5D6D3  hairline rules

Font pairing
  Cormorant Garamond — display headlines, navigation, labels and ornamental details
  EB Garamond        — body copy and reading text

Tech
Bootstrap 5 (self-hosted, relative paths), vanilla JS only (no jQuery), inline-SVG
icons only (no icon fonts), Google Fonts. Mobile-first 360-1440, semantic landmarks,
skip link, visible :focus-visible styles, prefers-reduced-motion honored. The contact
form is front-end only — point its handler at your provider to make it live.

Pages
  index.html    — home / journal intro and "little things"
  about.html    — About Me with five interest sections
  contact.html  — Contact page with a simple note form

File structure
  index.html
  about.html
  contact.html
  README.txt
  CREDITS.txt
  css/style.css
  css/vendor/bootstrap.min.css
  img/                  — credited Pexels photographs (see CREDITS.txt)
  scripts/main.js       — vanilla JS enhancements
  scripts/vendor/bootstrap.bundle.min.js
