$ErrorActionPreference = 'SilentlyContinue'
Get-Process UltraViewer_Desktop | Stop-Process -Force
"ultraviewer still running: " + (@(Get-Process UltraViewer_Desktop).Count)

"--- current state (should be pre-fix) ---"
"HwSchMode          = " + (Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\GraphicsDrivers' -Name HwSchMode).HwSchMode
"OverlayTestMode    = " + (Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Windows\Dwm' -Name OverlayTestMode -ErrorAction SilentlyContinue).OverlayTestMode
"EnableUlps         = " + (Get-ItemProperty 'HKLM:\SYSTEM\CurrentControlSet\Control\Class\{4d36e968-e325-11ce-bfc1-08002be10318}\0001' -Name EnableUlps).EnableUlps
"Nahimic_Mirroring  = " + (Get-Service Nahimic_Mirroring).Status + " / " + (Get-Service Nahimic_Mirroring).StartType
"TabletInputService = " + (Get-Service TabletInputService).Status + " / " + (Get-Service TabletInputService).StartType
