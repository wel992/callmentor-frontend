import { UseHookReturnType } from 'alova';

export type IDelegatedActionsHandlers = Pick<UseHookReturnType, 'send' | 'abort' | 'update'>;
