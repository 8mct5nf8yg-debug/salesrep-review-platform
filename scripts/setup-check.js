#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('\n🔍 RepReview Setup Checker\n');
console.log('='.repeat(50));

let hasErrors = false;

// Check 1: Environment variables
console.log('\n1. Checking environment variables...');
const envPath = path.join(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');

  const hasUrl = envContent.includes('NEXT_PUBLIC_SUPABASE_URL=https://') &&
                 !envContent.includes('your-project.supabase.co');
  const hasKey = envContent.includes('NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ') ||
                 envContent.includes('NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here');

  if (hasUrl) {
    console.log('   ✓ Supabase URL is configured');
  } else {
    console.log('   ✗ Supabase URL needs to be configured');
    hasErrors = true;
  }

  if (hasKey && !envContent.includes('your-anon-key-here')) {
    console.log('   ✓ Supabase anon key is configured');
  } else {
    console.log('   ✗ Supabase anon key needs to be configured');
    hasErrors = true;
  }
} else {
  console.log('   ✗ .env.local file not found');
  hasErrors = true;
}

// Check 2: Node modules
console.log('\n2. Checking dependencies...');
const nodeModulesPath = path.join(process.cwd(), 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  console.log('   ✓ Dependencies are installed');
} else {
  console.log('   ✗ Dependencies not installed. Run: npm install --legacy-peer-deps');
  hasErrors = true;
}

// Check 3: Required directories
console.log('\n3. Checking project structure...');
const requiredDirs = ['app', 'components', 'lib', 'scripts', 'public'];
requiredDirs.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (fs.existsSync(dirPath)) {
    console.log(`   ✓ ${dir}/ directory exists`);
  } else {
    console.log(`   ✗ ${dir}/ directory missing`);
    hasErrors = true;
  }
});

// Check 4: Migration scripts
console.log('\n4. Checking migration scripts...');
const completePath = path.join(process.cwd(), 'scripts', '000_complete_setup.sql');
if (fs.existsSync(completePath)) {
  console.log('   ✓ Complete setup SQL file exists');
  console.log('   → Run this in Supabase SQL Editor');
} else {
  console.log('   ✗ Complete setup SQL file missing');
  hasErrors = true;
}

// Summary
console.log('\n' + '='.repeat(50));
if (hasErrors) {
  console.log('\n❌ Setup incomplete. Please fix the issues above.\n');
  console.log('Next steps:');
  console.log('1. Update .env.local with your Supabase credentials');
  console.log('2. Run: npm install --legacy-peer-deps (if not done)');
  console.log('3. Run scripts/000_complete_setup.sql in Supabase');
  console.log('4. Run: npm run dev');
  console.log('\nSee SETUP.md for detailed instructions.\n');
  process.exit(1);
} else {
  console.log('\n✅ All checks passed!\n');
  console.log('You\'re ready to run the development server:');
  console.log('   npm run dev\n');
  console.log('Then visit: http://localhost:3000\n');
  process.exit(0);
}
