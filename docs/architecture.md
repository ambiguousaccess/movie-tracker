Movie Tracker Architecture

This document explains how the Sheets, Apps Script backend, and iOS Shortcuts interact.

High-Level Architecture

                 ┌──────────────────────────┐
                 │       iOS Shortcuts      │
                 │ add-title                │
                 │ mark-watched             │
                 │ get-unwatched-list       │
                 └───────────┬──────────────┘
                             │
                             ▼
                HTTPS Requests to /exec URL
             (GET for listing, POST for updates)
                             │
                             ▼
                ┌──────────────────────────┐
                │     Google Apps Script   │
                │  webapp.js (doGet/doPost)│
                └───────────┬──────────────┘
                            Read/Write
                             │
                             ▼
           ┌──────────────────────────────────┐
           │            Google Sheets         │
           │----------------------------------│
           │ TITLES       – new titles        │
           │ Watch List   – active movie queue│
           │ Watched      – completed list    │
           │ Not Watched  – optional manual   │
           └──────────────────────────────────┘

Backend Modules

gas/
├── webapp.js          # doGet, doPost routing
├── sheets.js          # constants, GIDs, sheet helpers
├── movies_api.js      # OMDb, TMDb integrations
└── custom_functions.js # GET_MOVIES, GET_HEADERS

Apps Script automatically merges all .js files at runtime.

Data Flow
Adding a Title
Shortcut → POST { action: "addNew" } → TITLES sheet

Fetching Unwatched Titles
Shortcut → GET /exec → doGet() → Watch List (unchecked rows)

Marking Watched
Shortcut → Pick Title → POST { action: "markWatched" } →
Check Watch List row → Copy row → Watched sheet

