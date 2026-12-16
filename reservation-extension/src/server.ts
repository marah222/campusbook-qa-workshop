import { createDatabaseApp } from './app.ts';
import { developmentPath, openDatabase, initializeDatabase } from './infrastructure/database.ts';
const port=Number(process.env.PORT ?? '3001');
if(!Number.isInteger(port)||port<1||port>65535) throw new Error('Invalid PORT');
const db=openDatabase(developmentPath);
try { initializeDatabase(db); } catch(error) { db.close(); throw error; }
const server=createDatabaseApp(db);
server.once('error',error=>{console.error(error);db.close();process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log('Reservation Extension listening at http://127.0.0.1:'+port));
let closing=false;
function shutdown(){if(closing)return;closing=true;server.close(()=>db.close());}
process.once('SIGINT',shutdown);
process.once('SIGTERM',shutdown);
