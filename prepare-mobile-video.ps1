$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Media.Transcoding.MediaTranscoder, Windows.Media.Transcoding, ContentType=WindowsRuntime]
$null = [Windows.Media.MediaProperties.MediaEncodingProfile, Windows.Media.MediaProperties, ContentType=WindowsRuntime]
$null = [Windows.Media.MediaProperties.VideoEncodingQuality, Windows.Media.MediaProperties, ContentType=WindowsRuntime]
$null = [Windows.Storage.CreationCollisionOption, Windows.Storage, ContentType=WindowsRuntime]
$methods = [System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object Name -eq 'AsTask'
$resultMethod = $methods | Where-Object { $_.IsGenericMethod -and $_.GetGenericArguments().Count -eq 1 -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' } | Select-Object -First 1
$progressMethod = $methods | Where-Object { $_.IsGenericMethod -and $_.GetGenericArguments().Count -eq 1 -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncActionWithProgress`1' } | Select-Object -First 1
function Receive-WinResult($operation, $type) {
 $task = $resultMethod.MakeGenericMethod($type).Invoke($null, @($operation))
 $task.Wait()
 $task.Result
}
function Convert-MobileVideo($sourceName, $outputName) {
 $sourcePath = (Resolve-Path (Join-Path $PSScriptRoot $sourceName)).Path
 $folder = Receive-WinResult ([Windows.Storage.StorageFolder]::GetFolderFromPathAsync($PSScriptRoot)) ([Windows.Storage.StorageFolder])
 $source = Receive-WinResult ([Windows.Storage.StorageFile]::GetFileFromPathAsync($sourcePath)) ([Windows.Storage.StorageFile])
 $dest = Receive-WinResult ($folder.CreateFileAsync($outputName,[Windows.Storage.CreationCollisionOption]::ReplaceExisting)) ([Windows.Storage.StorageFile])
 $profile = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateMp4([Windows.Media.MediaProperties.VideoEncodingQuality]::Wvga)
 $profile.Audio = $null
 $profile.Video.Width = 480
 $profile.Video.Height = 480
 $profile.Video.Bitrate = 650000
 $profile.Video.FrameRate.Numerator = 24
 $profile.Video.FrameRate.Denominator = 1
 $transcoder = [Windows.Media.Transcoding.MediaTranscoder]::new()
 $prepared = Receive-WinResult ($transcoder.PrepareFileTranscodeAsync($source,$dest,$profile)) ([Windows.Media.Transcoding.PrepareTranscodeResult])
 if (-not $prepared.CanTranscode) { throw "Cannot transcode: $($prepared.FailureReason)" }
 $operation = $prepared.TranscodeAsync()
 $task = $progressMethod.MakeGenericMethod([double]).Invoke($null,@($operation))
 $task.Wait()
}
Convert-MobileVideo 'genshin-video.mp4' 'genshin-mobile.mp4'
Convert-MobileVideo 'qwen-video-1.mp4' 'categories-mobile.mp4'
