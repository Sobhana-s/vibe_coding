# Deployment Tracker Pro - Troubleshooting Guide

## "Dashboard Not Found" Error Resolution

### Step 1: Reload VS Code Extension Host
1. Press `F1` to open Command Palette
2. Type: `Developer: Reload Window`
3. Press Enter to reload VS Code

### Step 2: Verify Extension is Active
1. Press `F1` to open Command Palette  
2. Look for these commands:
   - `Deployment Tracker: Open Deployment Dashboard`
   - `Deployment Tracker: Configure Neo4j Connection`  
   - `Deployment Tracker: Refresh Deployment Data`

### Step 3: Alternative Ways to Open Dashboard

#### Method 1: Command Palette
1. Press `F1`
2. Type: `Open Deployment Dashboard`
3. Select: `Deployment Tracker: Open Deployment Dashboard`

#### Method 2: Keyboard Shortcut
- Windows: `Ctrl+Shift+D`
- Mac: `Cmd+Shift+D`

#### Method 3: Developer Console Check
1. Press `F1` → `Developer: Open Extension Host Console`
2. Look for these messages:
   ```
   🚀 Deployment Tracker Pro is now active!
   📝 Registering commands...
   ✅ All commands registered successfully!
   ```

### Step 4: If Extension Still Not Working

#### Check Extension Installation
1. Press `Ctrl+Shift+X` to open Extensions view
2. Search for "Deployment Tracker Pro"
3. Make sure it's enabled

#### Manual Extension Restart
1. Press `F1`
2. Type: `Developer: Reload Window`
3. After reload, try opening dashboard again

#### Check Output Panel
1. View → Output
2. Select "Extension Host" from dropdown
3. Look for any error messages

### Step 5: Success Test
When working correctly, you should see:
1. Welcome popup: "Deployment Tracker Pro is ready! 🚀"
2. Dashboard opens with glassmorphism design
3. Two buttons: "🔍 Fetch Deployments" and "📊 Create Sample Data"

### Commands Available:
- `deploymentTracker.showDashboard` - Opens the main dashboard
- `deploymentTracker.configureNeo4j` - Configure database connection  
- `deploymentTracker.refreshData` - Refresh deployment data

### Common Solutions:
- **Extension not loading**: Reload window with `F1` → `Developer: Reload Window`
- **Commands not found**: Check spelling in Command Palette
- **Dashboard blank**: Check Developer Console for errors
- **Still issues**: Try disabling/enabling the extension

The extension should work perfectly after following these steps! 🎉
