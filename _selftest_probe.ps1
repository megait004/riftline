$ErrorActionPreference = 'Stop'
$here = $PSScriptRoot
$log = Join-Path $here '_probe_selftest.log'
Remove-Item $log -ErrorAction SilentlyContinue

$p = Start-Process powershell.exe -ArgumentList '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$here\mouse-report-rate.ps1`"", '-Seconds', '5' `
  -RedirectStandardOutput $log -PassThru -WindowStyle Hidden
try {
  Start-Sleep -Milliseconds 3600

  Add-Type -TypeDefinition @"
using System;
using System.Runtime.InteropServices;
public class CurT {
  [StructLayout(LayoutKind.Sequential)] public struct MOUSEINPUT { public int dx, dy; public uint mouseData, dwFlags, time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Sequential)] public struct INPUT { public uint type; public MOUSEINPUT mi; }
  [DllImport("user32.dll")] public static extern uint SendInput(uint n, INPUT[] p, int cb);
  public static void Move(int dx, int dy) { INPUT[] a = new INPUT[1]; a[0].type = 0; a[0].mi.dx = dx; a[0].mi.dy = dy; a[0].mi.dwFlags = 1; SendInput(1, a, Marshal.SizeOf(typeof(INPUT))); }
}
"@

  $sw = [Diagnostics.Stopwatch]::StartNew()
  $sent = 0
  while ($sw.ElapsedMilliseconds -lt 5000) {
    [CurT]::Move(4, 3); [CurT]::Move(-4, -3)
    $sent += 2
    Start-Sleep -Milliseconds 2
  }
  "injected $sent moves in $([int]$sw.Elapsed.TotalMilliseconds) ms"

  $p.WaitForExit(20000) | Out-Null
  Get-Content $log
} finally {
  if (-not $p.HasExited) { $p.Kill() }
  $p.Dispose()
}
