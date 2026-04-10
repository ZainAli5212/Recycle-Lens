# Recycle Mobile App (Demo)

Simple Expo (React Native) app in JSX:

- Demo login screen
- Dashboard with live camera preview
- Capture item image and send to Ollama model (`gemma4:31b-cloud`)
- AI response explains how to recycle the detected item

## Project flow

1. Login on first screen (demo only)
2. Open dashboard
3. Camera shows live preview
4. Tap `Capture Live Image + Ask`
5. App sends image + prompt to Ollama and shows recycling instructions

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure environment variables (create `.env` in project root):

```env
EXPO_PUBLIC_OLLAMA_BASE_URL=http://10.0.2.2:11434
EXPO_PUBLIC_OLLAMA_MODEL=gemma4:31b-cloud
```

Use the right URL for your device:

- Android emulator: `http://10.0.2.2:11434`
- iOS simulator: `http://127.0.0.1:11434`
- Physical phone: `http://<YOUR_COMPUTER_LAN_IP>:11434`

## Run

Start Expo:

```bash
npm start
```

Then press:

- `a` for Android emulator
- `i` for iOS simulator
- or scan QR for Expo Go

## Ollama notes

- Make sure Ollama is running and your model is available.
- The app uses the endpoint: `POST /api/chat`
- It sends image in base64 to the model for vision analysis.

## Important

- This is a demo login (no real authentication).
- OpenCV preprocessing is left as a simple placeholder in dashboard logic, so you can plug your own OpenCV pipeline later.
