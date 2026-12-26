$ErrorActionPreference = 'SilentlyContinue'

$src = @"
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;

public class CursorWatch {
  [StructLayout(LayoutKind.Sequential)] public struct POINT { public int x, y; }
  [StructLayout(LayoutKind.Sequential)] public struct RECT { public int left, top, right, bottom; }
  [DllImport("user32.dll")] public static extern bool GetCursorPos(out POINT p);
  [DllImport("user32.dll")] public static extern bool GetClipCursor(out RECT r);
  [DllImport("user32.dll")] public static extern int GetSystemMetrics(int i);

  public static string Clip() {
    RECT r;
    if (!GetClipCursor(out r)) return "GetClipCursor failed";
    int sw = GetSystemMetrics(0), sh = GetSystemMetrics(1);
    bool full = r.left == 0 && r.top == 0 && r.right == sw && r.bottom == sh;
    return String.Format("clip = ({0},{1})-({2},{3})  screen={4}x{5}  {6}", r.left, r.top, r.right, r.bottom, sw, sh,
      full ? "FULL SCREEN (khong bi clip)" : "*** BI CLIP ***");
  }

  public static string Watch(int seconds) {
    StringBuilder sb = new StringBuilder();
    POINT p; GetCursorPos(out p);
    int lastX = p.x, lastY = p.y, changes = 0;
    List<string> warps = new List<string>();
    Stopwatch sw = Stopwatch.StartNew();
    long longestStill = 0, stillStart = 0;
    while (sw.ElapsedMilliseconds < seconds * 1000) {
      GetCursorPos(out p);
      if (p.x != lastX || p.y != lastY) {
        int dx = p.x - lastX, dy = p.y - lastY;
        if (Math.Abs(dx) > 100 || Math.Abs(dy) > 100) {
          if (warps.Count < 15)
            warps.Add(String.Format("t={0:F0}ms  ({1},{2}) -> ({3},{4})  delta=({5},{6})",
              sw.Elapsed.TotalMilliseconds, lastX, lastY, p.x, p.y, dx, dy));
        }
        changes++;
        long still = sw.ElapsedMilliseconds - stillStart;
        if (still > longestStill) longestStill = still;
        stillStart = sw.ElapsedMilliseconds;
        lastX = p.x; lastY = p.y;
      }
      System.Threading.Thread.Sleep(1);
    }
    sb.AppendLine(String.Format("position updates = {0} trong {1}s ({2:F0}/s)", changes, seconds, changes / (double)seconds));
    sb.AppendLine(String.Format("khoang dung yen dai nhat = {0} ms", longestStill));
    sb.AppendLine("--- warp con tro > 100px (khong can report chuot) ---");
    if (warps.Count == 0) sb.AppendLine("(khong co)");
    foreach (string w in warps) sb.AppendLine(w);
    return sb.ToString();
  }
}
"@
Add-Type -TypeDefinition $src

"--- clip rect ---"
[CursorWatch]::Clip()

"--- sessions (co session remote nao khong) ---"
(qwinsta 2>&1 | Out-String).Trim()

"--- emulator / remote / overlay dang chay ---"
Get-Process | Where-Object { $_.Name -match 'dnplayer|Ld9|LdVBox|java|UltraViewer|AnyDesk|TeamViewer|RustDesk|Sunlogin|parsec|moonlight|OBS|Discord' } |
  Select-Object Name, Id, SessionId, @{ n = 'CPU_s'; e = { [int]$_.CPU } } | Format-Table -AutoSize

"--- watch 12s: hay di chuot loan xa, giat manh ---"
Start-Sleep -Seconds 2
[CursorWatch]::Watch(12)
"--- clip rect sau khi watch ---"
[CursorWatch]::Clip()
