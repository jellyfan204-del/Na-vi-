Add-Type -AssemblyName System.Windows.Forms
$dialog = New-Object System.Windows.Forms.OpenFileDialog
$dialog.Filter = 'TorukSC font ZIP (*.zip)|*.zip'
$dialog.Title = 'Select your original toruksc-font.zip'
if ($dialog.ShowDialog() -ne 'OK') { exit }
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [IO.Compression.ZipFile]::OpenRead($dialog.FileName)
try {
 $entry = $zip.Entries | Where-Object { $_.Name -eq 'torukscregular-z8ma1.ttf' } | Select-Object -First 1
 if (-not $entry) { throw 'TorukSC font not found in selected ZIP.' }
 [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, (Join-Path $PSScriptRoot 'torukscregular-z8ma1.ttf'), $true)
 Write-Host 'Font installed in app folder. Upload the app files to GitHub.'
} finally { $zip.Dispose() }
