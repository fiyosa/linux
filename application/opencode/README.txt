# enabled remote
opencode service set remote true

# disable/stop remote
opencode service set remote false

# pair with mobile with same network
opencode pair --remote

# ==============================================

# powershell show process opencode
Get-Process -Name opencode -ErrorAction SilentlyContinue

# stop process opencode
Stop-Process -Name opencode -Force