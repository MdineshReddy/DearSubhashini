Dear Subhashinia — refactored React/Vite project

Styles are split by responsibility/page:
- src/base.css: shared letter/password/base styling
- src/app.css: app layout, password form, tabs, poem portal overrides
- src/miss.css: Miss letter styles
- src/mr.css: Mr letter styles
- src/us.css: Us page styles
- src/poem.css: poem modal styles

Install and run:
  npm install
  npm run dev

Place the poem MP3 at public/A fool for you.mp3.

The original password and 5-minute session behavior are retained.
