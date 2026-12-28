$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Storage.FileProperties.ThumbnailMode, Windows.Storage, ContentType=WindowsRuntime]
$method = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethod -and $_.GetGenericArguments().Count -eq 1 -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
function Receive-Result($operation,$type) {
 $task = $method.MakeGenericMethod($type).Invoke($null,@($operation))
 $task.Wait()
 $task.Result
}
Add-Type -AssemblyName System.Drawing
foreach ($entry in @(@('genshin-mobile-fast.mp4','home-cover.jpg'),@('categories-mobile-fast.mp4','categories-cover.jpg'))) {
 $file = Receive-Result ([Windows.Storage.StorageFile]::GetFileFromPathAsync((Resolve-Path (Join-Path $PSScriptRoot $entry[0])).Path)) ([Windows.Storage.StorageFile])
 $thumb = Receive-Result ($file.GetThumbnailAsync([Windows.Storage.FileProperties.ThumbnailMode]::VideosView,1024)) ([Windows.Storage.FileProperties.StorageItemThumbnail])
 if ($null -eq $thumb) { throw 'Thumbnail unavailable' }
 $stream = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($thumb)
 $bitmap = [System.Drawing.Bitmap]::new($stream)
 try {
  $side = [Math]::Min($bitmap.Width,$bitmap.Height)
  $rect = [System.Drawing.Rectangle]::new([int](($bitmap.Width-$side)/2),[int](($bitmap.Height-$side)/2),$side,$side)
  $crop = $bitmap.Clone($rect,$bitmap.PixelFormat)
  try { $crop.Save((Join-Path $PSScriptRoot $entry[1]),[System.Drawing.Imaging.ImageFormat]::Jpeg) } finally { $crop.Dispose() }
 } finally { $bitmap.Dispose(); $stream.Dispose(); $thumb.Dispose() }
}
