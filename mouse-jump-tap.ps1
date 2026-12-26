param([int]$Seconds = 25)
$ErrorActionPreference = 'Stop'

$src = @"
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;

public class MouseTap {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct WNDCLASSW { public uint style; public IntPtr lpfnWndProc; public int cbClsExtra, cbWndExtra; public IntPtr hInstance, hIcon, hCursor, hbrBackground; public string lpszMenuName; public string lpszClassName; }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWINPUTDEVICE { public ushort usUsagePage, usUsage; public uint dwFlags; public IntPtr hwndTarget; }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWINPUTHEADER { public uint dwType, dwSize; public IntPtr hDevice, wParam; }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWMOUSE { public ushort usFlags, ulButtons; public uint ulRawButtons; public int lLastX, lLastY; public uint ulExtraInformation; }
  [StructLayout(LayoutKind.Sequential)]
  public struct RAWINPUT { public RAWINPUTHEADER header; public RAWMOUSE mouse; }
  [StructLayout(LayoutKind.Sequential)]
  public struct MSG { public IntPtr hwnd; public uint message; public IntPtr wParam, lParam; public uint time; public int x, y; public uint lPrivate; }
  [StructLayout(LayoutKind.Sequential)]
  public struct POINT { public int x, y; }

  delegate IntPtr WndProcDelegate(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam);
  static WndProcDelegate _proc = WndProc;

  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern ushort RegisterClassW(ref WNDCLASSW wc);
  [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern IntPtr CreateWindowExW(uint exStyle, string cls, string name, uint style, int x, int y, int w, int h, IntPtr parent, IntPtr menu, IntPtr inst, IntPtr param);
  [DllImport("user32.dll")] static extern IntPtr DefWindowProcW(IntPtr h, uint m, IntPtr w, IntPtr l);
  [DllImport("user32.dll")] static extern bool DestroyWindow(IntPtr h);
  [DllImport("user32.dll")] static extern bool RegisterRawInputDevices(RAWINPUTDEVICE[] d, uint num, uint size);
  [DllImport("user32.dll")] static extern uint GetRawInputData(IntPtr hRawInput, uint cmd, IntPtr pData, ref uint pcbSize, uint cbHeaderSize);
  [DllImport("user32.dll")] static extern uint GetRawInputDeviceInfoW(IntPtr hDevice, uint cmd, IntPtr pData, ref uint pcbSize);
  [DllImport("user32.dll")] static extern int GetMessageW(out MSG m, IntPtr h, uint min, uint max);
  [DllImport("user32.dll")] static extern bool TranslateMessage(ref MSG m);
  [DllImport("user32.dll")] static extern IntPtr DispatchMessageW(ref MSG m);
  [DllImport("user32.dll")] static extern bool PeekMessageW(out MSG m, IntPtr h, uint min, uint max, uint remove);
  [DllImport("user32.dll")] static extern bool GetCursorPos(out POINT p);
  [DllImport("kernel32.dll", CharSet = CharSet.Unicode)] static extern IntPtr GetModuleHandleW(string n);

  static Dictionary<IntPtr, string> names = new Dictionary<IntPtr, string>();
  static Dictionary<IntPtr, int[]> stats = new Dictionary<IntPtr, int[]>();
  static List<string> jumps = new List<string>();
  static List<string> absolutes = new List<string>();
  static Stopwatch clock = new Stopwatch();
  static int lastX = -1, lastY = -1;
  static int total = 0;

  static string NameOf(IntPtr dev) {
    string n;
    if (names.TryGetValue(dev, out n)) return n;
    uint size = 0;
    GetRawInputDeviceInfoW(dev, 0x20000007, IntPtr.Zero, ref size);
    if (size > 0) {
      IntPtr buf = Marshal.AllocHGlobal((int)size * 2);
      try {
        if (GetRawInputDeviceInfoW(dev, 0x20000007, buf, ref size) > 0)
          n = Marshal.PtrToStringUni(buf);
      } finally { Marshal.FreeHGlobal(buf); }
    }
    if (n == null) n = "unknown:" + dev.ToString("X");
    names[dev] = n;
    return n;
  }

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
              total++;
              IntPtr dev = ri.header.hDevice;
              int[] s;
              if (!stats.TryGetValue(dev, out s)) { s = new int[3]; stats[dev] = s; NameOf(dev); }
              s[0]++;
              bool isAbs = (ri.mouse.usFlags & 0x01) != 0;
              if (isAbs) {
                s[1]++;
                if (absolutes.Count < 12)
                  absolutes.Add(String.Format("t={0:F0}ms dev={1} flags=0x{2:X} x={3} y={4}",
                    clock.Elapsed.TotalMilliseconds, NameOf(dev), ri.mouse.usFlags, ri.mouse.lLastX, ri.mouse.lLastY));
              }
              int mag = Math.Abs(ri.mouse.lLastX) + Math.Abs(ri.mouse.lLastY);
              if (mag > s[2]) s[2] = mag;

              POINT p; GetCursorPos(out p);
              if (lastX >= 0) {
                int jx = p.x - lastX, jy = p.y - lastY;
                if (Math.Abs(jx) > 150 || Math.Abs(jy) > 150) {
                  if (jumps.Count < 12)
                    jumps.Add(String.Format("t={0:F0}ms dev={1} abs={2} delta=({3},{4}) -> pos=({5},{6})",
                      clock.Elapsed.TotalMilliseconds, NameOf(dev), isAbs, jx, jy, p.x, p.y));
                }
              }
              lastX = p.x; lastY = p.y;
            }
          }
        } finally { Marshal.FreeHGlobal(buf); }
      }
    }
    return DefWindowProcW(hWnd, msg, wParam, lParam);
  }

  public static string Run(int seconds) {
    WNDCLASSW wc = new WNDCLASSW();
    wc.lpfnWndProc = Marshal.GetFunctionPointerForDelegate(_proc);
    wc.lpszClassName = "MouseTapWnd";
    wc.hInstance = GetModuleHandleW(null);
    RegisterClassW(ref wc);
    IntPtr hwnd = CreateWindowExW(0, "MouseTapWnd", "tap", 0, 0, 0, 0, 0, IntPtr.Zero, IntPtr.Zero, wc.hInstance, IntPtr.Zero);
    if (hwnd == IntPtr.Zero) return "cannot create window";
    try {
      RAWINPUTDEVICE[] rid = new RAWINPUTDEVICE[1];
      rid[0].usUsagePage = 0x01; rid[0].usUsage = 0x02; rid[0].dwFlags = 0x00000100; rid[0].hwndTarget = hwnd;
      if (!RegisterRawInputDevices(rid, 1, (uint)Marshal.SizeOf(typeof(RAWINPUTDEVICE)))) return "RegisterRawInputDevices failed";
      clock.Start();
      while (clock.Elapsed.TotalSeconds < seconds) {
        MSG m;
        while (PeekMessageW(out m, IntPtr.Zero, 0, 0, 1)) { TranslateMessage(ref m); DispatchMessageW(ref m); }
        System.Threading.Thread.Sleep(1);
      }
      clock.Stop();
      StringBuilder sb = new StringBuilder();
      sb.AppendLine("total reports = " + total + "  (" + (total / (double)seconds).ToString("F0") + " Hz)");
      sb.AppendLine("--- devices seen ---");
      foreach (KeyValuePair<IntPtr, int[]> kv in stats) {
        string nm = names.ContainsKey(kv.Key) ? names[kv.Key] : kv.Key.ToString("X");
        sb.AppendLine(String.Format("reports={0,-6} absolute={1,-5} maxDelta={2,-5} {3}", kv.Value[0], kv.Value[1], kv.Value[2], nm));
      }
      sb.AppendLine("--- cipher: absolute-coordinate events ---");
      if (absolutes.Count == 0) sb.AppendLine("(none)");
      foreach (string s in absolutes) sb.AppendLine(s);
      sb.AppendLine("--- jumps > 150px in one step ---");
      if (jumps.Count == 0) sb.AppendLine("(none)");
      foreach (string s in jumps) sb.AppendLine(s);
      return sb.ToString();
    } finally {
      DestroyWindow(hwnd);
    }
  }
}
"@
Add-Type -TypeDefinition $src

Write-Host "Quan sat $Seconds giay. Gio hay di chuyen / lac chuot binh thuong." -ForegroundColor Yellow
Start-Sleep -Seconds 2
$report = [MouseTap]::Run($Seconds)
Write-Host ""
Write-Host $report
Write-Host "Doc ket qua: co dong 'absolute=' > 0 hoac jump -> thu pham la device o dong do."
