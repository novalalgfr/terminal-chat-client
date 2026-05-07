import { AuthStatus, ConnectionStatus } from '../types';
import { useState } from 'react';

interface Props {
	connectionStatus: ConnectionStatus;
	authStatus: AuthStatus;
	onLogin: (username: string, password: string) => void;
}

export function PanelLogin({ connectionStatus, authStatus, onLogin }: Props) {
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');

	const handleSubmit = () => {
		if (!username.trim() || !password.trim()) return;
		if (connectionStatus !== 'connected') return;
		onLogin(username.trim(), password.trim());
	};

	return (
		<div className="absolute inset-0 z-50 bg-black/85 flex flex-col items-center justify-center p-6 text-center gap-6">
			<h2 className="font-head text-5xl text-white uppercase border-4 border-[#ffc900] px-6 py-2 shadow-[8px_8px_0px_0px_#ffc900]">
				Terminal Chat
			</h2>
			<p className="text-neutral-300 font-bold text-sm uppercase tracking-widest">
				Authenticate to enter the chat room
			</p>

			<div className="flex flex-col gap-3 w-full max-w-xs">
				<div className="flex flex-col gap-1">
					<label className="font-head text-xs text-[#ffc900] uppercase tracking-widest text-left">
						Username:
					</label>
					<input
						type="text"
						value={username}
						onChange={(e) => setUsername(e.target.value)}
						onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
						placeholder="e.g. ghost_operator"
						className="bg-white border-4 border-white px-4 py-3 font-mono font-bold text-lg focus:outline-none shadow-[4px_4px_0px_0px_#ffc900] placeholder:text-neutral-300"
						autoFocus
					/>
				</div>
				<div className="flex flex-col gap-1">
					<label className="font-head text-xs text-[#ffc900] uppercase tracking-widest text-left">
						Password:
					</label>
					<input
						type="password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
						placeholder="••••••••"
						className="bg-white border-4 border-white px-4 py-3 font-mono font-bold text-lg focus:outline-none shadow-[4px_4px_0px_0px_#ffc900] placeholder:text-neutral-300"
					/>
				</div>
			</div>

			{authStatus === 'failed' && (
				<p className="text-red-400 font-mono text-xs uppercase animate-pulse">
					❌ Invalid username or password
				</p>
			)}

			{connectionStatus !== 'connected' && (
				<p className="text-[#ffc900] font-mono text-xs uppercase animate-pulse">
					{connectionStatus === 'connecting' ? '⏳ Connecting to server...' : '❌ Server offline'}
				</p>
			)}

			<button
				onClick={handleSubmit}
				disabled={
					connectionStatus !== 'connected' || authStatus === 'loading' || !username.trim() || !password.trim()
				}
				className="bg-[#ffc900] border-4 border-black px-10 py-3 font-head uppercase text-black hover:bg-yellow-400 transition-all shadow-[6px_6px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
			>
				{authStatus === 'loading' ? '⏳ Authenticating...' : '▶ Enter Room'}
			</button>
		</div>
	);
}
