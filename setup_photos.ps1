$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Force -Path "public\photos" | Out-Null
$files = Get-ChildItem -Path "public" -File -Include "*.jpg","*.jpeg","*.png" | Sort-Object Name
$i = 1
foreach ($f in $files) {
    $ext = ".jpg"
    $newName = ("photo-{0:00}{1}" -f $i, $ext)
    $dest = Join-Path "public\photos" $newName
    Write-Host "Moving $($f.Name) to $dest"
    Move-Item $f.FullName $dest -Force
    $i++
}
Write-Host "Done organizing photos."
