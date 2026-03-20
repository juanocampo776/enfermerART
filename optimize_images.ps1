
# PowerShell script to resize images using System.Drawing
Add-Type -AssemblyName System.Drawing

function Resize-Image {
    param (
        [string]$FilePath,
        [int]$MaxWidth = 800,
        [int]$Quality = 85
    )

    try {
        $img = [System.Drawing.Image]::FromFile($FilePath)
        
        # Check if resize is needed
        if ($img.Width -gt $MaxWidth) {
            $newHeight = [int]($img.Height * ($MaxWidth / $img.Width))
            $newImg = new-object System.Drawing.Bitmap($MaxWidth, $newHeight)
            $graph = [System.Drawing.Graphics]::FromImage($newImg)
            
            # High quality settings
            $graph.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
            $graph.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
            $graph.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic

            $graph.DrawImage($img, 0, 0, $MaxWidth, $newHeight)
            
            # Dispose original to overwrite
            $img.Dispose()
            
            # Encoder params for JPEG quality
            $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq "image/jpeg" }
            $encParams = New-Object System.Drawing.Imaging.EncoderParameters(1)
            $encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, $Quality)
            
            # Save
            $newImg.Save($FilePath, $codec, $encParams)
            
            $newImg.Dispose()
            $graph.Dispose()
            
            Write-Host "Resized: $FilePath"
        } else {
            $img.Dispose()
            Write-Host "Skipped (Small enough): $FilePath"
        }
    } catch {
        Write-Host "Error processing $FilePath : $_"
    }
}

# Directories to process
$dirs = @(
    "C:\Users\usuario\Documents\PAGINA ENFERMERART\images\CATALOGO DE PINES",
    "C:\Users\usuario\Documents\PAGINA ENFERMERART\images"
)

foreach ($dir in $dirs) {
    if (Test-Path $dir) {
        Get-ChildItem -Path $dir -Include *.jpg,*.jpeg,*.png,*.JPG,*.JPEG,*.PNG -Recurse | ForEach-Object {
            if ($_.Length -gt 500000) { # Only process files > 500KB
                Resize-Image -FilePath $_.FullName
            }
        }
    }
}

Write-Host "Optimization Complete."
