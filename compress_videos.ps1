# Пакетное сжатие исходных видео из `raw_videos\` в `public\media\slots\`
# Требует установленный ffmpeg в PATH.
param(
  [int]$Width = 720,
  [int]$Mp4Crf = 28,
  [int]$WebmCrf = 36
)

$ErrorActionPreference = "Stop"
$rawDir = Join-Path $PSScriptRoot "raw_videos"
$outDir = Join-Path $PSScriptRoot "public\media\slots"
New-Item -ItemType Directory -Force -Path $rawDir, $outDir | Out-Null

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
  Write-Host "ERROR: ffmpeg не найден в PATH. Установи через: winget install Gyan.FFmpeg" -ForegroundColor Red
  exit 1
}

$files = Get-ChildItem -Path $rawDir -File | Where-Object { $_.Extension -match '^\.(mp4|mov|webm|mkv)$' }
if (-not $files.Count) {
  Write-Host "Папка raw_videos\ пуста. Положи туда x86-handheld.mp4, android.mp4, linux.mp4, switch.mp4, vita.mp4, n3ds.mp4, remote.mp4" -ForegroundColor Yellow
  exit 0
}

foreach ($f in $files) {
  $base = $f.BaseName
  $mp4Out = Join-Path $outDir "$base.mp4"
  $webmOut = Join-Path $outDir "$base.webm"
  Write-Host "--> Сжимаю $base ($($f.Name)) ..." -ForegroundColor Cyan

  ffmpeg -y -i $f.FullName -an -vf "scale=${Width}:-2:flags=lanczos" `
    -c:v libx264 -crf $Mp4Crf -preset slow -pix_fmt yuv420p -movflags +faststart $mp4Out

  ffmpeg -y -i $f.FullName -an -vf "scale=${Width}:-2:flags=lanczos" `
    -c:v libvpx-vp9 -crf $WebmCrf -b:v 0 -row-mt 1 $webmOut

  $s1 = (Get-Item $mp4Out).Length / 1MB
  $s2 = (Get-Item $webmOut).Length / 1MB
  Write-Host ("    OK: {0}.mp4 ({1:N2} МБ) | {0}.webm ({2:N2} МБ)" -f $base, $s1, $s2) -ForegroundColor Green
}

Write-Host "`nГотово! Все ролики положены в public\media\slots\ и автоматически подхватятся на http://127.0.0.1:4324/" -ForegroundColor Green
