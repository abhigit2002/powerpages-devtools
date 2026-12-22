$ErrorActionPreference = 'Stop'
$currentDateTime = [DateTimeOffset]::Parse('2026-12-22T12:00:00Z').UtcDateTime
$cases = @(
 @{End='2026-12-22T11:59:59Z'; Expected=$true},
 @{End='2026-12-22T12:00:01Z'; Expected=$false},
 @{End='2026-12-22T12:00:00Z'; Expected=$false},
 @{End='2026-12-22T13:00:00+02:00'; Expected=$true},
 @{End='2026-12-22T11:00:00-02:00'; Expected=$false}
)
$mismatches = 0
foreach ($case in $cases) {
 $old = $case.End -lt $currentDateTime
 $fixed = [DateTimeOffset]$case.End -lt [DateTimeOffset]$currentDateTime
 if ($old -ne $case.Expected) { $mismatches++ }
 if ($fixed -ne $case.Expected) { throw "Regression: $($case.End)" }
 Write-Output "$($case.End): original=$old fixed=$fixed expected=$($case.Expected)"
}
if ($mismatches -eq 0) { throw 'Original bug not reproduced' }
Write-Output "Five cases passed; original mismatches: $mismatches"
