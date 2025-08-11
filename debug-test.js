"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Debug script to test the Fetch Deployments functionality
const deploymentService_1 = require("./src/services/deploymentService");
async function testFetchDeployments() {
    console.log('🧪 Testing Fetch Deployments functionality...\n');
    const service = new deploymentService_1.DeploymentService();
    // Test 1: Create sample data first
    console.log('📊 Step 1: Creating sample data...');
    await service.createSampleData();
    // Test 2: Try to fetch deployments for a known repository
    console.log('\n🔍 Step 2: Fetching deployments for "my-web-app"...');
    const deployments = await service.getRecentDeployments('my-web-app', 10);
    console.log(`✅ Found ${deployments.length} deployments`);
    if (deployments.length > 0) {
        console.log('First deployment:', {
            id: deployments[0].id,
            repository: deployments[0].repositoryName,
            environment: deployments[0].environment,
            status: deployments[0].status
        });
    }
    // Test 3: Check environments
    console.log('\n🌐 Step 3: Fetching environments...');
    const environments = await service.getEnvironments('my-web-app');
    console.log(`✅ Found environments:`, environments);
    // Test 4: Check metrics
    console.log('\n📈 Step 4: Fetching metrics...');
    const metrics = await service.getDeploymentMetrics('my-web-app');
    console.log(`✅ Metrics:`, {
        total: metrics.totalDeployments,
        successRate: metrics.successRate,
        avgDuration: metrics.averageDuration
    });
    // Test 5: Try enhanced sample data repositories
    console.log('\n🎯 Step 5: Testing enhanced repositories...');
    const enhancedRepos = ['e-commerce-api', 'mobile-backend', 'analytics-service', 'payment-gateway'];
    for (const repo of enhancedRepos) {
        const repoDeployments = await service.getRecentDeployments(repo, 5);
        console.log(`  ${repo}: ${repoDeployments.length} deployments`);
    }
    console.log('\n🎉 All tests completed!');
}
testFetchDeployments().catch(console.error);
//# sourceMappingURL=debug-test.js.map