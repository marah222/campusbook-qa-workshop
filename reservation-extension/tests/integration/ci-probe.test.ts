import {test,expect} from 'vitest';
import {createIntegrationFixture} from '../support/fixtures.ts';
test('CI fixture probe',()=>{const f=createIntegrationFixture();try{expect(f.db.isOpen).toBe(true);}finally{f.close();}});
