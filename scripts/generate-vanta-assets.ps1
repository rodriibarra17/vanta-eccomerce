Add-Type -AssemblyName System.Drawing

$outDir = Join-Path $PSScriptRoot "..\public\images"
New-Item -ItemType Directory -Force -Path $outDir | Out-Null

function New-Brush($color) {
  return New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($color))
}

function New-Pen($color, $width = 2) {
  return New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml($color)), $width
}

function Draw-Background($g, $w, $h, $accent) {
  $rect = New-Object System.Drawing.Rectangle 0, 0, $w, $h
  $bg = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, ([System.Drawing.Color]::FromArgb(255, 3, 3, 3)), ([System.Drawing.ColorTranslator]::FromHtml($accent)), 35
  $g.FillRectangle($bg, $rect)
  $stripe = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(24, 255, 255, 255)), 2
  for ($x = -$w; $x -lt ($w * 2); $x += 86) {
    $g.DrawLine($stripe, $x, 0, $x + 520, $h)
  }
  $grid = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(16, 255, 255, 255)), 1
  for ($y = 0; $y -lt $h; $y += 70) {
    $g.DrawLine($grid, 0, $y, $w, $y)
  }
}

function Draw-Boot($g, $w, $h, $accent, $variant) {
  $black = New-Brush "#050505"
  $blue = New-Brush $accent
  $whitePen = New-Object System.Drawing.Pen ([System.Drawing.Color]::FromArgb(150, 255, 255, 255)), 4
  $bluePen = New-Object System.Drawing.Pen ([System.Drawing.ColorTranslator]::FromHtml($accent)), 6

  $upper = [System.Drawing.Point[]]@(
    [System.Drawing.Point]::new(190, 505),
    [System.Drawing.Point]::new(360, 332),
    [System.Drawing.Point]::new(666, 342),
    [System.Drawing.Point]::new(960, 454),
    [System.Drawing.Point]::new(1018, 526),
    [System.Drawing.Point]::new(850, 584),
    [System.Drawing.Point]::new(482, 585),
    [System.Drawing.Point]::new(248, 550)
  )
  $g.FillPolygon($black, $upper)
  $g.DrawPolygon($bluePen, $upper)

  $flash = [System.Drawing.Point[]]@(
    [System.Drawing.Point]::new(570, 366),
    [System.Drawing.Point]::new(814, 438),
    [System.Drawing.Point]::new(622, 442),
    [System.Drawing.Point]::new(754, 522),
    [System.Drawing.Point]::new(438, 478)
  )
  $g.FillPolygon($blue, $flash)

  for ($i = 0; $i -lt 6; $i++) {
    $x = 430 + ($i * 58)
    $g.DrawLine($whitePen, $x, 405, $x + 52, 475)
  }

  $sole = New-Object System.Drawing.Rectangle 238, 566, 720, 42
  $g.FillRectangle($blue, $sole)
  for ($i = 0; $i -lt 8; $i++) {
    $stud = New-Object System.Drawing.Rectangle (285 + ($i * 78)), 606, 34, 40
    $g.FillEllipse($black, $stud)
  }

  $font = New-Object System.Drawing.Font "Arial Black", 30
  $textBrush = New-Brush "#ffffff"
  $g.DrawString("VANTA VERIFIED", $font, $textBrush, 70, 60)

  $small = New-Object System.Drawing.Font "Arial", 18, ([System.Drawing.FontStyle]::Bold)
  $g.DrawString($variant.ToUpperInvariant(), $small, $blue, 74, 112)
}

function Save-Boot($name, $accent, $variant) {
  $w = 1200
  $h = 900
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  Draw-Background $g $w $h $accent
  Draw-Boot $g $w $h $accent $variant
  $path = Join-Path $outDir $name
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose()
  $bmp.Dispose()
}

Save-Boot "boot-speed.png" "#55C7FF" "Futbol 11"
Save-Boot "boot-control.png" "#7EE7FF" "Futbol 5"
Save-Boot "boot-futsal.png" "#FFFFFF" "Futsal"
Save-Boot "boot-elite.png" "#55C7FF" "Elite FG"
Save-Boot "boot-attack.png" "#9DEBFF" "Speed Pro"
Save-Boot "boot-barrio.png" "#55C7FF" "Barrio TF"

Save-Boot "hero-product.png" "#55C7FF" "Dominio total"
Save-Boot "tournament-night.png" "#55C7FF" "Torneo urbano"
