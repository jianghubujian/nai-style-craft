# nai-style-craft 一键安装（Windows PowerShell）
# 用法：
#   .\install.ps1                 # 装到 ~/.dsh/skills/nai-style-craft
#   .\install.ps1 -Dest <目录>     # 装到指定目录
#   .\install.ps1 -CleanOldCodex  # 顺便删掉旧的独立 nai-codex（数据已内置）

param(
    [string]$Dest = (Join-Path $env:USERPROFILE '.dsh\skills\nai-style-craft'),
    [switch]$CleanOldCodex
)

$ErrorActionPreference = 'Stop'
$src = Split-Path -Parent $MyInvocation.MyCommand.Path

if (-not (Test-Path (Join-Path $src 'SKILL.md'))) {
    throw "找不到 SKILL.md，请在解压出来的 nai-style-craft 目录里运行本脚本。"
}

Write-Host "源:  $src"
Write-Host "目标: $Dest"

New-Item -ItemType Directory -Force -Path $Dest | Out-Null

# 复制（排除 .git 与压缩包）
$exclude = @('.git', '*.zip', '*.rar')
robocopy $src $Dest /MIR /XD .git /XF *.zip *.rar /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "复制失败（robocopy 退出码 $LASTEXITCODE）。" }

# 自检
$need = @(
    'SKILL.md',
    'codex\CODEX.md',
    'codex\scripts\query.mjs',
    'codex\scripts\check-string.mjs',
    'codex\scripts\artist_names_n5.txt',
    'codex\data\artist_index_n5.json',
    'codex\data\style_taxonomy.json'
)
$missing = @(); foreach ($f in $need) { if (-not (Test-Path (Join-Path $Dest $f))) { $missing += $f } }
if ($missing.Count) { throw "安装不完整，缺少: $($missing -join ', ')" }

$n = (Get-ChildItem $Dest -Recurse -File | Where-Object { $_.FullName -notmatch '\\\.git\\' }).Count
Write-Host "OK: 已安装 $n 个文件到 $Dest"

# 旧的独立 nai-codex 已经没必要了
$oldCodex = Join-Path (Split-Path -Parent $Dest) 'nai-codex'
if (Test-Path $oldCodex) {
    if ($CleanOldCodex) {
        Remove-Item $oldCodex -Recurse -Force
        Write-Host "已删除旧的独立 nai-codex: $oldCodex"
    } else {
        Write-Host "提示: 旧的独立 nai-codex 还在 $oldCodex —— 数据已内置到 codex/，可以删掉（加 -CleanOldCodex 自动删）。"
    }
}

Write-Host ""
Write-Host "装好了。重开一个会话，把参考图丢给助手说 /试绘 就能用。"
Write-Host "想验证检索脚本: node `"$Dest\codex\scripts\query.mjs`" style freng"
