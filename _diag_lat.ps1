$ErrorActionPreference = 'Stop'
$src = @"
using System;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Threading;

public class Lat {
  [StructLayout(LayoutKind.Sequential)]
  public struct RATIO { public uint n; public uint d; }

  [StructLayout(LayoutKind.Sequential)]
  public struct DWM_TIMING_INFO {
    public uint cbSize;
    public RATIO rateRefresh;
    public ulong qpcRefreshPeriod;
    public RATIO rateCompose;
    public ulong qpcVBlank;
    public ulong cRefresh;
    public uint cDXRefresh;
    public ulong qpcCompose;
    public ulong cFrame;
    public uint cDXPresent;
    public ulong cRefreshFrame;
    public ulong cFrameSubmitted;
    public uint cDXPresentSubmitted;
    public ulong cFrameConfirmed;
    public uint cDXPresentConfirmed;
    public ulong cRefreshConfirmed;
    public uint cDXRefreshConfirmed;
    public ulong cFramesLate;
    public uint cFramesOutstanding;
    public ulong cFrameDisplayed;
    public ulong qpcFrameDisplayed;
    public ulong cRefreshFrameDisplayed;
    public ulong cFrameComplete;
    public ulong qpcFrameComplete;
    public ulong cFramePending;
    public ulong qpcFramePending;
    public ulong cFramesDisplayed;
    public ulong cFramesComplete;
    public ulong cFramesPending;
    public ulong cFramesAvailable;
    public ulong cFramesDropped;
    public ulong cFramesMissed;
    public ulong cRefreshNextDisplayed;
    public ulong cRefreshNextPresented;
    public ulong cRefreshesDisplayed;
    public ulong cRefreshesPresented;
    public ulong cRefreshStarted;
    public ulong cPixelsReceived;
    public ulong cPixelsDrawn;
    public ulong cBuffersEmpty;
  }

  [DllImport("dwmapi.dll")]
  public static extern int DwmGetCompositionTimingInfo(IntPtr hwnd, ref DWM_TIMING_INFO info);

  [DllImport("ntdll.dll")]
  public static extern int NtQueryTimerResolution(out uint min, out uint max, out uint cur);

  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct DEVMODE {
    [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 32)] public string dmDeviceName;
    public ushort dmSpecVersion, dmDriverVersion, dmSize, dmDriverExtra;
    public uint dmFields;
    public int dmPositionX, dmPositionY;
    public uint dmDisplayOrientation, dmDisplayFixedOutput;
    public short dmColor, dmDuplex, dmYResolution, dmTTOption, dmCollate;
    [MarshalAs(UnmanagedType.ByValTStr, SizeConst = 32)] public string dmFormName;
    public ushort dmLogPixels;
    public uint dmBitsPerPel, dmPelsWidth, dmPelsHeight, dmDisplayFlags, dmDisplayFrequency;
    public uint dmICMMethod, dmICMIntent, dmMediaType, dmDitherType, dmReserved1, dmReserved2, dmPanningWidth, dmPanningHeight;
  }

  [DllImport("user32.dll", CharSet = CharSet.Unicode)]
  public static extern bool EnumDisplaySettingsW(string dev, uint mode, ref DEVMODE dm);

  [StructLayout(LayoutKind.Sequential)]
  public struct MOUSEINPUT { public int dx, dy; public uint mouseData, dwFlags, time; public IntPtr dwExtraInfo; }
  [StructLayout(LayoutKind.Sequential)]
  public struct INPUT { public uint type; public MOUSEINPUT mi; }
  [DllImport("user32.dll", SetLastError = true)]
  public static extern uint SendInput(uint n, INPUT[] p, int cb);
  [StructLayout(LayoutKind.Sequential)]
  public struct POINT { public int x, y; }
  [DllImport("user32.dll")]
  public static extern bool GetCursorPos(out POINT p);

  public static DWM_TIMING_INFO Timing() {
    DWM_TIMING_INFO t = new DWM_TIMING_INFO();
    t.cbSize = (uint)Marshal.SizeOf(typeof(DWM_TIMING_INFO));
    DwmGetCompositionTimingInfo(IntPtr.Zero, ref t);
    return t;
  }

  public static string TimingDump() {
    DWM_TIMING_INFO t = Timing();
    return String.Format("cbSize={0} rateRefresh={1}/{2} qpcRefreshPeriod={3} rateCompose={4}/{5} cFrame={6} cFramesLate={7} cFramesDisplayed={8} cFramesDropped={9} cFramesMissed={10} cBuffersEmpty={11} cRefresh={12}",
      t.cbSize, t.rateRefresh.n, t.rateRefresh.d, t.qpcRefreshPeriod, t.rateCompose.n, t.rateCompose.d,
      t.cFrame, t.cFramesLate, t.cFramesDisplayed, t.cFramesDropped, t.cFramesMissed, t.cBuffersEmpty, t.cRefresh);
  }

  static void Move(int dx, int dy) {
    INPUT[] inp = new INPUT[1];
    inp[0].type = 0;
    inp[0].mi.dx = dx; inp[0].mi.dy = dy; inp[0].mi.dwFlags = 0x0001;
    SendInput(1, inp, Marshal.SizeOf(typeof(INPUT)));
  }

  // Measure composition rate while the cursor is actually being moved (idle desktop = no presents)
  public static string CursorComposeRate(int ms) {
    DWM_TIMING_INFO a = Timing();
    long framesSent = 0;
    Stopwatch sw = Stopwatch.StartNew();
    while (sw.ElapsedMilliseconds < ms) {
      Move(1, 0); framesSent++;
      Thread.Sleep(1);
      Move(-1, 0);
      Thread.Sleep(1);
    }
    sw.Stop();
    DWM_TIMING_INFO b = Timing();
    double secs = sw.Elapsed.TotalMilliseconds / 1000.0;
    ulong dFrame = b.cFrame - a.cFrame;
    ulong dLate = b.cFramesLate - a.cFramesLate;
    ulong dDrop = b.cFramesDropped - a.cFramesDropped;
    ulong dMiss = b.cFramesMissed - a.cFramesMissed;
    return String.Format("moves={0} secs={1:F2} dFrame={2} composeFPS={3:F1} dLate={4} dDropped={5} dMissed={6}",
      framesSent, secs, dFrame, dFrame / secs, dLate, dDrop, dMiss);
  }

  // Software input path: SendInput -> cursor position visible to GetCursorPos
  public static string InputPath(int iters) {
    long[] lat = new long[iters];
    int x0, y0;
    POINT p;
    GetCursorPos(out p); x0 = p.x; y0 = p.y;
    for (int i = 0; i < iters; i++) {
      GetCursorPos(out p);
      long t0 = Stopwatch.GetTimestamp();
      Move(1, 0);
      int guard = 0;
      while (true) {
        GetCursorPos(out p);
        if (p.x != x0) break;
        if (++guard > 20000000) break;
      }
      lat[i] = (long)((Stopwatch.GetTimestamp() - t0) * 1000000.0 / Stopwatch.Frequency);
      Move(-1, 0);
      Thread.Sleep(3);
      GetCursorPos(out p); x0 = p.x;
    }
    Array.Sort(lat);
    long sum = 0; foreach (long v in lat) sum += v;
    return String.Format("n={0} min={1}us p50={2}us p95={3}us max={4}us avg={5:F0}us",
      iters, lat[0], lat[iters / 2], lat[(int)(iters * 0.95)], lat[iters - 1], sum / (double)iters);
  }

  public static string TimerRes() {
    uint mn, mx, cur;
    NtQueryTimerResolution(out mn, out mx, out cur);
    return String.Format("min={0:F3}ms max={1:F3}ms current={2:F3}ms", mn / 10000.0, mx / 10000.0, cur / 10000.0);
  }

  public static string Mode() {
    DEVMODE dm = new DEVMODE();
    dm.dmSize = (ushort)Marshal.SizeOf(typeof(DEVMODE));
    EnumDisplaySettingsW(null, 0xFFFFFFFF, ref dm);
    return String.Format("{0}x{1} @ {2}Hz {3}bpp flags=0x{4:X}", dm.dmPelsWidth, dm.dmPelsHeight, dm.dmDisplayFrequency, dm.dmBitsPerPel, dm.dmDisplayFlags);
  }
}
"@

Add-Type -TypeDefinition $src -ReferencedAssemblies System.Windows.Forms

"===== CURRENT DISPLAY MODE ====="
[Lat]::Mode()

"===== TIMER RESOLUTION (NtQueryTimerResolution) ====="
[Lat]::TimerRes()

"===== DWM TIMING (instant) ====="
[Lat]::TimingDump()

"===== DWM TIMING (idle, 2s, no mouse movement) ====="
$a = [Lat]::Timing(); Start-Sleep -Seconds 2; $b = [Lat]::Timing()
"dFrame over 2s idle = " + ($b.cFrame - $a.cFrame) + "  => composeFPS=" + (($b.cFrame - $a.cFrame) / 2.0)

"===== DWM COMPOSE RATE WHILE CURSOR IS MOVING (2s) ====="
[Lat]::CursorComposeRate(2000)

"===== SOFTWARE INPUT PATH LATENCY (SendInput -> GetCursorPos) ====="
[Lat]::InputPath(150)

"===== DWM TIMING (after) ====="
[Lat]::TimingDump()
