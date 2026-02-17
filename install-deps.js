const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('开始安装项目依赖...\n');

try {
  console.log('检查 npm 是否可用...');
  const npmVersion = execSync('npm --version').toString().trim();
  console.log(`✓ npm 版本: ${npmVersion}\n`);

  console.log('检查 package.json 是否存在...');
  if (fs.existsSync('package.json')) {
    console.log('✓ package.json 存在\n');
  } else {
    console.error('✗ package.json 不存在');
    process.exit(1);
  }

  console.log('开始安装依赖（这可能需要几分钟）...\n');
  execSync('npm install', { stdio: 'inherit' });

  console.log('\n✓ 依赖安装完成！');
  console.log('\n现在您可以运行 "npm run dev" 来启动开发服务器了。');
} catch (error) {
  console.error('\n✗ 安装失败:', error.message);
  if (error.stdout) console.log('输出:', error.stdout.toString());
  if (error.stderr) console.error('错误:', error.stderr.toString());
  process.exit(1);
}
