Add-Type -AssemblyName System.Drawing

$out = Join-Path (Split-Path $PSScriptRoot -Parent) "public\og.jpg"
$W = 1200; $H = 630
$MAXW = 620   # coluna de texto: x 96..716

$bmp = New-Object System.Drawing.Bitmap($W, $H)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias
$tra = [System.Drawing.Color]::FromArgb(0, 13, 16, 17)

function Add-Glow($gfx, $cx, $cy, $radius, $color) {
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $path.AddEllipse(($cx - $radius), ($cy - $radius), ($radius * 2), ($radius * 2))
  $br = New-Object System.Drawing.Drawing2D.PathGradientBrush($path)
  $br.CenterPoint = New-Object System.Drawing.PointF([single]$cx, [single]$cy)
  $br.CenterColor = $color
  $arr = New-Object 'System.Drawing.Color[]' 1
  $arr[0] = $tra
  $br.SurroundColors = $arr
  $gfx.FillRectangle($br, 0, 0, $W, $H)
  $br.Dispose(); $path.Dispose()
}

$g.Clear([System.Drawing.Color]::FromArgb(255, 13, 16, 17))
Add-Glow $g 230 30 620 ([System.Drawing.Color]::FromArgb(62, 250, 189, 0))
Add-Glow $g 1140 610 540 ([System.Drawing.Color]::FromArgb(46, 169, 116, 255))
Add-Glow $g 930 280 380 ([System.Drawing.Color]::FromArgb(30, 69, 224, 210))

# grelha blueprint
$gridPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(15, 242, 239, 230), 1)
for ($x = 0; $x -le $W; $x += 44) { $g.DrawLine($gridPen, $x, 0, $x, $H) }
for ($y = 0; $y -le $H; $y += 44) { $g.DrawLine($gridPen, 0, $y, $W, $y) }
$gridPen.Dispose()

# rede de nos a direita
$rnd = New-Object System.Random(20261212)
$pts = @()
for ($i = 0; $i -lt 34; $i++) {
  $pts += , @([int](740 + $rnd.NextDouble() * 440), [int](60 + $rnd.NextDouble() * 500))
}
$linePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(78, 69, 224, 210), 1)
for ($i = 0; $i -lt $pts.Count; $i++) {
  for ($j = $i + 1; $j -lt $pts.Count; $j++) {
    $dx = $pts[$i][0] - $pts[$j][0]; $dy = $pts[$i][1] - $pts[$j][1]
    if ([Math]::Sqrt($dx * $dx + $dy * $dy) -lt 125) {
      $g.DrawLine($linePen, $pts[$i][0], $pts[$i][1], $pts[$j][0], $pts[$j][1])
    }
  }
}
$linePen.Dispose()
$node = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(200, 250, 189, 0))
foreach ($p in $pts) { $g.FillEllipse($node, $p[0] - 3, $p[1] - 3, 6, 6) }
$node.Dispose()

# fio Ã¢mbar vertical da coluna de texto
$rulePen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 250, 189, 0), 5)
$g.DrawLine($rulePen, 74, 108, 74, 548)
$rulePen.Dispose()

$muted = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 141, 154, 160))
$amber = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 250, 189, 0))
$ink = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(255, 242, 239, 230))
$ink2 = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(235, 207, 202, 191))
$sf = New-Object System.Drawing.StringFormat
$sf.LineAlignment = [System.Drawing.StringAlignment]::Near

$mono = New-Object System.Drawing.Font("Consolas", 15, [System.Drawing.FontStyle]::Regular)
$sub = New-Object System.Drawing.Font("Segoe UI", 21, [System.Drawing.FontStyle]::Regular)
$chipFont = New-Object System.Drawing.Font("Consolas", 18, [System.Drawing.FontStyle]::Bold)

$titles = "Sites, BI e`nautomaÃ§Ã£o que`nvendem sozinhos"
$subtxt = "Landing pages de alta conversÃ£o, dashboards a`npartir de XLSX/CSV e WhatsApp 24/7.`nPlano grÃ¡tis atÃ© 100 linhas."

# ajusta o corpo do titulo para caber na coluna
$size = 62.0
while ($size -gt 28) {
  $title = New-Object System.Drawing.Font("Segoe UI", ([single]$size), [System.Drawing.FontStyle]::Bold)
  $m = $g.MeasureString($titles, $title)
  if ($m.Width -le $MAXW -and $m.Height -le 258) { break }
  $title.Dispose()
  $size -= 2
}
"Largura titulo = {0:N0}px  altura = {1:N0}px  fonte = {2}pt" -f $m.Width, $m.Height, $size
$ms = $g.MeasureString($subtxt, $sub)
"Largura apoio = {0:N0}px (limite {1})" -f $ms.Width, $MAXW
$mc = $g.MeasureString("focoemdados.com.br", $chipFont)
"Largura chip = {0:N0}px" -f $mc.Width

$titleY = 150
$g.DrawString("FOCO EM DADOS  Â·  LUCIANO TAVARES SILVA", $mono, $muted, 96, 108, $sf)
$g.DrawString($titles, $title, $ink, 92, $titleY, $sf)
$subY = $titleY + [int]$m.Height + 18
$g.DrawString($subtxt, $sub, $ink2, 96, $subY, $sf)

$chipY = 500
$chipW = [int]$mc.Width + 36
$chipPen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(255, 250, 189, 0), 2)
$g.DrawRectangle($chipPen, 96, $chipY, $chipW, 48)
$chipPen.Dispose()
$g.DrawString("focoemdados.com.br", $chipFont, $amber, 114, ($chipY + 12), $sf)
$g.DrawString("ORÃ‡AMENTO PELO WHATSAPP EM MINUTOS", $mono, $muted, (96 + $chipW + 22), ($chipY + 14), $sf)

$title.Dispose(); $mono.Dispose(); $sub.Dispose(); $chipFont.Dispose()
foreach ($b in @($amber, $muted, $ink, $ink2)) { $b.Dispose() }
$g.Dispose()

# JPEG de qualidade alta (og:image precisa ser leve)
$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters(1)
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]88)
$bmp.Save($out, $codec, $ep)
$bmp.Dispose()
"arquivo = " + [math]::Round((Get-Item $out).Length / 1kb) + " kb"
