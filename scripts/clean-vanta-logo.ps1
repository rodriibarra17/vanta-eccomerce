Add-Type -AssemblyName System.Drawing

$src = Join-Path $PSScriptRoot "..\public\brand\vanta-logo.png"
$out = Join-Path $PSScriptRoot "..\public\brand\vanta-logo-clean.png"
$source = [System.Drawing.Bitmap]::FromFile((Resolve-Path $src))

$minX = $source.Width
$minY = $source.Height
$maxX = 0
$maxY = 0

for ($y = 0; $y -lt $source.Height; $y++) {
  for ($x = 0; $x -lt $source.Width; $x++) {
    $p = $source.GetPixel($x, $y)
    $brightness = ($p.R + $p.G + $p.B) / 3
    $saturation = [Math]::Max($p.R, [Math]::Max($p.G, $p.B)) - [Math]::Min($p.R, [Math]::Min($p.G, $p.B))
    $isLogo = ($saturation -gt 38) -or ($brightness -lt 48)
    if ($isLogo) {
      if ($x -lt $minX) { $minX = $x }
      if ($y -lt $minY) { $minY = $y }
      if ($x -gt $maxX) { $maxX = $x }
      if ($y -gt $maxY) { $maxY = $y }
    }
  }
}

$pad = 28
$minX = [Math]::Max(0, $minX - $pad)
$minY = [Math]::Max(0, $minY - $pad)
$maxX = [Math]::Min($source.Width - 1, $maxX + $pad)
$maxY = [Math]::Min($source.Height - 1, $maxY + $pad)

$w = $maxX - $minX + 1
$h = $maxY - $minY + 1
$dest = New-Object System.Drawing.Bitmap $w, $h

for ($y = 0; $y -lt $h; $y++) {
  for ($x = 0; $x -lt $w; $x++) {
    $p = $source.GetPixel($x + $minX, $y + $minY)
    $brightness = ($p.R + $p.G + $p.B) / 3
    $saturation = [Math]::Max($p.R, [Math]::Max($p.G, $p.B)) - [Math]::Min($p.R, [Math]::Min($p.G, $p.B))
    $isLogo = ($saturation -gt 38) -or ($brightness -lt 48)
    if ($isLogo) {
      $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(255, $p.R, $p.G, $p.B))
    } else {
      $dest.SetPixel($x, $y, [System.Drawing.Color]::FromArgb(0, $p.R, $p.G, $p.B))
    }
  }
}

$dest.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$source.Dispose()
$dest.Dispose()
