import handler from '../../api/audit.js';
import { run } from '../_lib/adapter.js';

export const onRequest = (context) => run(handler, context);
