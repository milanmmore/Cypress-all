
const fs = require('fs');
const { execSync } = require('child_process');

const rerunPath = 'rerun.txt';
const testRunner = 'npx cypress run';


const allTests = fs.readFileSync(rerunPath, 'utf-8')
  .split('\n')
  .filter(Boolean)
  .map(line => {
    const parts = line.split(':::');
    if (parts.length !== 2) {
      console.warn(`⚠️ Skipping malformed line: ${line}`);
      return null;
    }
    const [filePath, testTitle] = parts.map(part => part.trim());
    return { filePath, testTitle, full: `${filePath}:::${testTitle}` };
  })
  .filter(Boolean);

let passed = 0;
let failed = 0;
const passedList = [];
const failedList = [];
const pendingList = [];

allTests.forEach(({ filePath, testTitle, full }) => {
  console.log(`🚀 Running failed test: ${filePath} \n ${testTitle}`);
  try {
    const command = `${testRunner} --spec "${filePath}" --env grep="${testTitle}"`;
    execSync(command, { stdio: 'inherit' });
    console.log(`✅ Test passed: ${filePath} \n ${testTitle}`);
    passed++;
    passedList.push(full);
  } catch (error) {
    console.error(`❌ Test failed again: ${filePath} \n ${testTitle}`);
    failed++;
    failedList.push(full);
  }
});

// Identify pending tests
const executedTests = [...passedList, ...failedList];
allTests.forEach(({ full }) => {
  if (!executedTests.includes(full)) {
    pendingList.push(full);
  }
});

// Summary
console.log('\n📊 Summary of executed tests:');
console.log(`Total tests: ${allTests.length}`);
console.log(`✅ Passed: ${passed}`);
console.log(`❌ Failed: ${failed}`);
console.log(`⏸️ Pending: ${pendingList.length}`);

console.log('\n✅ Passed Tests:');
passedList.forEach(t => console.log(t));

console.log('\n❌ Failed Tests:');
failedList.forEach(t => console.log(t));

console.log('\n⏸️ Pending Tests:');
pendingList.forEach(t => console.log(t));
