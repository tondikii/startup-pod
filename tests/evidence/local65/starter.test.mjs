import test from 'node:test';
import assert from 'node:assert/strict';
import api from './contract.json' with {type:'json'};
import {starter} from './starter.mjs';

test('server constructed offline', () => assert.equal(starter().listening, false));
test('fixtures share a valid identifier', () => {
  assert.match(api.order.body.itemId, new RegExp(api.itemId));
  assert.equal(api.list[200].items[0].itemId, api.order.body.itemId);
});
