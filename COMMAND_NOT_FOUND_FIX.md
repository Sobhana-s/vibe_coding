# 🚨 Command Not Found - Fix Guide

## Issue: `command 'deploymentTracker.showDashboard' not found`

This means the extension isn't activating properly. I've enhanced the extension with step-by-step activation debugging.

## Step 1: Reload VS Code Extension Host
**CRITICAL FIRST STEP:**
1. Press `F1`
2. Type: `Developer: Reload Window`
3. Press Enter
4. Wait for VS Code to fully reload

## Step 2: Check Extension Activation
1. **Open Developer Console**: `F1` → `Developer: Open Extension Host Console`
2. **Look for these activation messages**:

### Expected Activation Flow:
```
🚀 Starting Deployment Tracker Pro activation...
📝 Step 1: Basic activation...
✅ Test command registered
📝 Step 2: Initializing services...
✅ DeploymentService created
✅ WebviewProvider created
📝 Step 3: Registering main commands...
✅ showDashboard command registered
✅ configureNeo4j command registered
✅ refreshData command registered
✅ All disposables added to context
✅ All commands registered successfully!
🎯 Commands available: deploymentTracker.showDashboard, deploymentTracker.configureNeo4j, deploymentTracker.refreshData
🎉 Extension activation completed successfully!
```

## Step 3: Test Extension is Working
1. **Press `F1`**
2. **Type**: `Test Extension`
3. **Select**: `Deployment Tracker: Test Extension`
4. **Should see**: "Extension is working!" message

## Step 4: Try Opening Dashboard
After successful test:
1. **Press `F1`**
2. **Type**: `Open Deployment Dashboard`
3. **Select**: `Deployment Tracker: Open Deployment Dashboard`

## Step 5: Alternative Access Methods

### Method A: Welcome Message
- Look for popup: "Deployment Tracker Pro is ready! 🚀"
- Click: "Open Dashboard" or "Test Extension"

### Method B: Keyboard Shortcut
- Press: `Ctrl+Shift+D` (Windows) or `Cmd+Shift+D` (Mac)

### Method C: Command Palette
- `F1` → Type exact command: `deploymentTracker.showDashboard`

## Troubleshooting Specific Issues

### If NO activation messages appear:
- **Problem**: Extension not loading at all
- **Solution**: 
  1. Check Extensions panel (`Ctrl+Shift+X`)
  2. Ensure "Deployment Tracker Pro" is enabled
  3. Try disabling/enabling the extension
  4. Reload window again

### If activation starts but fails partway:
- **Problem**: Error in specific service
- **Solution**: Look for ❌ error messages in console
- **Common fixes**: 
  - Check file permissions
  - Ensure all dependencies are installed (`npm install`)
  - Try `npm run compile` again

### If activation completes but commands still not found:
- **Problem**: Command registration issue
- **Solution**:
  1. Try the test command first
  2. Check if activation events are correct
  3. Try `F1` → `Developer: Reload Window` again

### If test command works but dashboard doesn't:
- **Problem**: Specific issue with dashboard command
- **Solution**: Use developer console to see specific error

## Quick Recovery Steps:
1. **Full Reload**: `F1` → `Developer: Reload Window`
2. **Test Extension**: `F1` → `Test Extension`
3. **Open Dashboard**: `F1` → `Open Deployment Dashboard`
4. **Check Console**: Look for activation messages

## Expected Results:
✅ Extension activates with full message flow  
✅ Test command shows "Extension is working!"  
✅ Dashboard command opens webview  
✅ Welcome message appears with options  

**The enhanced debugging will show exactly where activation fails! 🔍**
