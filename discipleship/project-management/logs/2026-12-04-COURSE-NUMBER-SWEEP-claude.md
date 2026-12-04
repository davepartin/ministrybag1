# COURSE-NUMBER-SWEEP (Claude)

Status: DONE

## Request

Dave, 2026-12-04, during the 201-10 pass: "whenever we talk about a course we need to put the number with it... anywhere in the whole series we need to put the 101 or 203... we always need those with the course title." His own wording: "In the 101 Starting Course." Then: "yes, build the course number sweep." The rule is recorded in DAVE.md (decision row 2026-12-04). 201-10 was done in PR #458.

## Format

The number goes in front: "101 Starting Course", "201 Growing Deep", "202 Growing Up", "203 Growing Out". Existing "Growing Deep (201)" forms were switched to number-first so the series reads one way. "Starting in Discipleship course" and "Starting course" became "101 Starting Course", as in Dave's wording.

## Changes (34 in 15 lessons)

- **101-06:** "Growing Out, the 203 course, walks" → "203 Growing Out walks"
- **101-06:** "Growing Out, Lesson 5" → "203 Growing Out, Lesson 5" (link)
- **101-07:** "all seven lessons of Starting in Discipleship:" → "all seven lessons of the 101 Starting Course:"
- **101-07:** "You have completed the Starting in Discipleship course. The next step is Growing Deep," → "You have completed the 101 Starting Course. The next step is 201 Growing Deep,"
- **201-01:** "Growing Deep (201), Growing Up (202), and Growing Out (203). Growing Deep begins" → "201 Growing Deep, 202 Growing Up, and 203 Growing Out. 201 Growing Deep begins"
- **201-01:** "The Greatest Commandment: Growing Deep" → "The Greatest Commandment: 201 Growing Deep"
- **201-01:** "In Growing Up (202), you will" → "In 202 Growing Up, you will"
- **201-01:** "In Growing Out (203), you will" → "In 203 Growing Out, you will"
- **201-01:** "so Growing Deep (201) starts here" → "so 201 Growing Deep starts here"
- **201-04:** "The name of this course is Growing Deep, and this is" → "This course is 201 Growing Deep, and this is"
- **201-06:** "from the Starting course." → "from the 101 Starting Course."
- **201-07:** "from the Starting course." → "from the 101 Starting Course."
- **202-01:** "Growing Deep gave you the foundations" → "201 Growing Deep gave you the foundations"
- **202-01:** "Now in Growing Up," → "Now in 202 Growing Up,"
- **202-01:** "The Greatest Commandment: Growing Up" → "The Greatest Commandment: 202 Growing Up"
- **202-02:** "In Growing Deep you walked the Grace" → "In 201 Growing Deep, you walked the Grace"
- **202-03:** "In the Starting course you learned" → "In the 101 Starting Course, you learned"
- **202-06:** "You studied this in Growing Deep:" → "You studied this in 201 Growing Deep:"
- **202-08:** "The last three lessons of Growing Up" → "The last three lessons of 202 Growing Up"
- **202-09:** "In Growing Deep you walked the Learning" → "In 201 Growing Deep, you walked the Learning"
- **202-10:** "The last lesson of Growing Up looks" → "The last lesson of 202 Growing Up looks"
- **202-10:** "Growing Out from Here" → "On to 203 Growing Out"
- **202-10:** "With this lesson, the Growing Up course comes to a close. The next course is 203, Growing Out, where" → "With this lesson, 202 Growing Up comes to a close. The next course is 203 Growing Out, where"
- **203-01:** "This lesson opens Growing Out with" → "This lesson opens 203 Growing Out with"
- **203-01:** "Growing Deep (201) was about" → "201 Growing Deep was about"
- **203-01:** "Growing Up (202) was about" → "202 Growing Up was about"
- **203-01:** "Now in Growing Out (203)," → "Now in 203 Growing Out,"
- **203-09:** "In Growing Up you saw that" → "In 202 Growing Up, you saw that"
- **203-10:** "you met at the start of Growing Deep." → "you met at the start of 201 Growing Deep."
- **203-10:** "Growing Deep was about this:" → "201 Growing Deep was about this:"
- **203-10:** "Growing Up was about this:" → "202 Growing Up was about this:"
- **203-10:** "Growing Out was about this:" → "203 Growing Out was about this:"
- **203-10:** "The first lesson of Growing Deep asked" → "The first lesson of 201 Growing Deep asked"
- **203-10:** "Growing Deep began with a Father" → "201 Growing Deep began with a Father"

## Left as is, on purpose

- Logo alt text in 101-01, 201-01, 202-01 and 203-01 describes the words printed on the logo image.
- 201-04 title "Growing Deep Roots in Jesus" and "The name Growing Deep is not a slogan": here "growing deep" is the phrase itself, not the course.
- The welcome titles "Welcome to Growing Deep / Up / Out" sit directly under a "COURSE 201/202/203" badge. With the number added, the 390-wide screenshot read "COURSE 201 / Welcome to 201 Growing / Deep", so the number was kept in the badge only. Dave can ask for it in the title too.
- Homepage course cards already show the number next to each name; the "Go to 202 Growing Up" buttons already carry it.

## Checks (from `discipleship/`)

- `bash scripts/qa_foundation.sh`: 0
- `node scripts/check_lesson_assets.js`: 0
- `node scripts/test_lesson_export.js`: 212 passed
- `node scripts/test_answer_storage.js`: 73 passed
- `node scripts/test_widget_iframe.js`: 32 passed
- Lesson navigation: 964 passed
- Lesson render at 375, 390 and 1280 for 101-06, 201-01, 202-01, 202-10, 203-01, 203-10: 18 of 18 each
- A sweep script confirms no other course name in lesson text is missing its number.

## Approval

Dave: "approved, merge it" (2026-12-04). sha256 (first 12): data/101-06.json `ec12bbaae928`; data/101-07.json `355c2f77fc69`; data/201-01.json `2ac8e78b04ad`; data/201-04.json `acb55263ceed`; data/201-06.json `05db11c3a9eb`; data/201-07.json `3a09d66bfb83`; data/202-01.json `6fa6f8bdea13`; data/202-02.json `5c538faad176`; data/202-03.json `360416eda1c0`; data/202-06.json `145f913788da`; data/202-08.json `179c38dc317d`; data/202-09.json `ff67c4bbe58f`; data/202-10.json `f452fca33a91`; data/203-01.json `ccbb8f18795e`; data/203-09.json `550ce4d8e1d1`; data/203-10.json `45511182663b`
