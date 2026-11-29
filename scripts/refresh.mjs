import {getFeed} from './feed.mjs';
import {writeFile} from 'node:fs/promises';
const response=await getFeed(new Request('https://localhost/events.json'),{},{});
if(!response.ok)throw Error('Источники не ответили');
await writeFile('events.json',JSON.stringify(await response.json()));
