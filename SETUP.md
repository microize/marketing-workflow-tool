# Environment Setup Guide

## Required Installations

### 1. Install Python 3.10+

**Option A: Official Python Installer (Recommended)**
1. Download from: https://www.python.org/downloads/
2. Run installer
3. ✅ **CRITICAL**: Check "Add Python to PATH"
4. Click "Install Now"

**Option B: Winget (Windows Package Manager)**
```powershell
winget install Python.Python.3.12
```

**Verify Installation:**
```powershell
python --version
```

---

### 2. Install Node.js (LTS)

**Option A: Official Installer**
1. Download from: https://nodejs.org/
2. Choose "LTS" version
3. Run installer (default settings are fine)

**Option B: Winget**
```powershell
winget install OpenJS.NodeJS.LTS
```

**Verify Installation:**
```powershell
node --version
npm --version
```

---

## Next Steps

After installation, **restart your terminal** and run:
```powershell
cd C:\0.sripathi\local_copy\marketing-workflow-tool
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Then I'll proceed with the full project setup.
