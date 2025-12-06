Movie Tracker — iOS Shortcuts

This document describes all four Shortcuts used in the Movie Tracker system.

1. add-title.shortcut
Purpose

Add a new movie title to the TITLES sheet.

Flow

Ask for Text — “Enter a movie title”

Set Dictionary

{
  "action": "addNew",
  "value": "<Movie Title>"
}


Get Contents of URL

Method: POST

Request Body: JSON (use dictionary)

Show Result

2. mark-watched.shortcut
Purpose

Mark a movie from your Watch List as watched.

Flow

URL → your /exec URL

Get Contents of URL (GET)

Split Text using newlines

Filter → remove blank items

Choose From List

Set Dictionary

{
  "action": "markWatched",
  "value": "<Selected Title>"
}


Get Contents of URL (POST)

Show Result

3. get-unwatched-list.shortcut
Purpose

Fetch the list of unwatched movies.

Flow

URL → /exec

Get Contents of URL (GET)

Split Text

Filter Blank Items

Quick Look or Show Result

4. MOVIE-TRACKER.shortcut (Master Menu)
Purpose

Provides a menu UI to trigger the other three shortcuts.

Flow

Choose From Menu

Add Title

Mark Watched

View Unwatched List

If Add Title → Run Shortcut → add-title

If Mark Watched → Run Shortcut → mark-watched

If View Unwatched List → Run Shortcut → get-unwatched-list
