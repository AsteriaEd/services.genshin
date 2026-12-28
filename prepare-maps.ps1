$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$temp = Join-Path $env:LOCALAPPDATA 'Temp'
$maps = @(
 @('codex-clipboard-f07e36e6-4838-44eb-b90b-a440f069d198.png','map-1.png'),
 @('codex-clipboard-3a25d6a3-e980-453b-94d8-e525310ca39d.png','map-2.png'),
 @('codex-clipboard-fe2d7bbe-f64b-4b7d-afc1-8692786f930e.png','map-3.png'),
 @('codex-clipboard-61accfe1-01e6-4d17-9b38-d8cb140506de.png','map-4.png')
)
foreach ($map in $maps) {
 $source = [System.Drawing.Image]::FromFile((Join-Path $temp $map[0]))
 $output = [System.Drawing.Bitmap]::new(192,192)
 $graphics = [System.Drawing.Graphics]::FromImage($output)
 try {
  $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $side = [Math]::Min($source.Width,$source.Height)
  $rect = [System.Drawing.Rectangle]::new([int](($source.Width-$side)/2),[int](($source.Height-$side)/2),$side,$side)
  $graphics.DrawImage($source,[System.Drawing.Rectangle]::new(0,0,192,192),$rect,[System.Drawing.GraphicsUnit]::Pixel)
  $output.Save((Join-Path (Join-Path $PSScriptRoot 'icons') $map[1]),[System.Drawing.Imaging.ImageFormat]::Png)
 } finally { $graphics.Dispose(); $output.Dispose(); $source.Dispose() }
}
