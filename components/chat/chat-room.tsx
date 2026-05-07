'use client';

import { useTcpSocket } from './hooks/use-tcp-socket';
import { PanelLogin } from './panels/panel-login';
import { PanelChat } from './panels/panel-chat';
import { useState } from 'react';

export function ChatRoom() {
	const { connectionStatus, authStatus, messages, onlineUsers, login, sendMessage, logout } = useTcpSocket();

	const [username, setUsername] = useState('');

	const handleLogin = (u: string, p: string) => {
		setUsername(u);
		login(u, p);
	};

	const getStatusStyle = () => {
		if (connectionStatus === 'connected') return 'bg-[#23a094]';
		if (connectionStatus === 'connecting') return 'bg-[#ffc900] text-black';
		return 'bg-red-600';
	};

	const getStatusLabel = () => {
		if (connectionStatus === 'connected') return 'TCP: CONNECTED';
		if (connectionStatus === 'connecting') return 'TCP: CONNECTING...';
		return 'TCP: OFFLINE';
	};

	return (
		<div className="w-full max-w-4xl mx-auto my-12 relative">
			<div className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_#000] flex flex-col overflow-hidden">
				<div className="bg-black text-white px-4 py-3 flex justify-between items-center border-b-4 border-black">
					<div className="flex gap-2">
						<div className="w-3 h-3 rounded-full bg-[#ff4b4b] border-2 border-white" />
						<div className="w-3 h-3 rounded-full bg-[#ffc900] border-2 border-white" />
						<div className="w-3 h-3 rounded-full bg-[#23a094] border-2 border-white" />
					</div>
					<span className="font-head text-xs uppercase tracking-[0.2em]">Terminal-Chat-System.v1</span>
					<div className={`px-2 py-0.5 text-[10px] font-bold border-2 border-white ${getStatusStyle()}`}>
						{getStatusLabel()}
					</div>
				</div>

				<div className="flex border-b-4 border-black font-bold uppercase text-sm">
					<div className="flex-1 p-3 bg-[#ffc900] border-r-4 border-black text-center">
						Online: {onlineUsers.length}
					</div>
					<div className="flex-1 p-3 bg-white border-r-4 border-black text-center">
						Messages: {messages.filter((m) => m.type === 'message').length}
					</div>
					<div className="flex-1 p-3 bg-white text-center truncate">
						{authStatus === 'authenticated' ? `▶ ${username}` : '— —'}
					</div>
				</div>

				<div className="relative">
					{authStatus !== 'authenticated' && (
						<PanelLogin
							connectionStatus={connectionStatus}
							authStatus={authStatus}
							onLogin={handleLogin}
						/>
					)}
					<PanelChat
						username={username}
						messages={messages}
						onlineUsers={onlineUsers}
						onSendMessage={(text) => sendMessage(username, text)}
						onLogout={() => logout(username)}
					/>
				</div>

				<div className="px-6 py-3 bg-[#f4f4f0] border-t-4 border-black flex justify-between items-center">
					<div className="flex flex-col gap-1">
						<span className="text-[10px] font-bold text-neutral-500 uppercase">
							Protocol: TCP via WS Relay
						</span>
						<span className="text-[10px] font-bold text-neutral-500 uppercase">
							Status: {authStatus === 'authenticated' ? 'In Room' : 'Unauthenticated'}
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}
