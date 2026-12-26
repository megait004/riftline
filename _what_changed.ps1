$ErrorActionPreference = 'SilentlyContinue'
"--- UltraViewer ---"
Get-Process | Where-Object { $_.Name -match 'UltraViewer' } | Select-Object Name, Id, SessionId, @{ n = 'CPU_s'; e = { [int]$_.CPU } } | Format-Table -AutoSize

"--- G402 parent chain ---"
$d = 'USB\VID_046D&PID_C07E\8D8D43895454'
"parent      = " + (Get-PnpDeviceProperty -InstanceId $d -KeyName 'DEVPKEY_Device_Parent').Data
"location    = " + (Get-PnpDeviceProperty -InstanceId $d -KeyName 'DEVPKEY_Device_LocationInfo').Data
"locationPath= " + ((Get-PnpDeviceProperty -InstanceId $d -KeyName 'DEVPKEY_Device_LocationPaths').Data -join ' ; ')

"--- 6 fixes in fix-mouse-lag.ps1 : applied or not ---"
"HwSchMode          = " + (Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers' -Name HwSchMode).HwSchMode + "   (2 = HAGS ON, 1 = OFF)"
"OverlayTestMode    = " + ((Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\Dwm' -Name OverlayTestMode).OverlayTestMode)
"EnableUlps         = " + (Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}\0001' -Name EnableUlps).EnableUlps
"Nahimic_Mirroring  = " + (Get-Service Nahimic_Mirroring).Status + " / " + (Get-Service Nahimic_Mirroring).StartType
"TabletInputService = " + (Get-Service TabletInputService).Status + " / " + (Get-Service TabletInputService).StartType
"backup dir exists  = " + (Test-Path (Join-Path $PSScriptRoot '_backup'))
"_fix.log exists    = " + (Test-Path (Join-Path $PSScriptRoot '_fix.log'))

"--- mouse-trace logger ---"
Get-Process powershell | Where-Object { $_.Id -eq 17464 } | Select-Object Id, StartTime, @{ n = 'CPU_s'; e = { [int]$_.CPU } } | Format-Table -AutoSize
$log = Join-Path $PSScriptRoot 'mouse-trace.log'
if (Test-Path $log) {
  "log size = " + (Get-Item $log).Length + " bytes"
  "--- abnormal lines (ABSOLUTE / BIG / WARP / STALL) ---"
  $hits = Select-String -Path $log -Pattern 'ABSOLUTE|BIG REPORT|WARP|STALL'
  if ($hits) { $hits | Select-Object -First 20 | ForEach-Object { $_.Line } } else { "(none)" }
  "--- last 8 lines ---"
  Get-Content $log -Tail 8
} else { "no log yet" }
