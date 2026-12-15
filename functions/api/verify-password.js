import { adapt } from '../../cf/adapt.js';
import handler from '../../api/verify-password.js';
export const onRequest = adapt(handler);
