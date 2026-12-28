param([switch]$WishesOnly, [switch]$TalentsOnly)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -ReferencedAssemblies System.Drawing -TypeDefinition @'
using System.Drawing;
using System.Drawing.Imaging;
public static class IconCrop {
 public static void Save(string source, string destination, int x, int y, int w, int h) {
  using (var input = new Bitmap(source))
  using (var output = new Bitmap(w,h,PixelFormat.Format32bppArgb)) {
   for(int j=0;j<h;j++) for(int i=0;i<w;i++) {
    var c=input.GetPixel(x+i,y+j);
    int min=System.Math.Min(c.R,System.Math.Min(c.G,c.B));
    int max=System.Math.Max(c.R,System.Math.Max(c.G,c.B));
    int alpha=255;
    if(min>220 && max-min<24) alpha=System.Math.Max(0,(245-min)*255/25);
    output.SetPixel(i,j,Color.FromArgb(alpha,c.R,c.G,c.B));
   }
   output.Save(destination,ImageFormat.Png);
  }
 }
}
'@
$downloads = Join-Path $env:USERPROFILE 'Downloads'
$target = Join-Path $PSScriptRoot 'icons'
New-Item -ItemType Directory -Force -Path $target | Out-Null
if (-not $WishesOnly -and -not $TalentsOnly) {
$collage = Join-Path $downloads '4fd08fc16f1a1915702de2672bb94d56.jpg'
$regions = @(
 @('pyro',20,135,515,535), @('geo',560,135,530,535), @('dendro',1110,135,505,535),
 @('anemo',55,680,470,560), @('hydro',565,680,525,560), @('electro',1130,680,480,560)
)
foreach ($region in $regions) {
 [IconCrop]::Save($collage,(Join-Path $target ($region[0]+'.png')),$region[1],$region[2],$region[3],$region[4])
}
[IconCrop]::Save((Join-Path $downloads 'b3fed8469a8ba3e7d914f48b48b3a694.medium.jpg'),(Join-Path $target 'lunar.png'),0,0,360,360)
Copy-Item -LiteralPath (Join-Path $downloads 'cryoculus.webp') -Destination (Join-Path $target 'cryo.webp')
}
if ($TalentsOnly) {
 $tempImages = Join-Path $env:LOCALAPPDATA 'Temp'
 $talentFiles = @(
  @('codex-clipboard-3880f0a2-ac34-4a1e-91fb-01fee3a1092c.png','talent-gold.png'),
  @('codex-clipboard-941746a4-2460-4cdf-8948-2705654dde88.png','talent-blue.png'),
  @('codex-clipboard-539d8468-4fc0-409c-9507-9a2c35330ba3.png','talent-teal.png')
 )
 foreach ($entry in $talentFiles) {
  $source = Join-Path $tempImages $entry[0]
  $image = [System.Drawing.Image]::FromFile($source)
  $width = $image.Width
  $height = $image.Height
  $image.Dispose()
  [IconCrop]::Save($source,(Join-Path $target $entry[1]),0,0,$width,$height)
 }
} else {
$tempImages = Join-Path $env:LOCALAPPDATA 'Temp'
[IconCrop]::Save((Join-Path $tempImages 'codex-clipboard-2abecb5e-0456-4b2e-a6f0-c6e7d7a76bbf.png'),(Join-Path $target 'intertwined-fate.png'),105,0,270,270)
[IconCrop]::Save((Join-Path $tempImages 'codex-clipboard-9a33dd29-e204-4e30-9d10-ea24257c386c.png'),(Join-Path $target 'primogem.png'),0,0,320,320)
}
