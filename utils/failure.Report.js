import fs from 'node:fs'
import { stripVTControlCharacters } from 'node:util'
 
const folder = 'reports'
const file = `${folder}/failed_soft_asserts.txt`
 
export function saveFailures(testInfo) {
    const failures = testInfo.errors.map((error, i) => {
        const text = stripVTControlCharacters(error.message ?? String(error.value))
        return `${i + 1}. ${text.split('Call log:')[0].trim()}`
    })
    const report = [
        `Test: ${testInfo.title}`,
        `Run at: ${new Date().toLocaleString()}`,
        `Failed: ${failures.length}`,
        '',
        failures.join('\n\n') || 'All checks passed'
    ].join('\n')
 
    fs.mkdirSync(folder, { recursive: true })
    fs.writeFileSync(file, report)
}