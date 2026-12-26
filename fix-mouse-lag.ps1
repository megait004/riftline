# Fixes desktop-only mouse lag on Legion 5 15ACH6H (Ryzen 5800H + RTX 3060, 165Hz BOE panel)
# Run elevated:  powershell -NoProfile -ExecutionPolicy Bypass -File fix-mouse-lag.ps1

$ErrorActionPreference = 'Stop'
$admin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $admin) { Write-Host "MUST run as Administrator." -ForegroundColor Red; exit 1 }

$bak = Join-Path $PSScriptRoot '_backup'
Start-Transcript -Path (Join-Path $PSScriptRoot '_fix.log') -Force | Out-Null
try {
  New-Item -ItemType Directory -Force -Path $bak | Out-Null
  reg export "HKLM\SYSTEM\CurrentControlSet\Control\GraphicsDrivers" "$bak\GraphicsDrivers.reg" /y | Out-Null
  reg export "HKLM\SOFTWARE\Microsoft\Windows\Dwm" "$bak\Dwm.reg" /y | Out-Null
  reg export "HKLM\SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}" "$bak\DisplayClass.reg" /y | Out-Null
  Write-Host "backups -> $bak"

  Set-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers' -Name HwSchMode -Value 1 -Type DWord
  Write-Host "[1] HwSchMode=1 (HAGS off, needs reboot)"

  New-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\Dwm' -Name OverlayTestMode -Value 5 -PropertyType DWord -Force | Out-Null
  Write-Host "[2] OverlayTestMode=5 (MPO off, needs reboot)"

  $cls = 'HKLM:\SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}'
  foreach ($sub in (Get-ChildItem $cls)) {
    $p = Get-ItemProperty $sub.PSPath
    if ($p.DriverDesc -match 'Radeon') {
      New-ItemProperty $sub.PSPath -Name EnableUlps -Value 0 -PropertyType DWord -Force | Out-Null
      New-ItemProperty $sub.PSPath -Name EnableUlps_NA -Value 0 -PropertyType DWord -Force | Out-Null
      New-ItemProperty $sub.PSPath -Name PP_ULPSDelayIntervalInMilliSeconds -Value 4294967295 -PropertyType DWord -Force | Out-Null
      Write-Host "[3] ULPS off in $($sub.PSChildName) ($($p.DriverDesc))"
    }
  }

  sc.exe config Nahimic_Mirroring start= disabled | Out-Null
  sc.exe stop Nahimic_Mirroring | Out-Null
  Write-Host "[4] Nahimic_Mirroring -> disabled"

  Set-Service TabletInputService -StartupType Disabled
  Stop-Service TabletInputService -Force
  Write-Host "[5] TabletInputService -> disabled"

  $ss = '2a737441-1930-4402-8d77-b2bebba308a3'; $sss = '48e6b7a6-50f5-4782-a5d4-53bb8f07e226'
  powercfg /setacvalueindex SCHEME_CURRENT $ss $sss 0
  powercfg /setdcvalueindex SCHEME_CURRENT $ss $sss 0
  powercfg /setactive SCHEME_CURRENT
  Write-Host "[6] USB selective suspend -> disabled"

  Get-Process UltraViewer_Desktop -ErrorAction SilentlyContinue | Stop-Process -Force
  Write-Host "[7] UltraViewer_Desktop stopped (service left intact)"

  Write-Host "DONE-ALL-BLOCKS"
  Write-Host ""
  Write-Host "REBOOT, then re-test the mouse." -ForegroundColor Yellow
  Write-Host "Still laggy after that? Next lever, in this order:"
  Write-Host "  8. Lenovo Vantage -> Hybrid Mode = OFF (or BIOS F2 -> Graphic Device = Discrete), reboot"
  Write-Host "  9. Move the G402 off the Realtek hub onto a port directly on the laptop + set 1000 Hz in G HUB"
  Write-Host " 10. Update the AMD Radeon iGPU driver (installed: 27.20.15026.8004, from 2021)"
} finally {
  Stop-Transcript | Out-Null
}
