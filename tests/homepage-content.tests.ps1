$ErrorActionPreference = 'Stop'

$repoRoot = Split-Path -Parent $PSScriptRoot
$html = Get-Content -Encoding UTF8 -Raw -LiteralPath (Join-Path $repoRoot 'index.html')
$css = Get-Content -Encoding UTF8 -Raw -LiteralPath (Join-Path $repoRoot 'styles.css')
$failures = [System.Collections.Generic.List[string]]::new()
$checks = 0

function Assert-Homepage {
    param([bool]$Condition, [string]$Message)
    $script:checks++
    if (-not $Condition) { $script:failures.Add($Message) }
}

$title = 'Ziyi Liu | AI PhD Student at HKUST (Guangzhou)'
Assert-Homepage ($html.Contains("<title>$title</title>")) 'Unexpected document title.'
Assert-Homepage ($html.Contains('property="og:title" content="' + $title + '"')) 'Check the Open Graph title.'
Assert-Homepage ($html.Contains('name="twitter:title" content="' + $title + '"')) 'Check the Twitter title.'
Assert-Homepage ($html.Contains('rel="canonical" href="https://zzz1yao.github.io/"')) 'Check the public URL.'

$intro = [regex]::Match($html, '(?s)<section [^>]*id="about".*?</section>').Value
Assert-Homepage ($intro -match 'multimodal LLM agents.*data science agents') 'Check research areas in the introduction.'
Assert-Homepage ($intro -match 'lang="zh-CN"' -and $intro -match 'lang="en"') 'Both introductions are required.'
Assert-Homepage ($html -notmatch '\bincoming\b|Next Stop') 'Check current student status.'
Assert-Homepage ($html -match 'Fall 2026 .* Present') 'Check PhD timeline.'
Assert-Homepage ($html -match 'Beijing University of Posts and Telecommunications' -and $html -match '2022 .* 2026') 'Check undergraduate entry.'
Assert-Homepage ($html -notmatch 'href="#research"|id="research"|Research Interests') 'Unexpected repeated research section.'
Assert-Homepage ($css -notmatch '\.research-areas|\.research-item') 'Orphaned research styles.'

$supervisorLinks = [regex]::Matches($intro, '<a href="https://raymondhliu\.github\.io/" target="_blank" rel="noopener noreferrer"[^>]*>')
Assert-Homepage ($supervisorLinks.Count -eq 2) 'Expected a supervisor link in both languages.'
Assert-Homepage ($html.Contains('mailto:ziyiliu0811@outlook.com')) 'Email link is missing.'
Assert-Homepage ($html.Contains('https://scholar.google.com/citations?user=P-SiOHsAAAAJ')) 'Check Scholar profile.'
Assert-Homepage ($html.Contains('https://github.com/zzz1YAO')) 'Check GitHub profile.'

$papers = [regex]::Match($html, '(?s)<section [^>]*id="publications".*?</section>').Value
$paperTitle = 'LongVideoAgent: Multi-Agent Reasoning with Long Videos'
Assert-Homepage ($papers.Contains($paperTitle) -and [regex]::Matches($html, $paperTitle).Count -eq 1) 'Expected the title once in Publications.'
Assert-Homepage ($intro -notmatch 'LongVideoAgent' -and $html -notmatch 'pub-highlight') 'Do not feature a single paper.'
Assert-Homepage ($papers -match 'ACL 2026' -and $papers -match 'Equal contribution') 'Check venue and equal authorship note.'
Assert-Homepage ($papers.Contains('https://arxiv.org/abs/2512.20618')) 'Check paper link.'
Assert-Homepage ($papers.Contains('https://github.com/longvideoagent/LongVideoAgent')) 'Check code link.'

foreach ($link in [regex]::Matches($html, 'href="#([\w-]+)"')) {
    $fragment = $link.Groups[1].Value
    Assert-Homepage ($html.Contains('id="' + $fragment + '"')) "Missing fragment: $fragment"
}
foreach ($asset in [regex]::Matches($html, '(?:src|href)="(?!https:|mailto:|#)([^"?]+)')) {
    $path = $asset.Groups[1].Value
    Assert-Homepage (Test-Path -PathType Leaf -LiteralPath (Join-Path $repoRoot $path)) "Missing asset: $path"
}

if ($failures.Count -gt 0) {
    $failures | ForEach-Object { Write-Error $_ -ErrorAction Continue }
    Write-Host "Homepage content tests failed: $($failures.Count)"
    exit 1
}
Write-Host "Homepage content tests passed: $checks assertions."
