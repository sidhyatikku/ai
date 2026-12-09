// sharp runs every encode on Node's libuv thread pool, which defaults to 4
// threads — so without this only 4 photos encode at once, however many cores
// the machine has. Imported first by build.mjs, before the pool starts.
import os from 'node:os';

process.env.UV_THREADPOOL_SIZE ??= String(Math.max(4, os.availableParallelism()));
