$ErrorActionPreference = 'SilentlyContinue'
function Sec($t) { ""; "===== $t =====" }

Sec "MOUSE PNP DEVICES"
Get-PnpDevice -Class Mouse | Select-Object Status, FriendlyName, InstanceId | Format-List

Sec "POINTING DEVICES (WMI)"
Get-CimInstance Win32_PointingDevice | Select-Object Name, Manufacturer, HardwareType, NumberOfButtons, PNPDeviceID, Status | Format-List

Sec "INPUT-ISH DEVICES (filter)"
Get-PnpDevice | Where-Object { $_.FriendlyName -match 'Razer|Logitech|SteelSeries|Corsair|HyperX|Glorious|Zowie|Pulsar|VXE|Attack|Ninjutso|Lamzu|Darmoshark|Mouse|Chuot|Receiver|Dongle|HID-compliant' } |
  Select-Object Status, Class, FriendlyName, InstanceId | Sort-Object Class, FriendlyName | Format-Table -AutoSize -Wrap

Sec "MOUSE CLASS FILTER DRIVERS"
$guid = '{4d36e96f-e325-11ce-bfc1-08002be10318}'
Get-ItemProperty "HKLM:\SYSTEM\CurrentControlSet\Control\Class\$guid" | Select-Object Class, UpperFilters, LowerFilters, Instances | Format-List
Get-ChildItem "HKLM:\SYSTEM\CurrentControlSet\Control\Class\$guid" | ForEach-Object {
  $p = Get-ItemProperty $_.PSPath
  if ($p.DriverDesc) { "{0} | {1} | Upper={2} Lower={3}" -f $_.PSChildName, $p.DriverDesc, ($p.UpperFilters -join ','), ($p.LowerFilters -join ',') }
}

Sec "HID CLASS FILTER DRIVERS"
$hid = '{745a17a0-74d3-11d0-b6fe-00a0c90f57da}'
Get-ChildItem "HKLM:\SYSTEM\CurrentControlSet\Control\Class\$hid" | ForEach-Object {
  $p = Get-ItemProperty $_.PSPath
  if ($p.DriverDesc) { "{0} | {1} | Upper={2} Lower={3}" -f $_.PSChildName, $p.DriverDesc, ($p.UpperFilters -join ','), ($p.LowerFilters -join ',') }
}

Sec "MOUSE REGISTRY (acceleration / sensitivity)"
Get-ItemProperty 'HKCU:\Control Panel\Mouse' | Select-Object MouseSpeed, MouseSensitivity, MouseThreshold1, MouseThreshold2, SmoothMouseXCurve, SmoothMouseYCurve, MouseTrails, SwapMouseButtons | Format-List

Sec "DISPLAY ADAPTERS / GPU ATTACHED MONITORS"
Get-PnpDevice -Class Display | Select-Object Status, FriendlyName, InstanceId | Format-List
Get-PnpDevice -Class Monitor | Select-Object Status, FriendlyName, InstanceId | Format-List

Sec "GRAPHICS DRIVERS REGISTRY (HAGS / MPO / TDR)"
Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers' | Select-Object HwSchMode, TdrLevel, TdrDelay, TdrDdiDelay, DirectXUserGlobalSettings | Format-List
"--- Dwm key ---"
Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\Dwm' | Format-List
"--- Dwm user key ---"
Get-ItemProperty 'HKCU:\SOFTWARE\Microsoft\Windows\Dwm' | Format-List

Sec "POWER"
powercfg /getactivescheme
"--- AC/DC power mode overlay ---"
powercfg /overlaysetting GUID 2
"--- USB selective suspend ---"
powercfg /q SCHEME_CURRENT 2a737441-1930-4402-8d77-b2bebba308a3 48e6b7a6-50f5-4782-a5d4-53bb8f07e226
"--- PCIe ASPM ---"
powercfg /q SCHEME_CURRENT 501a4d13-42af-4429-9fd1-a8218c268e20 ee12f906-d277-404b-b6da-e5fa1a576df5
"--- Processor min/max ---"
powercfg /q SCHEME_CURRENT 54533251-82be-4824-96c1-47b60b740d00 bc5038f7-23e0-4960-96da-33abaf5935ec
powercfg /q SCHEME_CURRENT 54533251-82be-4824-96c1-47b60b740d00 893dee8e-2bef-41e0-89c6-b55d0929964c

Sec "BATTERY / AC"
Get-CimInstance Win32_Battery | Select-Object BatteryStatus, EstimatedChargeRemaining | Format-List
(Get-CimInstance -Namespace root\wmi -ClassName BatteryStatus).PowerOnline

Sec "TOP PROCESSES BY CPU"
Get-Process | Sort-Object WS -Descending | Select-Object -First 45 Name, Id, @{n='WS_MB';e={[int]($_.WS/1MB)}}, @{n='CPU_s';e={[int]$_.CPU}} | Format-Table -AutoSize

Sec "RUNNING SERVICES (auto+started, non-microsoft-ish)"
Get-CimInstance Win32_Service | Where-Object { $_.State -eq 'Running' } | Select-Object Name, DisplayName, PathName |
  Sort-Object Name | Format-Table -AutoSize -Wrap

Sec "STARTUP ITEMS"
Get-CimInstance Win32_StartupCommand | Select-Object Name, Command, Location | Format-Table -AutoSize -Wrap
