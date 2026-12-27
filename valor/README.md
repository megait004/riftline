# valor — bản dump toàn bộ request của valofy.win

Bắt bằng Reqable (MITM proxy `127.0.0.1:9000`), trình duyệt Chrome 159 headed do `playwright-cli`
điều khiển qua proxy đó. Phiên chơi: guest "guest", mode Valofy Arena (Skirmish + Free Practice).

- Bắt đầu: 2026-12-27T13:11:34.327559
- Kết thúc: 2026-12-27T13:17:00.900974
- Tổng record: 1561
- Bytes theo content-length: 39.9 MB
- Status: 200: 1473, 204: 51, 202: 11, 201: 8, 304: 6, 0: 5, 400: 3, 302: 2, 403: 2

## Files

| file | nội dung |
| --- | --- |
| `requests.json` | Toàn bộ 1561 record: URL, connection (local/remote IP, port, timestamp), application, request (method, path, protocol, headers, body), response (code, status, protocol, headers, body). Body > 2000 ký tự bị cắt và thay bằng `{ "__truncated": true, bytes, preview }`. |
| `requests.csv` | Bảng phẳng: id, timestamp, method, url, status, protocol, mime, bytes, request_body, response_body. |
| `endpoints.txt` | 1456 endpoint duy nhất + số lần gọi + status. |
| `api-endpoints.txt` | 109 request API/non-static của *.valofy.win: `/valofy-aim/v1/events`, `/sessions`, `/sessions/:id/heartbeat`, `/arena/runs`, `/arena/attempts`, `/skins`, `/shop`, `/tracks`, `/crash-reports` — kèm timeline đầy đủ. |
| `shots/` | 18 screenshot của phiên (landing, login guest, lobby, in-game, free practice, session summary). |
| `WEAPONS.md` | Dịch ngược súng / độ giật / viewmodel: bảng spec, pattern giật, adsFraming, 277 rig skin. |
| `js/all/` | 630 chunk JS của `app.valofy.win` kéo qua proxy (17 MB). |
| `js-urls.txt` | danh sách URL chunk. |
| `derived/` | bảng dữ liệu bóc ra: `gun-spec.json` (sheriff, operator), `gun-extra.json` (headhunter, tourdeforce), `valorant-weapons.json` (vandal/phantom/ghost + UUID), `recoil.json`, `viewmodel-skins.json` (277), `skin-aliases.json`. |
| `cracked/` | code đã deobfuscate bằng webcrack (`clutchBody`, `clutchCombat`, `clutchWeaponViewmodel`, `useOperatorViewmodel`, `skirmishConstants`). |
| `*.cjs` | script bóc dữ liệu: `extract-data.cjs`, `build-weapons-doc.cjs`, `getvar.cjs`, `tojson.cjs`, `scan.cjs`, `ctx.cjs`. |

## Host breakdown (top 10)

```
1420	app.valofy.win
43	fundingchoicesmessages.google.com
25	valofy.win
24	pagead2.googlesyndication.com
11	googleads.g.doubleclick.net
9	discord.com
6	ep1.adtrafficquality.google
5	ep2.adtrafficquality.google
5	content-autofill.googleapis.com
3	fonts.googleapis.com
```

## Đọc lại

```bash
bun -e "const j=JSON.parse(require('fs').readFileSync('valor/requests.json','utf8'));
for (const r of j.records.filter(r => r.url.includes('/valofy-aim/v1/')))
  console.log(r.request.method, new URL(r.url).pathname, '->', r.response?.code);"
```

## Ghi chú

- Toàn bộ traffic đi qua Reqable: record có `connection.local` = `127.0.0.1:<port>`, `application` = chrome.exe.
- Response body của asset nhị phân (wasm/glb/wav/png) là base64 trong JSON, đã bị cắt nếu > 2000 ký tự — cần bản đầy đủ thì gọi lại `capture_record_get_by_id` bên Reqable khi session còn trong tab Live.
- `.playwright/cli.config.json` trong repo giữ proxy `http://127.0.0.1:9000` cho mọi lệnh `playwright-cli`.
