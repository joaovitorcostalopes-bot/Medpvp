param(
    [int]$Port = 8080
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path

$MimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".webp" = "image/webp"
}

$Listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $Port)
$Listener.Start()

Write-Host "====================================================" -ForegroundColor Yellow
Write-Host "  MEDARENA RPG - Servidor Local Iniciado!" -ForegroundColor Green
Write-Host "  Acesse no navegador: http://localhost:$Port" -ForegroundColor Cyan
Write-Host "  Pressione Ctrl+C para encerrar." -ForegroundColor Gray
Write-Host "====================================================" -ForegroundColor Yellow

try {
    while ($true) {
        if (-not $Listener.Pending()) {
            Start-Sleep -Milliseconds 25
            continue
        }
        $Client = $Listener.AcceptTcpClient()
        try {
            $Stream = $Client.GetStream()
            $Stream.ReadTimeout = 3000
            $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::UTF8, $false, 1024, $true)
            $RequestLine = $Reader.ReadLine()
            if ([string]::IsNullOrEmpty($RequestLine)) {
                $Client.Close()
                continue
            }

            # Consume headers
            while ($true) {
                $HeaderLine = $Reader.ReadLine()
                if ([string]::IsNullOrEmpty($HeaderLine)) { break }
            }

            $Parts = $RequestLine.Split(" ")
            $RawUrl = if ($Parts.Length -ge 2) { $Parts[1] } else { "/" }
            $CleanPath = ($RawUrl -split "\?")[0]
            $CleanPath = [System.Uri]::UnescapeDataString($CleanPath)
            if ($CleanPath -eq "/" -or [string]::IsNullOrWhiteSpace($CleanPath)) {
                $CleanPath = "/index.html"
            }

            $RelativePath = $CleanPath.TrimStart("/").Replace("/", [System.IO.Path]::DirectorySeparatorChar)
            $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $RelativePath))

            if (-not $FullPath.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $FullPath -PathType Leaf)) {
                $BodyBytes = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                $Header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($BodyBytes.Length)`r`nConnection: close`r`n`r`n"
                $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
                $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
                $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
            } else {
                $Ext = [System.IO.Path]::GetExtension($FullPath).ToLowerInvariant()
                $Mime = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
                $BodyBytes = [System.IO.File]::ReadAllBytes($FullPath)
                $Header = "HTTP/1.1 200 OK`r`nContent-Type: $Mime`r`nContent-Length: $($BodyBytes.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
                $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
                $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
                $Stream.Write($BodyBytes, 0, $BodyBytes.Length)
            }
            $Stream.Flush()
        } catch {
            # Ignore client disconnect errors
        } finally {
            $Client.Close()
        }
    }
} finally {
    $Listener.Stop()
}
