# Автоматическая линейка: любые прямые фото/PNG -> идеальные 1280x720 #000000 шаблоны
# Без ffmpeg и Python — работает на встроенном Windows System.Drawing!
# Кладёшь исходники в raw_refs\ (x86-handheld.png, android.png, linux.png, switch.png, vita.png, n3ds.png)
# Запускаешь: powershell -ExecutionPolicy Bypass -File .\prepare_frames.ps1

param(
  [int]$CanvasW = 1280,
  [int]$CanvasH = 720,
  [double]$TargetWidthPct = 0.58,   # 58% ширины = точный масштаб эталонного Steam Deck!
  [double]$TargetHeightPct = 0.72,  # Для высоких консолей (3DS, Miyoo)
  [int]$CenterYPct = 50,
  [int]$BgThreshold = 26            # Порог обрезки почти-чёрного/почти-белого поля
)

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$inDir  = Join-Path $PSScriptRoot "raw_refs"
$outDir = Join-Path $PSScriptRoot "ready_frames"
New-Item -ItemType Directory -Force -Path $inDir, $outDir | Out-Null

$files = Get-ChildItem -Path $inDir -File | Where-Object { $_.Extension -match '^\.(png|jpg|jpeg|webp|bmp)$' }
if (-not $files.Count) {
  Write-Host "Папка raw_refs\ пока пуста." -ForegroundColor Yellow
  Write-Host "Положи туда прямые картинки консолей (android.png, linux.png, switch.png, vita.png, n3ds.png, x86-handheld.png) и запусти снова." -ForegroundColor Cyan
  exit 0
}

function Is-BgPixel($px, $corner) {
  if ($px.A -lt 25) { return $true }
  $dr = [Math]::Abs([int]$px.R - [int]$corner.R)
  $dg = [Math]::Abs([int]$px.G - [int]$corner.G)
  $db = [Math]::Abs([int]$px.B - [int]$corner.B)
  return ($dr -le $BgThreshold -and $dg -le $BgThreshold -and $db -le $BgThreshold)
}

foreach ($f in $files) {
  $src = [System.Drawing.Bitmap]::FromFile($f.FullName)
  try {
    # Sample corners to detect solid background color (white/grey/black)
    $corner = $src.GetPixel(0, 0)
    $minX = $src.Width; $minY = $src.Height; $maxX = -1; $maxY = -1

    # Step 2px for instant speed on large images
    for ($y = 0; $y -lt $src.Height; $y += 2) {
      for ($x = 0; $x -lt $src.Width; $x += 2) {
        if (-not (Is-BgPixel ($src.GetPixel($x, $y)) $corner)) {
          if ($x -lt $minX) { $minX = $x }
          if ($x -gt $maxX) { $maxX = $x }
          if ($y -lt $minY) { $minY = $y }
          if ($y -gt $maxY) { $maxY = $y }
        }
      }
    }

    if ($maxX -le $minX -or $maxY -le $minY) {
      $minX = 0; $minY = 0; $maxX = $src.Width - 1; $maxY = $src.Height - 1
    }

    $cw = ($maxX - $minX + 1)
    $ch = ($maxY - $minY + 1)
    $maxDrawW = [int]($CanvasW * $TargetWidthPct)
    $maxDrawH = [int]($CanvasH * $TargetHeightPct)

    $scale = [Math]::Min(($maxDrawW / [double]$cw), ($maxDrawH / [double]$ch))
    $dw = [int][Math]::Round($cw * $scale)
    $dh = [int][Math]::Round($ch * $scale)
    $dx = [int][Math]::Round(($CanvasW - $dw) / 2.0)
    $dy = [int][Math]::Round(($CanvasH * ($CenterYPct / 100.0)) - ($dh / 2.0))

    $out = New-Object System.Drawing.Bitmap($CanvasW, $CanvasH, [System.Drawing.Imaging.PixelFormat]::Format24bppRgb)
    $g = [System.Drawing.Graphics]::FromImage($out)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::Black)

    $srcRect = New-Object System.Drawing.Rectangle($minX, $minY, $cw, $ch)
    $dstRect = New-Object System.Drawing.Rectangle($dx, $dy, $dw, $dh)
    $g.DrawImage($src, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    $g.Dispose()

    $outPath = Join-Path $outDir ($f.BaseName + ".png")
    $out.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $out.Dispose()

    $pctW = [Math]::Round(($dw / [double]$CanvasW) * 100, 1)
    $pctH = [Math]::Round(($dh / [double]$CanvasH) * 100, 1)
    Write-Host ("OK: {0}.png -> {1}x{2} ({3}% шир. x {4}% выс.) на 1280x720 #000000" -f $f.BaseName, $dw, $dh, $pctW, $pctH) -ForegroundColor Green
  } finally {
    $src.Dispose()
  }
}

Write-Host "`nГотово! Все выровненные шаблоны лежат в ready_frames\" -ForegroundColor Cyan
