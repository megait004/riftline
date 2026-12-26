param([int]$Seconds = 15)
$ErrorActionPreference = 'Stop'

$src = @"
using System;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;

public class Follow {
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

  static int loops = 0;
  static int[] reports = new int[600];
  static int[] updates = new int[600];
  static long rawSum = 0, pxSum = 0;
  static Stopwatch sw = new Stopwatch();
  static int lastX = -1, lastY = -1;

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
              reports[(int)sw.Elapsed.TotalSeconds]++;
              rawSum += Math.Abs(ri.mouse.lLastX) + Math.Abs(ri.mouse.lLastY);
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
    wc.lpszClassName = "FollowWnd";
    RegisterClassW(ref wc);
    IntPtr hwnd = CreateWindowExW(0, "FollowWnd", "f", 0, 0, 0, 0, 0, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero, IntPtr.Zero);
    if (hwnd == IntPtr.Zero) return "no window";
    try {
      RAWINPUTDEVICE[] rid = new RAWINPUTDEVICE[1];
      rid[0].usUsagePage = 0x01; rid[0].usUsage = 0x02; rid[0].dwFlags = 0x00000100; rid[0].hwndTarget = hwnd;
      if (!RegisterRawInputDevices(rid, 1, (uint)Marshal.SizeOf(typeof(RAWINPUTDEVICE)))) return "register failed";
      timeBeginPeriod(1);
      sw.Start();
      while (sw.Elapsed.TotalSeconds < seconds) {
        loops++;
        MSG m;
        while (PeekMessageW(out m, IntPtr.Zero, 0, 0, 1)) { TranslateMessage(ref m); DispatchMessageW(ref m); }
        POINT p; GetCursorPos(out p);
        if (lastX >= 0 && (p.x != lastX || p.y != lastY)) {
          updates[(int)sw.Elapsed.TotalSeconds]++;
          pxSum += Math.Abs(p.x - lastX) + Math.Abs(p.y - lastY);
        }
        lastX = p.x; lastY = p.y;
        System.Threading.Thread.Sleep(1);
      }
      sw.Stop();
      StringBuilder sb = new StringBuilder();
      sb.AppendLine("sec | raw reports | cursor updates | raw count/update");
      int tr = 0, tu = 0;
      for (int i = 0; i < seconds; i++) {
        tr += reports[i]; tu += updates[i];
        sb.AppendLine(String.Format("{0,3} | {1,11} | {2,14} | {3,15:F2}", i, reports[i], updates[i],
          updates[i] == 0 ? 0.0 : (double)reports[i] / updates[i]));
      }
      sb.AppendLine(String.Format("TOTAL raw={0} updates={1}  rawHz={2:F0} updateHz={3:F0}", tr, tu, tr / (double)seconds, tu / (double)seconds));
      sb.AppendLine(String.Format("raw counts total={0} px moved total={1}  => px/count={2:F3}", rawSum, pxSum, rawSum == 0 ? 0 : (double)pxSum / rawSum));
      sb.AppendLine(String.Format("sampler loops={0}  => lay mau {1:F0} Hz (phai >> rawHz moi tin duoc updateHz)", loops, loops / (double)seconds));
      return sb.ToString();
    } finally {
      timeEndPeriod(1);
      DestroyWindow(hwnd);
    }
  }
}
"@
Add-Type -TypeDefinition $src

Write-Host "Di chuot lien tuc + giat manh trong $Seconds giay. Bat dau sau 2s..." -ForegroundColor Yellow
Start-Sleep -Seconds 2
Write-Host ""
Write-Host ([Follow]::Run($Seconds))
Write-Host "px/count ~1.0 = 1:1 (khong accel). updateHz thap hon rawHz nhieu = bi nuot/coalesce."
