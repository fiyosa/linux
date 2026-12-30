---
description: Check which "Always allow" saved approvals are active for this project
---

!`P=$(opencode api project.list | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const b=String.fromCharCode(92),n=x=>x.split(b).join("/").replace(/\/+$/,"").toLowerCase(),c=n(process.cwd());const m=JSON.parse(s).filter(x=>{const p=n(String(x.canonical));return c===p||c.startsWith(p+"/")}).sort((a,z)=>String(z.canonical).length-String(a.canonical).length);if(m[0])process.stdout.write(m[0].id)})'); [ -z "$P" ] && { echo "PROJECT_NOT_FOUND"; exit 0; }; opencode api permission.saved.list --param "projectID=$P" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const a=JSON.parse(s).data;if(!a.length){console.log("OK: no active Always allow approvals. Permissions follow the config rules.");return}console.log("FOUND "+a.length+" active Always allow approval(s):");for(const p of a)console.log("- "+p.action+": "+p.resource+" [id: "+p.id+"]")})'`

Show the check result above as-is.

- If the result is `OK`, simply state that there are no active "Always allow" approvals and that permissions follow the config rules.
- If there are entries, list each `action`, `resource`, and `id`, then remind the user that those entries override the `ask` rule until deleted.
