$ErrorActionPreference = 'SilentlyContinue'
$chrome = (Get-Process chrome).Id
$acc = @{}
foreach ($i in 1..6) {
  foreach ($c in (Get-Counter '\GPU Engine(*)\Utilization Percentage' -MaxSamples 1).CounterSamples) {
    if ($c.InstanceName -match 'pid_(\d+)_' -and $chrome -contains [int]$Matches[1] -and $c.CookedValue -gt 0.4) {
      $luid = ([regex]::Match($c.InstanceName, 'luid_0x00000000_0x([0-9a-f]+)')).Groups[1].Value
      $eng = ([regex]::Match($c.InstanceName, 'engtype_(.+)$')).Groups[1].Value
      $k = "$luid|$eng"
      if (-not $acc.ContainsKey($k)) { $acc[$k] = @{ sum = 0.0; n = 0 } }
      $acc[$k].sum += $c.CookedValue; $acc[$k].n++
    }
  }
  Start-Sleep -Milliseconds 500
}
"chrome.exe pids: $($chrome -join ',')"
$acc.GetEnumerator() | Sort-Object { $_.Value.sum } -Descending | ForEach-Object {
  "luid=0x{0}  {1,-18} avg={2,6:F1}%  n={3}" -f $_.Key.Split('|')[0], $_.Key.Split('|')[1], ($_.Value.sum / $_.Value.n), $_.Value.n
}
"(dwm/display GPU = luid 0x0000e9dd  |  other adapter = 0x0001000c)"
