# PowerShell script to generate PDF from backend_explanation.html using Microsoft Edge headless

$EdgePath = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$HtmlPath = "d:\StudentHub\backend_explanation.html"
$PdfPath = "d:\StudentHub\StudentHub_Backend_Explanation.pdf"

Write-Host "Verifying paths..." -ForegroundColor Cyan

if (-not (Test-Path $EdgePath)) {
    Write-Error "Microsoft Edge not found at standard path: $EdgePath"
    exit 1
}

if (-not (Test-Path $HtmlPath)) {
    Write-Error "Source HTML file not found: $HtmlPath"
    exit 1
}

Write-Host "Generating PDF using headless Microsoft Edge..." -ForegroundColor Yellow

# Execute Edge headless printing
# --headless: runs without showing window.
# --disable-gpu: disabled GPU rendering for headless.
# --print-to-pdf-no-header: hides Edge default print headers (page number, date, title, filepath URL).
# --print-to-pdf: target output path for PDF.
& $EdgePath --headless --disable-gpu --print-to-pdf-no-header --print-to-pdf=$PdfPath $HtmlPath

# Wait a brief moment for the file write lock to release
Start-Sleep -Seconds 2

if (Test-Path $PdfPath) {
    $PdfSize = (Get-Item $PdfPath).Length
    Write-Host "PDF generated successfully!" -ForegroundColor Green
    Write-Host "Output file: $PdfPath" -ForegroundColor Green
    Write-Host "File size: [($PdfSize / 1KB) -as [int]] KB" -ForegroundColor Green
} else {
    Write-Error "Failed to generate PDF file. Edge command completed but output was not found."
    exit 1
}
