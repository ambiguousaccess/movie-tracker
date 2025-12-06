Movie Tracker API Documentation

This document defines the GET and POST behavior exposed by your Google Apps Script /exec endpoint.

Base URL
https://script.google.com/macros/s/XXXXXXXXXXXX/exec


Replace XXXXXXXXXXXX with your deployment ID.

GET /exec
Purpose

Return a clean list of unwatched titles from the Watch List sheet.

Response Format
Movie A
Movie B
Movie C


Empty response if nothing is unwatched.

POST /exec

All requests must send JSON in the body.

Example header (Shortcuts sets this automatically):

Content-Type: application/json

1. Add a New Title
Request
{
  "action": "addNew",
  "value": "Heat (1995)"
}

Behavior

Appends the title to the TITLES sheet.

Response
OK(addNew) → 'Heat (1995)' appended to sheet 'TITLES'

2. Mark a Movie as Watched
Request
{
  "action": "markWatched",
  "value": "Heat (1995)"
}

Behavior

Finds the title in Watch List

Sets the watched checkbox to TRUE

Copies the entire row into Watched

Response
OK(markWatched) → 'Heat (1995)' marked watched in 'Watch List' and archived in 'Watched'.

Error Responses
Condition	Response
Missing postData	ERROR: no postData.contents
Malformed JSON	ERROR: bad JSON → ...
Missing title	ERROR: missing 'value' in payload
Unknown action	ERROR: unknown action '...'
