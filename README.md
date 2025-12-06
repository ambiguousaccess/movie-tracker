Movie Tracker

A Google Apps Script + iOS Shortcuts automation for logging, listing, and managing movies.






Overview

Movie Tracker is a lightweight, serverless automation system built using:

Google Sheets

Google Apps Script

iOS Shortcuts

Users can:

Add new titles

Fetch unwatched movies

Mark movies as watched

Pull metadata from OMDb + TMDb using custom functions

The system exposes a simple /exec endpoint that handles GET and POST requests without OAuth.

This makes it ideal for iOS Shortcuts.

Features

Add titles via Shortcuts → stored in TITLES

Pull a clean watch queue from Watch List

Mark titles watched → archived in Watched

Optional manual list in Not Watched

tmdb + omdb metadata via custom functions (GET_MOVIES, GET_HEADERS)

Modular GAS codebase (4 separate .js files)

Full Shortcuts automation suite (ios-shortcuts/)

Fully clasp-managed Apps Script project (gas/)

Sheet Layout (4 Tabs)
Sheet Name	Purpose
TITLES	New titles added via Shortcuts
Watch List	Active queue of movies to watch
Watched	Completed movies copied from Watch List
Not Watched	Optional alternate view you can populate manually

The GAS backend only reads/writes TITLES, Watch List, and Watched.

API

Your Apps Script web app URL (once deployed):

https://script.google.com/macros/s/XXXXXXXXXXXX/exec

GET /exec

Returns newline-separated unwatched titles.

POST /exec

JSON body:

Add new title
{
  "action": "addNew",
  "value": "Heat (1995)"
}

Mark movie watched
{
  "action": "markWatched",
  "value": "Heat (1995)"
}

Local Development
cd gas
clasp pull     # sync from Google
clasp push     # deploy updated code


Commit workflow:

git add .
git commit -m "Refactor or update"
git push

Shortcuts

See full details in:

docs/shortcuts.md


Includes:

add-title.shortcut

mark-watched.shortcut

get-unwatched-list.shortcut

MOVIE-TRACKER.shortcut (master menu)

Documentation

See the /docs directory:

api.md — GET/POST contract

shortcuts.md — Complete Shortcut workflows

architecture.md — System diagrams

License

Licensed under the MIT License.
