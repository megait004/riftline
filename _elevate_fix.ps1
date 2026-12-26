$log = Join-Path $PSScriptRoot '_fix.log'
Remove-Item $log -ErrorAction SilentlyContinue
$p = Start-Process powershell -Verb RunAs -PassThru -ArgumentList @(
  '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', (Join-Path $PSScriptRoot 'fix-mouse-lag.ps1')
)
try {
  $ok = $p.WaitForExit(300000)
  "elevated exit=$($p.ExitCode) waited=$ok"
} finally {
  if (-not $p.HasExited) { $p.Kill() }
  $p.Dispose()
}
if (Test-Path $log) { Get-Content $log } else { "NO LOG - UAC bị từ chối hoặc script không chạy" }
