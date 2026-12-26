$ErrorActionPreference = 'SilentlyContinue'
"--- thiet bi chuot trong System log (3 ngay) ---"
Get-WinEvent -FilterHashtable @{ LogName = 'System'; StartTime = (Get-Date).AddDays(-3) } -MaxEvents 4000 |
  Where-Object { $_.Message -match 'C07E|046D' } |
  Select-Object -First 20 TimeCreated, ProviderName, LevelDisplayName, Id, @{ n = 'M'; e = { $_.Message.Split([char]10)[0] } } |
  Format-Table -AutoSize -Wrap

"--- Kernel-PnP / USB errors (3 ngay) ---"
Get-WinEvent -FilterHashtable @{ LogName = 'System'; ProviderName = @('Microsoft-Windows-Kernel-PnP', 'USBHUB3', 'usbhub3', 'Microsoft-Windows-USB-USBHUB3'); StartTime = (Get-Date).AddDays(-3) } -MaxEvents 200 |
  Select-Object -First 20 TimeCreated, ProviderName, LevelDisplayName, Id, @{ n = 'M'; e = { $_.Message.Split([char]10)[0] } } |
  Format-Table -AutoSize -Wrap

"--- driver reset / app-hang / unexpected shutdown (3 ngay, loi) ---"
Get-WinEvent -FilterHashtable @{ LogName = 'System'; Level = 1, 2; StartTime = (Get-Date).AddDays(-3) } -MaxEvents 300 |
  Select-Object -First 15 TimeCreated, ProviderName, Id, @{ n = 'M'; e = { $_.Message.Split([char]10)[0] } } |
  Format-Table -AutoSize -Wrap
