$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$html = Get-Content -Raw -LiteralPath (Join-Path $repoRoot 'index.html')
$css = Get-Content -Raw -LiteralPath (Join-Path $repoRoot 'styles.css')
$failures = [System.Collections.Generic.List[string]]::new()

function Assert-Homepage {
    param(
        [bool]$Condition,
        [string]$Message
    )

    if (-not $Condition) {
        $script:failures.Add($Message)
    }
}

Assert-Homepage ($html -match '<title>Ziyi Liu \| PhD in HKUST</title>') 'Document title is not the approved title.'
Assert-Homepage ($html -match '<meta property="og:title" content="Ziyi Liu \| PhD in HKUST">') 'Open Graph title is not the approved title.'
Assert-Homepage ($html -match '<meta name="twitter:title" content="Ziyi Liu \| PhD in HKUST">') 'Twitter title is not the approved title.'

$researchSentence = 'My current research focuses on MLLM agents, data science agents, and other LLM-based systems.'
Assert-Homepage ($html.Contains($researchSentence)) 'Hero research sentence is missing or differs from the approved copy.'

Assert-Homepage ($html -notmatch '(?i)\bincoming\b') 'Visitor-facing "incoming" text remains in index.html.'
Assert-Homepage ($html -notmatch 'href="#research"|id="research"|Research Interests|research-areas|research-item') 'Research Interests markup or navigation remains.'
Assert-Homepage ($css -notmatch '\.research-areas|\.research-item') 'Orphaned Research Interests CSS remains.'

$supervisorLinks = [regex]::Matches(
    $html,
    '<a href="https://raymondhliu\.github\.io/" target="_blank" rel="noopener noreferrer"[^>]*>'
)
Assert-Homepage ($supervisorLinks.Count -eq 2) "Expected 2 safe supervisor links, found $($supervisorLinks.Count)."
Assert-Homepage ($html -match '<div class="experience-time"><em>Fall 2026</em></div>') 'Education date is not exactly "Fall 2026".'

if ($failures.Count -gt 0) {
    $failures | ForEach-Object { Write-Error $_ -ErrorAction Continue }
    Write-Host "Homepage content tests failed: $($failures.Count)"
    exit 1
}

Write-Host 'Homepage content tests passed: 9 assertions.'
