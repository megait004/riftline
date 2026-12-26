$ErrorActionPreference = 'SilentlyContinue'
function Sec($t) { ""; "===== $t =====" }

Sec "MOUSE/HID DEVICE PROBLEM CODES"
Get-CimInstance Win32_PnPEntity | Where-Object { $_.PNPClass -in @('Mouse','HIDClass','Keyboard') } |
  Select-Object Name, @{n='Code';e={$_.ConfigManagerErrorCode}}, Status, PNPDeviceID |
  Where-Object { $_.Code -ne 0 } | Format-Table -AutoSize -Wrap

Sec "USB HOST CONTROLLERS / HUBS"
Get-CimInstance Win32_USBController | Select-Object Name, DeviceID | Format-Table -AutoSize -Wrap
Get-CimInstance Win32_USBHub | Select-Object Name, DeviceID, Status | Format-Table -AutoSize -Wrap

Sec "INPUT SERVICES"
Get-CimInstance Win32_Service | Where-Object { $_.Name -match 'G HUB|LGHUB|Logi|Razer|Synapse|SteelSeries|Nahimic|Waves|Dolby|Realtek|Vantage|Lenovo|Legion|RTSS|Afterburner|UltraViewer|Reqable|nahimic|Rtk|Intel|AMD|Nv|Touch|Tablet|Corsair|icue|Muse' } |
  Select-Object Name, State, StartMode, PathName | Format-Table -AutoSize -Wrap

Sec "SUSPECT PROCESSES"
Get-Process | Where-Object { $_.Name -match 'GHUB|lghub|Razer|Synapse|Nahimic|Waves|rtss|Afterburner|Vantage|Legion|UltraViewer|Reqable|Muse|Logi|Overwolf|Discord|Wallpaper|Rainmeter|Translucent|icue|Armoury|Vengeance' } |
  Select-Object Name, Id, @{n='WS_MB';e={[int]($_.WS/1MB)}}, @{n='CPU_s';e={[int]$_.CPU}}, StartTime | Format-Table -AutoSize -Wrap

Sec "AMD iGPU KEY (ULPS / power gating / VariBright / FreeSync)"
$amdRoot = 'HKLM:\SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}'
Get-ChildItem $amdRoot | ForEach-Object {
  $p = Get-ItemProperty $_.PSPath
  if ($p.DriverDesc -match 'AMD|Radeon') {
    "--- $($_.PSChildName) :: $($p.DriverDesc) ---"
    $p | Select-Object EnableUlps, EnableUlps_NA, DisableDrmdmaPowerGating, DisableDMACopy, PP_ThermalAutoThrottlingEnable, PP_PhmUseDummyBackEnd, KMD_MaxDisplayRequests, DalDisableEDIDManagement, EnableVariantBrightness, VariBrightEnable, DisableBoPm, 'EnableAutoColor' | Format-List
    "keys: " + (($p.PSObject.Properties | Where-Object { $_.Name -match 'Ulps|Power|Pm|Bright|Freesync|FreeSync|Vari|Dpm|Gating' } | ForEach-Object { "$($_.Name)=$($_.Value)" }) -join ' | ')
  }
}

Sec "NVIDIA DRIVER KEY"
$nvRoot = 'HKLM:\SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}'
Get-ChildItem $nvRoot | ForEach-Object {
  $p = Get-ItemProperty $_.PSPath
  if ($p.DriverDesc -match 'NVIDIA') {
    "--- $($_.PSChildName) :: $($p.DriverDesc) ---"
    ($p.PSObject.Properties | Where-Object { $_.Name -match 'PowerMizer|Prefer|Gsync|Dynamic|Tdr|MSI|Interrupt' } | ForEach-Object { "$($_.Name)=$($_.Value)" }) -join ' | '
  }
}

Sec "USB RECEIVER POWER SETTINGS"
Get-ChildItem 'HKLM:\SYSTEM\CurrentControlSet\Enum\USB' | Where-Object { $_.PSChildName -match '046D|258A|2023|342D' } | ForEach-Object {
  $vid = $_.PSChildName
  Get-ChildItem $_.PSPath | ForEach-Object {
    $dp = Join-Path $_.PSPath 'Device Parameters'
    $sel = (Get-ItemProperty $dp -Name SelectiveSuspendEnabled).SelectiveSuspendEnabled
    "$vid / $($_.PSChildName) :: SelectiveSuspendEnabled=$sel"
  }
}

Sec "GAMEBAR / FSO / GAME DVR"
Get-ItemProperty 'HKCU:\System\GameConfigStore' | Select-Object GameDVR_FSEBehavior, GameDVR_FSEBehaviorMode, GameDVR_HonorUserFSEBehaviorMode, GameDVR_DXGIHonorFSEWindowsCompatible, GameDVR_Enabled | Format-List
Get-ItemProperty 'HKCU:\Software\Microsoft\GameBar' | Select-Object AllowAutoGameMode, AutoGameModeEnabled, UseNexusForGameBarEnabled | Format-List

Sec "MOUSE CLASS SERVICE / MOUSECLASS PARAMS"
Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Services\mouclass\Parameters'
Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Services\mouhid\Parameters'
Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Services\kbdclass\Parameters'

Sec "nvidia-smi"
$smi = 'C:\Windows\System32\nvidia-smi.exe'
if (Test-Path $smi) {
  & $smi --query-gpu=name,driver_version,pstate,clocks.sm,clocks.gr,utilization.gpu,utilization.memory,power.draw,temperature.gpu --format=csv
  ""
  & $smi --query-compute-apps=pid,process_name,used_memory --format=csv
} else { "nvidia-smi not found" }

Sec "GPU ENGINE UTILIZATION (which processes are on which GPU)"
Get-Counter '\GPU Engine(*)\Utilization Percentage' -ErrorAction SilentlyContinue | ForEach-Object {
  $_.CounterSamples | Where-Object { $_.CookedValue -gt 0 } | Select-Object InstanceName, CookedValue
} | Sort-Object CookedValue -Descending | Select-Object -First 25 | Format-Table -AutoSize
