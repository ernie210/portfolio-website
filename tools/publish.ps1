<#
.SYNOPSIS
Upload the portfolio and restore CSUB web permissions after every transfer.
#>
[CmdletBinding()]
param (
    [ValidatePattern('^[a-zA-Z0-9_.-]+@[a-zA-Z0-9.-]+$')]
    [string]$Account = 'egutierrez2@odin.cs.csub.edu'
)

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$sitePath = Join-Path $projectRoot 'site'
if (-not (Test-Path -LiteralPath (Join-Path $sitePath 'index.html') -PathType Leaf)) {
    throw 'Cannot find site/index.html. Run this script from the portfolio project.'
}
Get-Command scp, ssh -ErrorAction Stop | Out-Null

Write-Host 'Uploading the site contents to CSUB public_html...'
& scp -r (Join-Path $sitePath '*') "${Account}:~/public_html/"
if ($LASTEXITCODE -ne 0) {
    throw 'Upload failed. Check the connection and Odin login, then try again.'
}

# Recursive SCP transfers can reset directory permissions. Restore only the
# portfolio folders, preserving unrelated school assignment folders and files.
Write-Host 'Restoring website folder and file permissions...'
$permissionCommand = 'chmod 755 ~/public_html && find ~/public_html/assets ~/public_html/projects -type d -exec chmod 755 {} + && find ~/public_html/assets ~/public_html/projects -type f -exec chmod 644 {} + && chmod 644 ~/public_html/index.html ~/public_html/work.html ~/public_html/experience.html ~/public_html/about.html ~/public_html/contact.html'
& ssh $Account $permissionCommand
if ($LASTEXITCODE -ne 0) {
    throw 'Files uploaded, but permission repair failed. Run the repair command in README.md.'
}

Write-Host 'Published: https://www.cs.csub.edu/~egutierrez2/'
Write-Host 'Refresh your browser with Ctrl+Shift+R to load the updated files.'
