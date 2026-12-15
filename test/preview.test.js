import test from 'node:test'
import assert from 'node:assert/strict'
import {createElement as element} from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import {createServer} from 'vite'

test('preview actions reflect availability', async()=>{
  const server=await createServer({envDir:false,server:{middlewareMode:true,hmr:false,watch:null},
    optimizeDeps:{noDiscovery:true}})
  try {
    const load=async name=>(await server.ssrLoadModule('/src/pages/'+name+'.jsx')).default
    const inbox=render(element(await load('ApproverInbox'),{density:'compact'}))
    assert.ok(inbox.includes('Create Work Order'))
    assert.doesNotMatch(inbox,/<button(?! disabled)/)
    const portal=render(element(await load('RequesterPortal'),{density:'compact'}))
    assert.match(portal,/<summary>View details/)
    assert.doesNotMatch(portal,/<button(?! disabled)/)
  } finally { await server.close() }
})
