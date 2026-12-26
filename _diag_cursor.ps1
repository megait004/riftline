$ErrorActionPreference = 'SilentlyContinue'
function Sec($t) { ""; "===== $t =====" }

$src = @"
using System;
using System.Runtime.InteropServices;
public class Cur {
  [StructLayout(LayoutKind.Sequential)] public struct MOUSEINPUT { public int dx, dy; public uint mouseData, dwFlags, time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Sequential)] public struct INPUT { public uint type; public MOUSEINPUT mi; }
  [DllImport("user32.dll")] public static extern uint SendInput(uint n, INPUT[] p, int cb);
  public static void Move(int dx, int dy) { INPUT[] a = new INPUT[1]; a[0].type = 0; a[0].mi.dx = dx; a[0].mi.dy = dy; a[0].mi.dwFlags = 1; SendInput(1, a, Marshal.SizeOf(typeof(INPUT))); }
}
"@
Add-Type -TypeDefinition $src
Add-Type -TypeDefinition 'using System.Runtime.InteropServices; public class DwmC { [DllImport("dwmapi.dll")] public static extern int DwmIsCompositionEnabled(out bool e); }'

Sec "DWM COMPOSITION STATE"
$en = $false
$hr = [DwmC]::DwmIsCompositionEnabled([ref]$en)
"DwmIsCompositionEnabled -> hr=0x{0:X8} enabled={1}" -f $hr, $en

Sec "GPU ENGINE INSTANCES"
$samples = (Get-Counter '\GPU Engine(*)\Utilization Percentage' -MaxSamples 1).CounterSamples
$inst = $samples | ForEach-Object { $_.InstanceName }
$dwmInst = $inst | Where-Object { $_ -match 'pid_1992_' -and $_ -match 'engtype_3d' }
"dwm 3d instance(s): $($dwmInst -join ', ')"
$luids = $inst | ForEach-Object { if ($_ -match 'luid_0x00000000_0x([0-9a-f]+)') { $Matches[1] } } | Sort-Object -Unique
"luids present: $($luids -join ', ')"

$dwmLuid = if ($dwmInst) { ([regex]::Match($dwmInst[0], 'luid_0x00000000_0x([0-9a-f]+)')).Groups[1].Value } else { '' }
"display GPU luid (dwm's) = 0x$dwmLuid"

$counters = @{}
foreach ($i in ($inst | Where-Object { $_ -match "luid_0x00000000_0x$dwmLuid" -and $_ -match 'engtype_(3d|copy|blit)' })) {
  $counters[$i] = New-Object System.Diagnostics.PerformanceCounter('GPU Engine', 'Utilization Percentage', $i)
}
"tracked instances: $($counters.Count)"

function Phase($label, $ms, [bool]$move) {
  $sum = @{}
  foreach ($k in $counters.Keys) { $sum[$k] = 0.0; [void]$counters[$k].NextValue() }
  $sw = [Diagnostics.Stopwatch]::StartNew()
  $n = 0
  while ($sw.ElapsedMilliseconds -lt $ms) {
    if ($move) { for ($j = 0; $j -lt 15; $j++) { [Cur]::Move(3, 2); [Cur]::Move(-3, -2) } }
    Start-Sleep -Milliseconds 20
    foreach ($k in $counters.Keys) { $sum[$k] += $counters[$k].NextValue() }
    $n++
  }
  $sw.Stop()
  $tot = 0.0
  foreach ($k in $sum.Keys) { $tot += ($sum[$k] / $n) }
  $dwm = 0.0
  foreach ($k in $sum.Keys) { if ($k -match 'pid_1992_') { $dwm += ($sum[$k] / $n) } }
  "{0,-22} samples={1,-3} displayGPU_3D_total={2,6:F1}%   dwm_3D={3,6:F1}%" -f $label, $n, $tot, $dwm
}

Sec "CURSOR COST TEST (idle vs 600 injected moves/s)"
Phase "A1 idle" 1500 $false
Phase "B1 moving cursor" 1500 $true
Phase "A2 idle" 1500 $false
Phase "B2 moving cursor" 1500 $true

Sec "SUSTAINED DISPLAY-GPU LOAD (3s, no injected input)"
Start-Sleep -Milliseconds 500
$sw = [Diagnostics.Stopwatch]::StartNew()
$peak = @{}
while ($sw.ElapsedMilliseconds -lt 3000) {
  foreach ($c in (Get-Counter '\GPU Engine(*)\Utilization Percentage' -MaxSamples 1).CounterSamples) {
    if ($c.InstanceName -match "luid_0x00000000_0x$dwmLuid" -and $c.CookedValue -gt 0.5) {
      $k = ($c.InstanceName -replace '_phys_0.*', '') + ' ' + (([regex]::Match($c.InstanceName, 'engtype_(.+)$')).Groups[1].Value)
      if (-not $peak.ContainsKey($k)) { $peak[$k] = @{ sum = 0.0; n = 0 } }
      $peak[$k].sum += $c.CookedValue; $peak[$k].n++
    }
  }
  Start-Sleep -Milliseconds 150
}
$peak.GetEnumerator() | Sort-Object { $_.Value.sum } -Descending | Select-Object -First 12 | ForEach-Object {
  "{0,-52} avg={1,6:F1}%  n={2}" -f $_.Key, ($_.Value.sum / $_.Value.n), $_.Value.n
}

Sec "VBS / HVCI / HYPERVISOR"
Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\Microsoft\Windows\DeviceGuard | Select-Object VirtualizationBasedSecurityStatus, SecurityServicesConfigured, SecurityServicesRunning | Format-List
(Get-CimInstance Win32_ComputerSystem).HypervisorPresent

Sec "MOUSE IDENTITY"
foreach ($d in @('USB\VID_046D&PID_C07E\8D8D43895454','HID\VID_046D&PID_C07E&MI_00\8&224431E1&0&0000','HID\VID_046D&PID_C07E&MI_01&COL02\8&F1415A3&0&0001')) {
  "--- $d"
  foreach ($k in @('DEVPKEY_Device_FriendlyName','DEVPKEY_Device_BusReportedDeviceDesc','DEVPKEY_Device_Manufacturer','DEVPKEY_Device_Parent','DEVPKEY_Device_Service','DEVPKEY_Device_DriverVersion','DEVPKEY_Device_LocationInfo','DEVPKEY_Device_LocationPaths')) {
    $v = (Get-PnpDeviceProperty -InstanceId $d -KeyName $k -ErrorAction SilentlyContinue).Data
    if ($v) { "   $k = $($v -join ' ; ')" }
  }
}

Sec "MOVIE/VIDEO/INPUT-ISH RUNNING DRIVERS"
Get-CimInstance Win32_SystemDriver | Where-Object { $_.State -eq 'Running' -and $_.PathName -match 'mirror|uv|ultra|hook|inject|filter|dwm|hid|mou|i8042|syn|elan|nvkflt|nvvad|dxg' } |
  Select-Object Name, PathName | Format-Table -AutoSize -Wrap

Sec "INSTALLED (input/display related)"
$paths = @('HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*','HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*','HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*')
Get-ItemProperty $paths | Where-Object { $_.DisplayName -match 'Lenovo|Legion|Vantage|Logitech|G HUB|UltraViewer|Reqable|NVIDIA|AMD|Radeon|Razer|Nahimic|Discord|AnyDesk|TeamViewer|Sunlogin|RustDesk|LDPlayer' } |
  Select-Object DisplayName, DisplayVersion | Sort-Object DisplayName | Format-Table -AutoSize
