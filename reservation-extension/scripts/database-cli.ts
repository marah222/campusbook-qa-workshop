import { developmentPath, openDatabase, initializeDatabase, resetDevelopmentData } from '../src/infrastructure/database.ts';
const command = process.argv[2];
if (!['init','inspect','reset'].includes(command ?? '')) throw new Error('Expected init, inspect or reset');
if (command === 'reset' && process.argv[3] !== '--confirm') throw new Error('Reset deletes development data. Use npm run db:reset -- --confirm');
const db = openDatabase(developmentPath);
try {
  initializeDatabase(db);
  if (command === 'reset') resetDevelopmentData(db);
  console.log(developmentPath);
  if (command === 'inspect') {
    for (const table of ['students','rooms','reservations','reservation_extensions']) {
      console.log(table);
      console.table(db.prepare('SELECT * FROM ' + table + ' ORDER BY id').all());
    }
  } else console.log(command === 'reset' ? 'Development data reset' : 'Database ready');
} finally { db.close(); }
