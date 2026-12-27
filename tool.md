# tool.md — toolchain đang có trong máy này

Runtime duy nhất: **bun 1.5.0**, **uv 0.11.7**. Không có Node.js/Python hệ thống → mọi lệnh JS dùng `bun`, `bunx`.

---

## 1. GitHub CLI

```
gh 2.98.0 — đăng nhập sẵn account megait004 (scopes: gist, read:org, repo, user, workflow)
```

Tải release binary của repo bất kỳ:

```bash
gh release view --repo WebAssembly/wabt --json tagName,assets
gh release download 1.0.42 --repo WebAssembly/wabt \
  --pattern "wabt-1.0.42-windows-x64.tar.gz" --dir tools --clobber
```

Cờ hay dùng: `--pattern` (glob tên asset), `--dir` (thư mục đích), `--clobber` (ghi đè file đã có), `--repo owner/name` (không cần clone).

---

## 2. wabt 1.0.42 (WebAssembly Binary Toolkit)

Cài bằng gh + tar, nằm ở:

```
tools/wabt-1.0.42/bin/
```

| binary | việc |
| --- | --- |
| `wat2wasm.exe` | text `.wat` → `.wasm` |
| `wasm2wat.exe` | `.wasm` → `.wat` (disassemble, đọc được cả WASM của site) |
| `wasm-objdump.exe` | sections, imports/exports, `-x` chi tiết, `-d` disasm |
| `wasm-validate.exe` | kiểm tra tính hợp lệ |
| `wasm-strip.exe` | bỏ custom sections (giảm size) |
| `wasm-interp.exe` / `spectest-interp.exe` | chạy thử module |
| `wasm2c.exe` | dịch sang C |
| `wasm-stats.exe`, `wast2json.exe`, `wat-desugar.exe` | phụ trợ |

Ví dụ:

```bash
tools/wabt-1.0.42/bin/wasm2wat.exe game.wasm -o game.wat
tools/wabt-1.0.42/bin/wasm-objdump.exe -x game.wasm | head -60
tools/wabt-1.0.42/bin/wat2wasm.exe t.wat -o t.wasm
```

Chưa nằm trong PATH — muốn gọi trực tiếp thì `export PATH="$PWD/tools/wabt-1.0.42/bin:$PATH"` hoặc symlink sang `~/.local/bin`.
Đã test: `wasm2wat --version` → 1.0.42; roundtrip wat2wasm → wasm2wat chạy đúng.

---

## 3. webcrack 2.16.0 (deobfuscate / unminify / unpack bundle JS)

`bunx webcrack` **fail** (exit 1) vì `isolated-vm` phải build native qua node-gyp. Cách chạy được:

```bash
bun add -d webcrack --ignore-scripts
./node_modules/.bin/webcrack --help
```

CLI:

```bash
./node_modules/.bin/webcrack input.js -o out/            # deobfuscate + unpack + unminify
./node_modules/.bin/webcrack input.js -o out/ -f         # ghi đè out/
./node_modules/.bin/webcrack input.js -o out/ -m         # mangle tên biến
./node_modules/.bin/webcrack input.js -o out/ --no-jsx --no-unpack
```

Output: `out/deobfuscated.js` + (nếu unpack được) các module `out/<id>/index.js`.

Đã test thật: `valor/js/app-xz8_IFPC.js` (bundle Vite/Rolldown của valofy.win) → `valor/cracked/app/deobfuscated.js`, exit 0, 785 unminify changes, đọc được nguyên mảng `__vite__mapDeps` (~200 chunk).

**Giới hạn**: `isolated-vm` chưa build (do `--ignore-scripts`) → webcrack sẽ lỗi khi gặp obfuscator.io string-array cần sandbox. Cần thì build lại:

```bash
bun add -d isolated-vm     # kéo node-gyp + VS2026 BuildTools + Python 3.14 (đã có sẵn trên máy)
```

---

## 4. Kéo asset qua Reqable proxy bằng curl (Win32/schannel)

```bash
curl -sS --ssl-no-revoke -x http://127.0.0.1:9000 \
  -o valor/js/app.js -w "%{http_code} %{size_download}\n" \
  https://app.valofy.win/assets/app-xz8_IFPC.js
```

`--ssl-no-revoke` là bắt buộc: schannel báo `CRYPT_E_NO_REVOCATION_CHECK` với cert MITM của Reqable.
Proxy này cũng chính là cấu hình trong `.playwright/cli.config.json` (`browser.launchOptions.proxy`), nên mọi lệnh `playwright-cli ... --headed` đều đi qua Reqable.

---

## 5. Artifact của phiên valofy.win

```
valor/requests.json     1561 record (full headers/body, body >2000 ký tự bị cắt)
valor/requests.csv      bảng phẳng
valor/endpoints.txt     1456 endpoint duy nhất
valor/api-endpoints.txt 109 API /valofy-aim/v1/*
valor/shots/            18 screenshot
valor/js/               bundle JS tải về
valor/cracked/          kết quả webcrack
```
