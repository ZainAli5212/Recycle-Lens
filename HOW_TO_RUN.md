# How To Run Recycle App

This guide includes all terminal commands and full steps to run the project.

## 1) Open project

```powershell
cd D:\React\Recycle
```

## 2) Install dependencies

```powershell
npm install
```

## 3) Configure environment file

Create or update `.env` in the project root with:

```env
EXPO_PUBLIC_OLLAMA_BASE_URL=http://192.168.100.4:11434
EXPO_PUBLIC_OLLAMA_MODEL=gemma4:31b-cloud
```

Notes for `EXPO_PUBLIC_OLLAMA_BASE_URL`:
- Android emulator: `http://10.0.2.2:11434`
- iOS simulator (Mac): `http://127.0.0.1:11434`
- Physical phone/hotspot: `http://<YOUR_PC_LAN_IP>:11434`

## 4) Start Ollama

Open a separate terminal:

```powershell
ollama serve
```

Optional checks:

```powershell
ollama list
curl.exe http://127.0.0.1:11434/api/tags
```

If model is missing:

```powershell
ollama pull gemma4:31b-cloud
```

## 5) Allow phone access to Ollama (for Expo Go on phone)

Set host for current terminal session:

```powershell
$env:OLLAMA_HOST = "0.0.0.0:11434"
ollama serve
```

Set host permanently:

```powershell
setx OLLAMA_HOST "0.0.0.0:11434"
```

Allow firewall inbound port 11434 (run as Administrator):

```powershell
netsh advfirewall firewall add rule name="Ollama 11434" dir=in action=allow protocol=TCP localport=11434
```

Verify listening address:

```powershell
netstat -ano | findstr 11434
```

You should see `0.0.0.0:11434` for LAN access.

## 6) Start Expo app

In project terminal:

```powershell
npm start
```

Expo shortcuts:
- Press `a` to open Android emulator
- Press `w` to open web
- Scan QR in Expo Go for physical phone

## 7) Phone testing steps

1. Phone and PC must be on the same network.
2. Keep `.env` base URL set to PC LAN IP.
3. Restart Expo after `.env` changes:

```powershell
# stop Expo
# Ctrl + C
npm start
```

4. Open this URL in phone browser to verify connectivity:

```text
http://192.168.100.4:11434/api/tags
```

If JSON opens, app connectivity is correct.

## 8) Android emulator setup (if `adb` not found)

Install Android Studio, then install:
- Android SDK
- Android SDK Platform-Tools
- Emulator system image

Set environment variables:

```powershell
setx ANDROID_HOME "C:\Users\ZAIN ALI\AppData\Local\Android\Sdk"
setx ANDROID_SDK_ROOT "C:\Users\ZAIN ALI\AppData\Local\Android\Sdk"
setx PATH "$($env:PATH);C:\Users\ZAIN ALI\AppData\Local\Android\Sdk\platform-tools"
```

Close and reopen terminal, then verify:

```powershell
adb version
```

Run app and open emulator:

```powershell
npm start
# then press a
```

## 9) Useful debug commands

Check active PC LAN IP:

```powershell
Get-NetIPConfiguration | Where-Object { $_.IPv4DefaultGateway -ne $null -and $_.NetAdapter.Status -eq 'Up' } | Select-Object InterfaceAlias,@{Name='IPv4Address';Expression={$_.IPv4Address.IPAddress}},@{Name='Gateway';Expression={$_.IPv4DefaultGateway.NextHop}}
```

Check lint:

```powershell
npm run lint
```

## 10) Security note

Using `0.0.0.0:11434` exposes Ollama on your local network. For safer default after testing, switch back to localhost:

```powershell
setx OLLAMA_HOST "127.0.0.1:11434"
```

Then restart Ollama.
