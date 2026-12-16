import {cp, mkdir, writeFile} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
await mkdir('dist/dn',{recursive:true})
await cp('site','dist/dn',{recursive:true})
await writeFile('dist/404.html','<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>용사네 민박</title><p>이 길에는 방이 없습니다. <a href="/dn/">민박집으로 돌아가기</a></p></html>')
console.log('Built dist/dn/')

