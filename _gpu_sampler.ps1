$ErrorActionPreference = 'SilentlyContinue'
$end = (Get-Date).AddSeconds(15)
$seen = @{}
while ((Get-Date) -lt $end) {
  foreach ($c in (Get-Counter '\GPU Engine(*)\Utilization Percentage' -MaxSamples 1).CounterSamples) {
    if ($c.CookedValue -gt 1) {
      $l = ([regex]::Match($c.InstanceName, 'luid_0x00000000_0x([0-9a-f]+)')).Groups[1].Value
      $p = ([regex]::Match($c.InstanceName, 'pid_(\d+)')).Groups[1].Value
      $n = (Get-Process -Id $p).Name
      $k = "$n|0x$l"
      if (-not $seen.ContainsKey($k)) { $seen[$k] = 0 }
      if ($c.CookedValue -gt $seen[$k]) { $seen[$k] = [math]::Round($c.CookedValue, 1) }
    }
  }
}
$seen.GetEnumerator() | Sort-Object Value -Descending | Select-Object -First 12 | ForEach-Object { "{0,-28} max={1}%" -f $_.Key, $_.Value }
