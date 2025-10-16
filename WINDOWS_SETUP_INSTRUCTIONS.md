# Windows Build Setup Instructions

## ✅ You've Installed Visual Studio - Now Run This:

### Step 1: Open PowerShell as Administrator

1. Press `Windows Key`
2. Type: **PowerShell**
3. Right-click on **Windows PowerShell**
4. Select **"Run as Administrator"**

### Step 2: Navigate to Your Project

In the PowerShell window (as admin), run:

```powershell
cd "C:\Users\Mir Info\Desktop\dashboard-app"
```

### Step 3: Run the Dependency Script

Copy and paste this command:

```powershell
.\node_modules\react-native-windows\scripts\rnw-dependencies.ps1
```

If you get an error about execution policy, first run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

Then try the dependency script again.

### Step 4: After Script Completes

Close PowerShell and open your regular terminal, then run:

```bash
npm run windows
```

---

## ⚠️ If Script Doesn't Work

Try this alternative - restart your computer first, then:

1. Open Visual Studio Installer
2. Click **Modify** on Visual Studio 2022
3. Go to **Individual components** tab
4. Search for and check:
   - ✅ MSVC v143 - VS 2022 C++ x64/x86 build tools (Latest)
   - ✅ Windows 11 SDK (10.0.22621.0)
   - ✅ C++ CMake tools for Windows
5. Click **Modify** to install
6. Restart computer
7. Try `npm run windows` again

---

## 💡 Easiest Alternative: Use Web Version

If Windows native build is too difficult, your **web version works perfectly**!

Just run:
```bash
npm run web
```

Then open: http://localhost:3000

The web version runs on Windows and has all the same features! 🚀

