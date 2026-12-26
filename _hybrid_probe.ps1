$ErrorActionPreference = 'SilentlyContinue'
"admin=" + ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)

"--- lenovo wmi classes ---"
Get-CimClass -Namespace root/wmi | Where-Object { $_.CimClassName -match 'Lenovo|GAMEZONE|GameZone|Legion' } | Select-Object -ExpandProperty CimClassName

"--- hybrid mode via LENOVO_GAMEZONE_DATA ---"
$gz = Get-CimInstance -Namespace root/wmi -ClassName LENOVO_GAMEZONE_DATA
if (-not $gz) { "class LENOVO_GAMEZONE_DATA not present"; return }
$gz.PSObject.Properties | Where-Object { $_.Name -notmatch 'Cim|PS' } | ForEach-Object { "  {0} = {1}" -f $_.Name, $_.Value }
foreach ($m in @('GetHybridModeStatus', 'IsHybridModeEnabled', 'GetHybridMode')) {
  try {
    $r = Invoke-CimMethod -InputObject $gz -MethodName $m
    "  $m -> " + (($r.PSObject.Properties | Where-Object { $_.Name -notmatch 'Cim' } | ForEach-Object { "$($_.Name)=$($_.Value)" }) -join ' ')
  } catch { "  $m -> not available" }
}
