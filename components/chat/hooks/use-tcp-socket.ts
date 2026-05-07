import { useEffect, useRef, useState } from 'react';
import { AuthStatus, ConnectionStatus, Message } from '../types';
import { WS_URL } from '../constants';

export function useTcpSocket() {
	const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('connecting');
	const [authStatus, setAuthStatus] = useState<AuthStatus>('idle');
	const [messages, setMessages] = useState<Message[]>([]);
	const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
	const socketRef = useRef<WebSocket | null>(null);

	useEffect(() => {
		const connect = () => {
			setConnectionStatus('connecting');
			const ws = new WebSocket(WS_URL);
			socketRef.current = ws;

			ws.onopen = () => setConnectionStatus('connected');

			ws.onclose = () => {
				setConnectionStatus('disconnected');
				setAuthStatus('idle');
				setTimeout(connect, 3000);
			};

			ws.onerror = () => setConnectionStatus('disconnected');

			ws.onmessage = (event) => {
				try {
					const data = JSON.parse(event.data);

					if (data.type === 'AUTH_SUCCESS') {
						setAuthStatus('authenticated');
					}

					if (data.type === 'AUTH_FAILED') {
						setAuthStatus('failed');
						setTimeout(() => setAuthStatus('idle'), 2000);
					}

					if (data.type === 'MESSAGE') {
						setMessages((prev) => [
							...prev,
							{
								id: Math.random().toString(),
								username: data.username,
								text: data.text,
								timestamp: data.timestamp,
								type: 'message'
							}
						]);
					}

					if (data.type === 'SYSTEM') {
						setMessages((prev) => [
							...prev,
							{
								id: Math.random().toString(),
								username: 'system',
								text: data.text,
								timestamp: data.timestamp,
								type: 'system'
							}
						]);
					}

					if (data.type === 'USER_LIST') {
						setOnlineUsers(data.users);
					}
				} catch (e) {
					console.error('Socket parse error', e);
				}
			};
		};

		connect();
		return () => socketRef.current?.close();
	}, []);

	const send = (payload: object) => {
		if (socketRef.current?.readyState === WebSocket.OPEN) {
			socketRef.current.send(JSON.stringify(payload));
		}
	};

	const login = (username: string, password: string) => {
		setAuthStatus('loading');
		send({ type: 'AUTH', username, password });
	};

	const sendMessage = (username: string, text: string) => {
		send({ type: 'MESSAGE', username, text });
	};

	const logout = (username: string) => {
		send({ type: 'LOGOUT', username });
		setAuthStatus('idle');
		setMessages([]);
		setOnlineUsers([]);
	};

	return { connectionStatus, authStatus, messages, onlineUsers, login, sendMessage, logout };
}
