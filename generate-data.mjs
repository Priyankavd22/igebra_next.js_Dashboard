import { faker } from '@faker-js/faker';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// --- Configuration ---
const NUMBER_OF_STUDENTS = 500;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_FILE = path.join(__dirname, 'public', 'students_data.csv');
// -------------------

const generateStudent = () => {
  // Replace commas in names to prevent breaking the CSV format
  const name = faker.person.fullName().replace(/,/g, '');
  const score = faker.number.int({ min: 40, max: 100 });
  const attention = faker.number.int({ min: 30, max: 100 });
  const comprehension = faker.number.int({ min: 30, max: 100 });
  const focus = faker.number.int({ min: 30, max: 100 });
  const retention = faker.number.int({ min: 30, max: 100 });
  const engagement = faker.number.int({ min: 20, max: 120 });

  return `${name},${score},${attention},${comprehension},${focus},${retention},${engagement}`;
};

console.log(`Generating ${NUMBER_OF_STUDENTS} student records...`);

const headers = 'name,assessment_score,attention,comprehension,focus,retention,engagement_time';
const rows = Array.from({ length: NUMBER_OF_STUDENTS }, generateStudent);
const csvContent = [headers, ...rows].join('\n');

try {
  fs.writeFileSync(OUTPUT_FILE, csvContent);
  console.log(`✅ Successfully created ${OUTPUT_FILE} with ${NUMBER_OF_STUDENTS} records.`);
} catch (error) {
  console.error('❌ Error writing file:', error);
}
