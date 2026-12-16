import {test,expect} from 'vitest';
import {createApiFixture,createIntegrationFixture} from '../tests/support/fixtures.ts';
test('classroom fixtures and application smoke',async()=>{
 const f=await createApiFixture();
 try {
 const response=await fetch(f.baseURL+'/api/v1/reservations/BK-101/extensions',{method:'POST',headers:{'x-demo-user':'alice','content-type':'application/json'},body:JSON.stringify({newEndTime:'2027-03-18T11:30:00.000Z'})});
 expect(response.status).toBe(200);
 expect(f.db.prepare('SELECT end_time FROM reservations WHERE id=?').get('BK-101')?.end_time).toBe(Date.parse('2027-03-18T11:30:00.000Z'));
 expect(f.db.prepare('SELECT count(*) AS n FROM reservation_extensions').get()?.n).toBe(1);
 }finally{await f.close();}
 const i=createIntegrationFixture();try{expect(i.service.getReservation('BK-101','alice').endTime).toBe(Date.parse('2027-03-18T11:00:00.000Z'));}finally{i.close();}
});
