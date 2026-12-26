$ErrorActionPreference = 'SilentlyContinue'
function Sec($t) { ""; "===== $t =====" }

$src = @"
using System;
using System.Runtime.InteropServices;
public class DTim {
  [StructLayout(LayoutKind.Sequential)] public struct RATIO { public uint n; public uint d; }
  [StructLayout(LayoutKind.Sequential)] public struct T {
    public uint cbSize; public RATIO rateRefresh; public ulong qpcRefreshPeriod; public RATIO rateCompose;
    public ulong qpcVBlank; public ulong cRefresh; public uint cDXRefresh; public ulong qpcCompose;
    public ulong cFrame; public uint cDXPresent; public ulong cRefreshFrame; public ulong cFrameSubmitted;
    public uint cDXPresentSubmitted; public ulong cFrameConfirmed; public uint cDXPresentConfirmed;
    public ulong cRefreshConfirmed; public uint cDXRefreshConfirmed; public ulong cFramesLate;
    public uint cFramesOutstanding; public ulong cFrameDisplayed; public ulong qpcFrameDisplayed;
    public ulong cRefreshFrameDisplayed; public ulong cFrameComplete; public ulong qpcFrameComplete;
    public ulong cFramePending; public ulong qpcFramePending; public ulong cFramesDisplayed;
    public ulong cFramesComplete; public ulong cFramesPending; public ulong cFramesAvailable;
    public ulong cFramesDropped; public ulong cFramesMissed; public ulong cRefreshNextDisplayed;
    public ulong cRefreshNextPresented; public ulong cRefreshesDisplayed; public ulong cRefreshesPresented;
    public ulong cRefreshStarted; public ulong cPixelsReceived; public ulong cPixelsDrawn; public ulong cBuffersEmpty;
  }
  [DllImport("dwmapi.dll")] public static extern int DwmGetCompositionTimingInfo(IntPtr h, ref T t);
  public static string Dump() {
    T t = new T(); t.cbSize = (uint)Marshal.SizeOf(typeof(T));
    int hr = DwmGetCompositionTimingInfo(IntPtr.Zero, ref t);
    string s = String.Format("HRESULT=0x{0:X8} size={1} rateRefresh={2}/{3} period={4}us rateCompose={5}/{6} cFrame={7} late={8} dropped={9} missed={10} cRefresh={11} displayed={12}",
      hr, t.cbSize, t.rateRefresh.n, t.rateRefresh.d, t.qpcRefreshPeriod/10, t.rateCompose.n, t.rateCompose.d,
      t.cFrame, t.cFramesLate, t.cFramesDropped, t.cFramesMissed, t.cRefresh, t.cFramesDisplayed);
    return s;
  }
}
"@
Add-Type -TypeDefinition $src

Sec "DWM COMPOSITION TIMING"
[DTim]::Dump()
Start-Sleep -Milliseconds 1500
[DTim]::Dump()

Sec "DWM PROCESS"
Get-Process dwm | Select-Object Id, @{n='WS_MB';e={[int]($_.WS/1MB)}}, Threads | ForEach-Object { "dwm pid=$($_.Id) ws=$($_.WS_MB)MB threads=$($_.Threads.Count)" }

Sec "GPU ADAPTERS BY LUID (dedicated memory = which LUID is which GPU)"
Get-Counter '\GPU Adapter Memory(*)\Dedicated Usage' -MaxSamples 1 | ForEach-Object {
  $_.CounterSamples | Select-Object InstanceName, @{n='MB';e={[int]($_.CookedValue/1MB)}}
} | Format-Table -AutoSize
Get-Counter '\GPU Local Adapter Memory(*)\Local Usage' -MaxSamples 1 | ForEach-Object {
  $_.CounterSamples | Select-Object InstanceName, @{n='MB';e={[int]($_.CookedValue/1MB)}}
} | Format-Table -AutoSize

Sec "GPU ENGINE ACTIVITY PER ADAPTER/PROCESS (2 samples, top 30)"
$rows = @{}
foreach ($s in 1..3) {
  Get-Counter '\GPU Engine(*)\Utilization Percentage' | ForEach-Object {
    foreach ($c in $_.CounterSamples) {
      if ($c.CookedValue -gt 0.3) {
        $k = $c.InstanceName
        if (-not $rows.ContainsKey($k)) { $rows[$k] = 0.0 }
        $rows[$k] += $c.CookedValue
      }
    }
  }
  Start-Sleep -Milliseconds 400
}
$rows.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 30 | ForEach-Object {
  $k = $_.Key
  $pid_ = if ($k -match 'pid_(\d+)') { $Matches[1] } else { '?' }
  $luid = if ($k -match 'luid_0x00000000_0x([0-9a-f]+)') { $Matches[1] } else { '?' }
  $eng = if ($k -match 'engtype_(.+)$') { $Matches[1] } else { '?' }
  $pname = try { (Get-Process -Id ([int]$pid_) -ErrorAction Stop).Name } catch { '?' }
  "{0,-16} pid={1,-6} luid=0x{2} eng={3,-12} util={4:F2}" -f $pname, $pid_, $luid, $eng, $_.Value
}

Sec "PER-APP GPU PREFERENCE (UserGpuPreferences)"
$ugp = 'HKCU:\Software\Microsoft\DirectX\UserGpuPreferences'
if (Test-Path $ugp) { Get-ItemProperty $ugp | Format-List } else { "key absent" }

Sec "VBS / HVCI / HYPERVISOR"
Get-CimInstance -ClassName Win32_DeviceGuard -Namespace root\Microsoft\Windows\DeviceGuard | Select-Object VirtualizationBasedSecurityStatus, SecurityServicesConfigured, SecurityServicesRunning | Format-List
Get-CimInstance Win32_ComputerSystem | Select-Object HypervisorPresent | Format-List

Sec "MOUSE DEVICE IDENTITY + PARENT CHAIN"
$devs = @('USB\VID_046D&PID_C07E\8D8D43895454', 'HID\VID_046D&PID_C07E&MI_00\8&224431E1&0&0000', 'HID\VID_046D&PID_C07E&MI_01&COL02\8&F1415A3&0&0001')
foreach ($d in $devs) {
  "--- $d ---"
  foreach ($k in @('DEVPKEY_Device_FriendlyName','DEVPKEY_Device_BusReportedDeviceDesc','DEVPKEY_Device_Manufacturer','DEVPKEY_Device_Parent','DEVPKEY_Device_Service','DEVPKEY_Device_DriverVersion','DEVPKEY_Device_LocationInfo','DEVPKEY_Device_LocationPaths','DEVPKEY_Device_Children')) {
    $v = (Get-PnpDeviceProperty -InstanceId $d -KeyName $k -ErrorAction SilentlyContinue).Data
    if ($v) { "$k = $($v -join ' ; ')" }
  }
}

Sec "ALL PRESENT USB/PCI DEVICE TREE (mouse receiver location)"
Get-PnpDevice -PresentOnly | Where-Object { $_.InstanceId -match 'VID_046D|VID_0BDA|VID_258A|VID_2023|VID_342D|VID_0489|VEN_1022&DEV_1639' } |
  Select-Object Class, Status, FriendlyName, InstanceId | Format-Table -AutoSize -Wrap

Sec "RUNNING KERNEL DRIVERS (display/mirror/hook candidates)"
Get-CimInstance Win32_SystemDriver | Where-Object { $_.State -eq 'Running' } |
  Where-Object { $_.PathName -match 'mirror|dwm|capture|hid|mou|kbd|kfilter|dxg|uv|ultra|interception|razer|logi|lgh|nvvad|nvkflt|wdf|i2c|amd|nv' } |
  Select-Object Name, DisplayName, PathName | Sort-Object Name | Format-Table -AutoSize -Wrap

Sec "ULTRAVIEWER / REQABLE / MUSE MODULES"
foreach ($p in (Get-Process | Where-Object { $_.Name -match 'UltraViewer|Reqable|Muse|Discord|lghub' })) {
  $mods = $p.Modules | Where-Object { $_.ModuleName -match 'hook|inject|overlay|mirror|capture|ddraw|d3d|dxgi|nvapi|dwmapi' } | Select-Object -First 8 -ExpandProperty ModuleName
  "{0} (pid {1}) hooks: {2}" -f $p.Name, $p.Id, (($mods | Select-Object -Unique) -join ', ')
}

Sec "INSTALLED PROGRAMS (input/display-related)"
$paths = @('HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*','HKLM:\SOFTWARE\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall\*','HKCU:\SOFTWARE\Microsoft\Windows\CurrentVersion\Uninstall\*')
Get-ItemProperty $paths | Where-Object { $_.DisplayName -match 'Lenovo|Legion|Vantage|Logitech|G HUB|UltraViewer|Reqable|NVIDIA|AMD|Radeon|Razer|Nahimic|Realtek|Discord|Veyon|AnyDesk|TeamViewer|Sunlogin|RustDesk' } |
  Select-Object DisplayName, DisplayVersion, Publisher | Sort-Object DisplayName | Format-Table -AutoSize
