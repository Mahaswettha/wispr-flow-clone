# Wispr Flow Clone – Voice to Text Desktop App

---

## Overview

---
A cross-platform desktop app built using Tauri and Deepgram that allows push-to-talk voice transcription.
Users can record audio, pause/resume, stop recording, and get a transcript. The app also allows copying the transcript to the clipboard.

## Tech Stack

---
Tauri – cross-platform desktop wrapper
React + TypeScript – frontend UI
Deepgram Speech-to-Text API (REST) – transcription

## Features

---
🎤 Push-to-talk voice recording

▶️ Start / ⏸ Pause / ⏯ Resume / ⏹ Stop recording controls

📝 Speech-to-text transcription via Deepgram REST API

📋 Copy transcript button

🔒 Microphone permission handling

⚠️ Error handling for network or API issues

✨ Simple, clean UI

## How to Run

---
Clone the repository

Add your Deepgram API key in App.tsx

Install dependencies:

npm install

Run the app:

npm run tauri dev

## Architecture

---

Frontend: handles UI, microphone access, and audio recording

Deepgram REST API: processes recorded audio and returns transcript

Tauri: provides native desktop wrapper

## Known Limitations

---
Uses REST API → transcript is only available after recording stops

Basic UI (no advanced animations or real-time streaming)

Deepgram API key is exposed in client code (fine for prototype, not production)

## 🎥 Demo Video

---
Watch the demo here:  
[https://drive.google.com/wispr-clone-mahaswettha](https://drive.google.com/file/d/1uSxNdGHf6813HXpDrZzwjruZFT8GMYZz/view?usp=drive_link)
Note: Google Drive may default to 360p.  
Please switch to 720p or higher for best clarity.

