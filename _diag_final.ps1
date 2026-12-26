$ErrorActionPreference = 'SilentlyContinue'
function Sec($t) { ""; "===== $t =====" }

Sec "LENOVO BIOS SETTINGS (does this unit expose a graphics/hybrid toggle?)"
Get-CimInstance -Namespace root\wmi -ClassName Lenovo_BiosSetting | Where-Object { $_.CurrentSetting -match 'Graphic|Hybrid|MUX|Display|IGD|Nvidia|Dynamic' } |
  Select-Object InstanceName, CurrentSetting | Format-Table -AutoSize -Wrap

Sec "NAHIMIC DRIVER / APO STATE"
Get-CimInstance Win32_SystemDriver | Where-Object { $_.Name -match 'Nahimic|A-Volute|Sai|Waves' } | Select-Object Name, State, StartMode, PathName | Format-Table -AutoSize -Wrap
Get-Service | Where-Object { $_.Name -match 'Nahimic|Waves|A-Volute|Sai' } | Select-Object Name, Status, StartType | Format-Table -AutoSize
Get-ChildItem 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\MMDevices\Audio\Render' | ForEach-Object {
  $fx = Join-Path $_.PSPath 'FxProperties'
  Get-ItemProperty $fx | Select-Object -ExpandProperty PSObject | Out-Null
  (Get-Item $fx).Property | Where-Object { $_ -match 'Nahimic|Waves|Apo|FX' } | ForEach-Object { "$($_.Name)" }
} | Sort-Object -Unique | Select-Object -First 20

Sec "AMD DISPLAY PATH KNOBS (PSR / refresh / freesync / vsync)"
$k = 'HKLM:\SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}\0001'
$p = Get-ItemProperty $k
$p.PSObject.Properties | Where-Object { $_.Name -match 'PSR|SelfRefresh|Refresh|FreeSync|VSync|Dal|PP_|PowerGating|Ulps|Vari|Bright|Backlight|Display' } |
  Sort-Object Name | ForEach-Object { "{0,-40} = {1}" -f $_.Name, ($_.Value -join ',') }

Sec "EDID OF INTERNAL PANEL (max refresh / model)"
$edid = Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Enum\DISPLAY\BOE0A1C\5&A2BEA0B&0&UID512\Device Parameters' -Name EDID
if ($edid.EDID) {
  $b = $edid.EDID
  "edid bytes: $($b.Count)"
  $mfg = [char](64 + ($b[8] -shr 2)) + [char](64 + ((($b[8] -band 3) -shl 3) -bor ($b[9] -shr 5))) + [char](64 + ($b[9] -band 0x1F))
  "mfg=$mfg  product=0x{0:X4}  year={1}" -f ($b[11] -shl 8 -bor $b[10]), (1990 + $b[17])
  $name = -join ($b[90..107] | Where-Object { $_ -ge 32 -and $_ -le 126 } | ForEach-Object { [char]$_ })
  "name=$name"
  "size: {0}cm x {1}cm" -f $b[21], $b[22]
}

Sec "G HUB REPORT RATE SETTING (settings.db strings)"
$db = "$env:LOCALAPPDATA\LGHUB\settings.db"
if (Test-Path $db) {
  "settings.db size=$((Get-Item $db).Length)"
  $bytes = [System.IO.File]::ReadAllBytes($db)
  $txt = [System.Text.Encoding]::ASCII.GetString($bytes)
  foreach ($pat in @('report_rate', 'reportRate', 'polling', 'POLLING')) {
    $idx = $txt.IndexOf($pat)
    if ($idx -ge 0) { "[$pat] ..." + ($txt.Substring([Math]::Max(0, $idx - 120), 260) -replace '[^\x20-\x7E]', '.') }
  }
} else { "no settings.db" }

Sec "NAHIMIC / STEELSERIES FILES"
Get-ChildItem 'C:\Windows\System32\drivers' -Filter '*ahimic*' | Select-Object Name, Length, LastWriteTime | Format-Table -AutoSize
Get-ChildItem 'C:\ProgramData\A-Volute','C:\Program Files\A-Volute','C:\Program Files\Nahimic' -ErrorAction SilentlyContinue | Select-Object FullName | Format-Table -AutoSize

Sec "HYPERVISOR / VBS DETAIL"
bcdedit /enum "{current}" 2>&1 | Select-String -Pattern 'hypervisor|vsmlaunch|nx|dynamic|tick|platform' | ForEach-Object { $_.Line }
Sec "TIMER-RELATED BCD (already set?)"
bcdedit /enum "{current}" 2>&1 | Select-Object -First 40

Sec "CURRENT DISPLAY ADAPTER PER MONITOR (which GPU owns the panel)"
Get-CimInstance -Namespace root\wmi -ClassName WmiMonitorID | ForEach-Object {
  $n = -join ($_.UserFriendlyName | Where-Object { $_ -gt 0 } | ForEach-Object { [char]$_ })
  $m = -join ($_.ManufacturerName | Where-Object { $_ -gt 0 } | ForEach-Object { [char]$_ })
  "$m / $n  active=$($_.Active) instance=$($_.InstanceName)"
}
