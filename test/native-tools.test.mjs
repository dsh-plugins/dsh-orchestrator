import assert from 'node:assert/strict'
import test from 'node:test'
import { nativeToolsFor } from '../dist/policy.js'

test('native tool selection follows layer grants', () => {
  const granted = ['read', 'write', 'bash']
  const narrowed = ['read']
  assert.deepEqual(nativeToolsFor({ layer: 'L1', allowedTools: granted, delegationCeiling: granted }), [])
  assert.deepEqual(nativeToolsFor({ layer: 'L2', allowedTools: narrowed, delegationCeiling: granted }), granted)
  assert.deepEqual(nativeToolsFor({ layer: 'L2', allowedTools: granted }), [])
  assert.deepEqual(nativeToolsFor({ layer: 'L3', allowedTools: narrowed, delegationCeiling: granted }), narrowed)
})
