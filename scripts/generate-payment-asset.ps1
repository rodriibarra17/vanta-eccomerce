Add-Type -AssemblyName System.Drawing

$out = Join-Path $PSScriptRoot "..\public\images\mercadopago.png"
$bmp = New-Object System.Drawing.Bitmap 720, 220
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear([System.Drawing.Color]::Transparent)

$blue = [System.Drawing.Color]::FromArgb(255, 0, 158, 227)
$navy = [System.Drawing.Color]::FromArgb(255, 22, 45, 78)
$muted = [System.Drawing.Color]::FromArgb(255, 80, 99, 120)
$white = [System.Drawing.Color]::White

$blueBrush = New-Object System.Drawing.SolidBrush $blue
$navyBrush = New-Object System.Drawing.SolidBrush $navy
$mutedBrush = New-Object System.Drawing.SolidBrush $muted
$whitePen = New-Object System.Drawing.Pen $white, 8

$g.FillEllipse($blueBrush, 26, 42, 124, 124)
$g.DrawArc($whitePen, 50, 76, 76, 62, 200, 140)
$g.DrawArc($whitePen, 68, 72, 76, 62, 200, 140)

$fontBold = New-Object System.Drawing.Font "Arial", 62, ([System.Drawing.FontStyle]::Bold)
$font = New-Object System.Drawing.Font "Arial", 34, ([System.Drawing.FontStyle]::Regular)
$g.DrawString("Mercado Pago", $fontBold, $navyBrush, 182, 54)
$g.DrawString("pagos seguros", $font, $mutedBrush, 186, 126)

$bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose()
$bmp.Dispose()
