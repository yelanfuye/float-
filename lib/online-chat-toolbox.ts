import { kvGet, kvSet } from './kv-db';

const key = 'online_chat_toolbox_paused_v1';
export function isOnlineChatToolboxPaused() {
    return typeof window !== 'undefined' && kvGet(key) === '1';
}
export function setOnlineChatToolboxPaused(paused: boolean) {
    kvSet(key, paused ? '1' : '0');
}
