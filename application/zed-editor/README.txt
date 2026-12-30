exclude windows defender scan files from zed editor.

open powershell as administrator, then run:

Add-MpPreference -ExclusionProcess "zed.exe"