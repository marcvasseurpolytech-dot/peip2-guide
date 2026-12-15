import { adapt } from '../../cf/adapt.js';
import handler from '../../api/update-access.js';
export const onRequest = adapt(handler);
