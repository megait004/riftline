$ErrorActionPreference = 'SilentlyContinue'
foreach ($cls in @('LENOVO_GAMEZONE_DATA', 'LENOVO_OTHER_METHOD', 'LENOVO_GPU_METHOD', 'LENOVO_PANEL_METHOD')) {
  $mc = [wmiclass]"root\wmi:$cls"
  if (-not $mc) { "--- $cls : missing"; continue }
  $names = @($mc.Methods | ForEach-Object { $_.Name })
  "--- $cls  ($($names.Count) methods)"
  foreach ($n in $names) { "      $n" }
}
"--- try reads ---"
$gz = [wmiclass]'root\wmi:LENOVO_GAMEZONE_DATA'
foreach ($m in @('GetHybridModeStatus', 'IsHybridModeEnabled', 'GetGPUWorkingMode', 'GetGraphicsMode')) {
  try {
    $o = $gz.PSBase.InvokeMethod($m, $null)
    "  $m -> " + ($o | Out-String).Trim()
  } catch { "  $m -> ERR: $($_.Exception.Message.Split([char]10)[0])" }
}
