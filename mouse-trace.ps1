param([int]$Minutes = 30)
$ErrorActionPreference = 'Stop'

$src = @"
using System;
using System.Diagnostics;
using System.IO;
using System.Runtime.InteropServices;

public class MouseTrace {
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
  [DllImport("user32.dll")] static extern bool TranslateMessage(ref MSG m);
  [DllImport("user32.dll")] static extern IntPtr DispatchMessageW(ref MSG m);
  [DllImport("user32.dll")] static extern bool PeekMessageW(out MSG m, IntPtr h, uint min, uint max, uint remove);
  [DllImport("user32.dll")] static extern bool GetCursorPos(out POINT p);
  [DllImport("winmm.dll")] static extern uint timeBeginPeriod(uint ms);
  [DllImport("winmm.dll")] static extern uint timeEndPeriod(uint ms);

  static StreamWriter log;
  static Stopwatch clock = new Stopwatch();
  static int rawBucket = 0, updBucket = 0;
  static int lastX = -1, lastY = -1;
  static int lastSecond = 0;
  static string lastDevice = "";

  static void W(string s) {
    log.WriteLine(String.Format("{0:HH:mm:ss.fff} [{1,7:F0}ms] {2}", DateTime.Now, clock.Elapsed.TotalMilliseconds, s));
    log.Flush();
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
              rawBucket++;
              if ((ri.mouse.usFlags & 0x01) != 0)
                W(String.Format("ABSOLUTE EVENT flags=0x{0:X} x={1} y={2}", ri.mouse.usFlags, ri.mouse.lLastX, ri.mouse.lLastY));
              int mag = Math.Abs(ri.mouse.lLastX) + Math.Abs(ri.mouse.lLastY);
              if (mag > 60) W("BIG REPORT dx=" + ri.mouse.lLastX + " dy=" + ri.mouse.lLastY);
            }
          }
        } finally { Marshal.FreeHGlobal(buf); }
      }
    }
    return DefWindowProcW(hWnd, msg, wParam, lParam);
  }

  public static void Run(int minutes, string path) {
    log = new StreamWriter(path, false);
    log.AutoFlush = true;
    WNDCLASSW wc = new WNDCLASSW();
    wc.lpfnWndProc = Marshal.GetFunctionPointerForDelegate(_proc);
    wc.lpszClassName = "MouseTraceWnd";
    RegisterClassW(ref wc);
    IntPtr hwnd = CreateWindowExW(0, "MouseTraceWnd", "trace", 0, 0, 0, 0, 0, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero);
    try {
      if (hwnd == IntPtr.Zero) { W("cannot create window"); return; }
      RAWINPUTDEVICE[] rid = new RAWINPUTDEVICE[1];
      rid[0].usUsagePage = 0x01; rid[0].usUsage = 0x02; rid[0].dwFlags = 0x00000100; rid[0].hwndTarget = hwnd;
      if (!RegisterRawInputDevices(rid, 1, (uint)Marshal.SizeOf(typeof(RAWINPUTDEVICE)))) { W("register failed"); return; }
      timeBeginPeriod(1);
      clock.Start();
      W("--- trace start, " + minutes + " min ---");
      while (clock.Elapsed.TotalMinutes < minutes) {
        MSG m;
        while (PeekMessageW(out m, IntPtr.Zero, 0, 0, 1)) { TranslateMessage(ref m); DispatchMessageW(ref m); }
        POINT p; GetCursorPos(out p);
        if (lastX >= 0 && (p.x != lastX || p.y != lastY)) {
          updBucket++;
          int dx = p.x - lastX, dy = p.y - lastY;
          if (Math.Abs(dx) > 100 || Math.Abs(dy) > 100)
            W(String.Format("WARP ({0},{1})->({2},{3}) delta=({4},{5})", lastX, lastY, p.x, p.y, dx, dy));
        }
        lastX = p.x; lastY = p.y;

        int sec = (int)clock.Elapsed.TotalSeconds;
        if (sec != lastSecond) {
          if (rawBucket > 50 && updBucket == 0)
            W(String.Format("STALL rawReports={0} cursorUpdates=0 (chuot dang gui ma con tro dung yen)", rawBucket));
          else if (rawBucket > 0 || updBucket > 0)
            W(String.Format("sec rawReports={0} cursorUpdates={1}", rawBucket, updBucket));
          rawBucket = 0; updBucket = 0; lastSecond = sec;
        }
        System.Threading.Thread.Sleep(1);
      }
      W("--- trace end ---");
    } finally {
      timeEndPeriod(1);
      if (hwnd != IntPtr.Zero) DestroyWindow(hwnd);
      log.Dispose();
    }
  }
}
"@
Add-Type -TypeDefinition $src
[MouseTrace]::Run($Minutes, (Join-Path $PSScriptRoot 'mouse-trace.log'))
