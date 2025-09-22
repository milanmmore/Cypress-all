
const fs = require('fs');
const path = require('path');

const reportsDir = 'cypress/reports/mochawesome/.jsons'; // directory containing JSON files
const mergedReportPath = 'merged-report.json';
const rerunPath = 'rerun.txt';
cost passedTestsPath = 'passed-tests.txt';
const pendingTestsPath = 'pending-tests.txt';
const skippedTestsPath = 'skipped-tests.txt';

function mergeJsonReports() {
  const files = fs.readdirSync(reportsDir).filter(file => file.endsWith('.json'));
  const mergedResults = [];

  files.forEach(file => {
    const report = JSON.parse(fs.readFileSync(path.join(reportsDir, file), 'utf-8'));
    if (report.results) {
      mergedResults.push(...report.results);
    }
  });

  const mergedReport = { results: mergedResults };
  fs.writeFileSync(mergedReportPath, JSON.stringify(mergedReport, null, 2), 'utf-8');
  console.log(`✅ Merged ${files.length} report(s) into ${mergedReportPath}`);
}

function generateRerunFile() {
  const report = JSON.parse(fs.readFileSync(mergedReportPath, 'utf-8'));
  const failedTests = [];
  const passedTests = [];
  const pendingTests = [];
  const skippedTests = [];

  report.results.forEach(result => {
    const filePath = result.file;

    result.suites.forEach(suite => {
      suite.tests.forEach(test => {
        if (test.state === 'failed') {
          failedTests.push(`${filePath}:::${test.title}`);
        }
         else if (test.state === 'passed') {
          passedTests.push(`${filePath}:::${test.title}`);
        }
        else if (test.state === 'pending') {
          pendingTests.push(`${filePath}:::${test.title}`);
        }
        else if (test.state === 'skipped') {
          skippedTests.push(`${filePath}:::${test.title}`);
        }
      });
    });
  });

    fs.writeFileSync(rerunPath, failedTests.join('\n'), 'utf-8');
    fs.writeFileSync(passedTestsPath, passedTests.join('\n'), 'utf-8');
    fs.writeFileSync(pendingTestsPath, pendingTests.join('\n'), 'utf-8');
    fs.writeFileSync(skippedTestsPath, skippedTests.join('\n'), 'utf-8');

    //console.log(`✅ rerun.txt created with ${failedTests.length} failed test(s).`);
    return failedTests;
}

// Run both steps
mergeJsonReports();
generateRerunFile();

console.log(`✅ rerun.txt created with ${failedTests.length} failed test(s).`);
console.log(`✅ passed-tests.txt created with ${passedTests.length} passed test(s).`);
console.log(`✅ pending-tests.txt created with ${pendingTests.length} pending test(s).`);
console.log(`✅ skipped-tests.txt created with ${skippedTests.length} skipped test(s).`);
console.log('All reports generated successfully.');

