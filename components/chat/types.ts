export type ConnectionStatus = 'connecting' | 'connected' | 'disconnected';
export type AuthStatus = 'idle' | 'loading' | 'authenticated' | 'failed';

export interface Message {
	id: string;
	username: string;
	text: string;
	timestamp: string;
	type: 'message' | 'system';
}
