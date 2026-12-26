param([int]$Seconds = 10)
$ErrorActionPreference = 'Stop'

$src = @"
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;

public class RawProbe {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct WNDCLASSW {
    public uint style; public IntPtr lpfnWndProc; public int cbClsExtra; public int cbWndExtra;
    public IntPtr hInstance; public IntPtr hIcon; public IntPtr hCursor; public IntPtr hbrBackground;
    public string lpszMenuName; public string lpszClassName;
  }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWINPUTDEVICE { public ushort usUsagePage; public ushort usUsage; public uint dwFlags; public IntPtr hwndTarget; }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWINPUTHEADER { public uint dwType; public uint dwSize; public IntPtr hDevice; public IntPtr wParam; }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWMOUSE { public ushort usFlags; public ushort ulButtons; public uint ulRawButtons; public int lLastX; public int lLastY; public uint ulExtraInformation; }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWINPUT { public RAWINPUTHEADER header; public RAWMOUSE mouse; }
  [StructLayout(LayoutKind.Sequential)]
  public struct MSG { public IntPtr hwnd; public uint message; public IntPtr wParam; public IntPtr lParam; public uint time; public int x; public int y; public uint lPrivate; }

  delegate IntPtr WndProcDelegate(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam);
  static WndProcDelegate _proc = WndProc;

  [DllImport("user32.dll", CharSet = CharSet.Unicode, SetLastError = true)] static extern ushort RegisterClassW(ref WNDCLASSW wc);
  [DllImport("user32.dll", CharSet = CharSet.Unicode, SetLastError = true)] static extern IntPtr CreateWindowExW(uint exStyle, string cls, string name, uint style, int x, int y, int w, int h, IntPtr parent, IntPtr menu, IntPtr inst, IntPtr param);
  [DllImport("user32.dll")] static extern IntPtr DefWindowProcW(IntPtr h, uint m, IntPtr w, IntPtr l);
  [DllImport("user32.dll", SetLastError = true)] static extern bool RegisterRawInputDevices(RAWINPUTDEVICE[] d, uint num, uint size);
  [DllImport("user32.dll")] static extern uint GetRawInputData(IntPtr hRawInput, uint cmd, IntPtr pData, ref uint pcbSize, uint cbHeaderSize);
  [DllImport("user32.dll")] static extern int GetMessageW(out MSG m, IntPtr h, uint min, uint max);
  [DllImport("user32.dll")] static extern bool TranslateMessage(ref MSG m);
  [DllImport("user32.dll")] static extern IntPtr DispatchMessageW(ref MSG m);
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] static extern IntPtr GetModuleHandleW(string n);

  public static List<long> Stamps = new List<long>();
  public static List<int> Deltas = new List<int>();

  static IntPtr WndProc(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam) {
    if (msg == 0x00FF) {
      uint size = 0;
      GetRawInputData(lParam, 0x10000003, IntPtr.Zero, ref size, (uint)Marshal.SizeOf(typeof(RAWINPUTHEADER)));
      if (size > 0) {
        IntPtr buf = Marshal.AllocHGlobal((int)size);
        try {
          if (GetRawInputData(lParam, 0x10000003, buf, ref size, (uint)Marshal.SizeOf(typeof(RAWINPUTHEADER))) == size) {
            RAWINPUT ri = (RAWINPUT)Marshal.PtrToStructure(buf, typeof(RAWINPUT));
            if (ri.header.dwType == 0) {
              Stamps.Add(Stopwatch.GetTimestamp());
              Deltas.Add(Math.Abs(ri.mouse.lLastX) + Math.Abs(ri.mouse.lLastY));
            }
          }
        } finally { Marshal.FreeHGlobal(buf); }
      }
    }
    return DefWindowProcW(hWnd, msg, wParam, lParam);
  }

  public static int Run(int seconds) {
    WNDCLASSW wc = new WNDCLASSW();
    wc.style = 0; wc.lpfnWndProc = Marshal.GetFunctionPointerForDelegate(_proc);
    wc.lpszClassName = "RawMouseProbeWnd";
    wc.hInstance = GetModuleHandleW(null);
    RegisterClassW(ref wc);
    IntPtr hwnd = CreateWindowExW(0, "RawMouseProbeWnd", "probe", 0, 0, 0, 0, 0, IntPtr.Zero, IntPtr.Zero, wc.hInstance, IntPtr.Zero);
    if (hwnd == IntPtr.Zero) return -1;

    RAWINPUTDEVICE[] rid = new RAWINPUTDEVICE[1];
    rid[0].usUsagePage = 0x01; rid[0].usUsage = 0x02; rid[0].dwFlags = 0x00000100; rid[0].hwndTarget = hwnd;
    if (!RegisterRawInputDevices(rid, 1, (uint)Marshal.SizeOf(typeof(RAWINPUTDEVICE)))) return -2;

    Stopwatch sw = Stopwatch.StartNew();
    while (sw.Elapsed.TotalSeconds < seconds) {
      MSG m;
      while (PeekMessageW(out m, IntPtr.Zero, 0, 0, 1)) {
        TranslateMessage(ref m);
        DispatchMessageW(ref m);
      }
      System.Threading.Thread.Sleep(1);
    }
    return Stamps.Count;
  }

  [DllImport("user32.dll")] static extern bool PeekMessageW(out MSG m, IntPtr h, uint min, uint max, uint remove);

  public static string Report(int seconds) {
    if (Stamps.Count < 5) return "NO REPORTS - did you move the mouse? (captured " + Stamps.Count + ")";
    if (Stamps.Count < 2) return "only " + Stamps.Count + " report(s)";
    double hz = Stamps.Count / (double)seconds;
    List<double> gaps = new List<double>();
    for (int i = 1; i < Stamps.Count; i++) gaps.Add((Stamps[i] - Stamps[i - 1]) * 1000.0 / Stopwatch.Frequency);
    gaps.Sort();
    double sum = 0; foreach (double g in gaps) sum += g;
    int under1_5 = 0, gt4 = 0, gt8 = 0, gt16 = 0;
    foreach (double g in gaps) { if (g < 1.5) under1_5++; if (g > 4) gt4++; if (g > 8) gt8++; if (g > 16) gt16++; }
    int totalDelta = 0; foreach (int d in Deltas) totalDelta += d;
    return String.Format(
      "reports={0}  rate={1:F0} Hz  mean_gap={2:F3} ms  median_gap={3:F3} ms  p95_gap={4:F3} ms  max_gap={5:F2} ms\n" +
      "gaps<=1.5ms: {6} ({7:F1}%)   gaps>4ms: {8}   gaps>8ms: {9}   gaps>16ms: {10}   total_pixels_moved={11}",
      Stamps.Count, hz, sum / gaps.Count, gaps[gaps.Count / 2], gaps[(int)(gaps.Count * 0.95)], gaps[gaps.Count - 1],
      under1_5, 100.0 * under1_5 / gaps.Count, gt4, gt8, gt16, totalDelta);
  }
}
"@
Add-Type -TypeDefinition $src

Write-Host ""
Write-Host "=== MOUSE REPORT-RATE PROBE ===" -ForegroundColor Cyan
Write-Host "Starting in 3 seconds. Then SHAKE / CIRCLE the mouse fast for $Seconds seconds." -ForegroundColor Yellow
Write-Host "(keep shaking until it prints the result)" -ForegroundColor Yellow
Start-Sleep -Seconds 3

$n = [RawProbe]::Run($Seconds)
Write-Host ""
Write-Host ([RawProbe]::Report($Seconds))
Write-Host ""
Write-Host "Interpretation:" -ForegroundColor Cyan
Write-Host "  ~1000 Hz, median gap ~1 ms, almost no gaps > 4 ms  -> mouse/USB path is HEALTHY"
Write-Host "  125 Hz (median gap ~8 ms) or many gaps > 8 ms      -> problem is the mouse report rate / USB hub"
