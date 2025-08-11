# 🔍 Fetch Deployments Button Debug Guide

## Step 1: Open Developer Console
1. **Open VS Code Dashboard**: `Ctrl+Shift+D`
2. **Open Developer Console**: `F1` → Type "Developer: Open Extension Host Console"
3. **Keep both windows open** side by side

## Step 2: Check Initial Load
When dashboard opens, you should see these messages in console:
```
🎬 Webview initialized successfully
🔍 fetchDeployments function available: function
📝 Repository input found: true
🔘 Fetch button found: true
🌐 VS Code API available: true
✅ Button click handler will be tested on first click
```

## Step 3: Test Button Click
1. **Enter repository name**: Type `my-web-app`
2. **Click "🔍 Fetch Deployments" button**
3. **Watch console** for these messages:

### Expected Console Flow:
```
🎯 fetchDeployments called
📝 Repository name: my-web-app
🔍 Button clicked - starting fetch process...
📨 Sending getDeployments message to extension
📋 Message details: {command: "getDeployments", repositoryName: "my-web-app"}
✅ Message sent successfully

📨 Received getDeployments command for: my-web-app
🎬 Starting deployment fetch process...
🔍 Calling deploymentService.getRecentDeployments...
📊 Found X deployments
🌐 Getting environments...
🌐 Found X environments: [...]
📈 Getting metrics...
📈 Metrics calculated: {...}
📤 Sending response: X deployments, X environments
✅ Response sent to webview

📨 Received message from extension: deploymentsData
📊 Processing deploymentsData: X deployments
```

## Step 4: Identify the Issue

### If NO console messages appear when clicking:
- **Problem**: Button click not working at all
- **Solution**: Check if button element exists (Step 2)

### If only JavaScript messages appear:
- **Problem**: Extension not receiving messages
- **Solution**: Reload window (`F1` → "Developer: Reload Window")

### If extension messages appear but no webview response:
- **Problem**: Message passing from extension to webview failing
- **Solution**: Check for errors in extension console

### If deployments found but UI doesn't update:
- **Problem**: Display function issue
- **Solution**: Check for JavaScript errors in webview console

## Step 5: Quick Test Commands
Type these in console to test manually:

```javascript
// Test if function exists
console.log(typeof fetchDeployments);

// Test function directly
fetchDeployments();

// Test with specific repo
document.getElementById('repositoryName').value = 'my-web-app';
fetchDeployments();
```

## Step 6: Force Reload
If still not working:
1. **Close dashboard tab**
2. **Reload VS Code**: `F1` → "Developer: Reload Window"
3. **Reopen dashboard**: `Ctrl+Shift+D`
4. **Try again**

The enhanced debugging will show exactly where the process is failing! 🔍
