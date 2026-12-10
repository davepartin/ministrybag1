# LAUNCH-INFO-PAGE

Claude · December 10, 2026 · claude/launch-landing-page · REVIEW

## Why

Dave is launching Growing Together in January 2027 with a sermon at Neighborhood Church, then sharing it with pastor friends and at a conference. He asked for a landing page that looks like a website and is not the main page (for example growingtogetherdiscipleship.com/info). It should explain the series, sell it well (disciple-makers, transferable, free, good for one on one or small groups) and point people into the lessons.

## What changed

- `info/index.html`: a new standalone page served at /info/. Its sections, in order:
  - a top bar with Start Lesson 1;
  - the hero ("Follow Jesus. Help someone else follow Him.") with two real phone screenshots;
  - a Matthew 28:19 band;
  - why it works (biblical, simple, transferable);
  - how it works: taste, chew, digest (from the Compass), with the 203-08 Paul and Timothy art and 2 Timothy 2:2;
  - an addition vs multiplication slider using the 203-08 math (one new person a year vs doubling: 10 vs 1,024 at ten years), with 1 Corinthians 3:6;
  - inside every lesson, with two more screenshots;
  - the four courses, with every lesson title and subtitle from curriculum-toc.csv linked to its lesson page, and 301 marked coming soon;
  - ways to use it;
  - "Who is your one?" with three responses (share this page, start Lesson 1, browse the courses);
  - for pastors, with Email Dave (the address is assembled in script, as on the homepage) and a copy-link button;
  - About Dave (the homepage bio and photo);
  - an FAQ, a final call to action and the ESV notice.
- `images/info/`: four phone screenshots as WebP at 390 and 780 wide (201-02 lesson start, 201-02 Great Exchange at Step 4 of 8, 201-02 question 2.1, 203-08 story art), plus the tree logo at 96 and 192.
- `scripts/build_seo_pages.js` and `sitemap.xml`: /info/ added after the homepage.
- No change to the homepage, lessons or widgets.

## Facts checked

- Confirmed in index.html: free, no account needed, answers save on the device, optional Google or email sign-in, answers can be emailed or copied, lessons can be printed.
- 37 lessons (7, 10, 10, 10), with titles from curriculum-toc.csv. 301 is marked coming soon, as on the homepage.
- Verses are quoted word for word from the lesson data (part of Matthew 28:19, 2 Timothy 2:2, 1 Corinthians 3:6). The ESV notice is copied from build_seo_pages.js.
- No invented statistics, testimonies or minute counts. No em dashes.

## Checks

- Playwright at 320, 390 and 1280: no horizontal overflow, no console or page errors, no failed requests. At 320 the top bar button shortens to "Start" and stays on one line.
- Slider: 5 years shows 5 and 32; 10 years shows 10 and 1,024.
- Lesson lists open and link to /lessons/101-01/ and the rest.
- Copy link puts https://growingtogetherdiscipleship.com/info/ on the clipboard.
- Email Dave opens a mailto for the series address.
- All 39 internal links on the page return 200 on the local server.
- `bash scripts/qa_foundation.sh`: all foundation QA checks passed, including the sitemap check.

## Not done

- The homepage does not link to /info yet, since Dave wanted it separate. A small "What is Growing Together?" link could be added later.
- The site has no visit counting, so we cannot yet see how many people open /info.
