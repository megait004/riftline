$ErrorActionPreference = 'SilentlyContinue'
"--- pointing devices PRESENT right now ---"
Get-PnpDevice -PresentOnly -Class Mouse | Select-Object Status, FriendlyName, InstanceId | Format-Table -AutoSize -Wrap
"--- HID touch/pen/digitizer ---"
Get-PnpDevice -PresentOnly | Where-Object { $_.FriendlyName -match 'touch|pen|digitizer|absolute|tablet' } | Select-Object Status, Class, FriendlyName | Format-Table -AutoSize
"--- mouse settings ---"
Get-ItemProperty 'HKCU:\Control Panel\Mouse' | Select-Object MouseSpeed, MouseSensitivity, MouseThreshold1, MouseThreshold2, MouseTrails, SnapToDefaultButton, SwapMouseButtons | Format-List
"--- problem codes (non-zero) ---"
Get-CimInstance Win32_PnPEntity | Where-Object { $_.PNPClass -in @('Mouse','HIDClass','Keyboard') -and $_.ConfigManagerErrorCode -ne 0 } |
  Select-Object Name, ConfigManagerErrorCode, PNPDeviceID | Format-Table -AutoSize -Wrap
"--- hub / receiver chain ---"
Get-PnpDevice -PresentOnly | Where-Object { $_.InstanceId -match 'VID_046D|VID_0BDA' } | Select-Object Status, FriendlyName, InstanceId | Format-Table -AutoSize -Wrap
"--- ultraviewer / input injectors running ---"
Get-Process | Where-Object { $_.Name -match 'UltraViewer|GHUB|lghub|Reqable' } | Select-Object Name, Id, SessionId | Format-Table -AutoSize
"--- recent input-driver errors in event log (2h) ---"
Get-WinEvent -FilterHashtable @{ LogName = 'System'; StartTime = (Get-Date).AddHours(-2) } -MaxEvents 200 |
  Where-Object { $_.ProviderName -match 'HID|USB|Mou|Kbd|Wudf' -and $_.LevelDisplayName -ne 'Information' } |
  Select-Object -First 12 TimeCreated, ProviderName, LevelDisplayName, @{ n = 'Msg'; e = { $_.Message.Split([char]10)[0] } } | Format-Table -AutoSize -Wrap
