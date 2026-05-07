import { useEffect, useRef, useState } from 'react';
import { Message } from '../types';

interface Props {
	username: string;
	messages: Message[];
	onlineUsers: string[];
	onSendMessage: (text: string) => void;
	onLogout: () => void;
}

export function PanelChat({ username, messages, onlineUsers, onSendMessage, onLogout }: Props) {
	const [input, setInput] = useState('');
	const bottomRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
	}, [messages]);

	const handleSend = () => {
		if (!input.trim()) return;
		onSendMessage(input.trim());
		setInput('');
	};

	return (
		<div className="flex h-[500px]">
			<div className="flex-1 flex flex-col">
				<div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
					{messages.map((msg) => (
						<div key={msg.id}>
							{msg.type === 'system' ? (
								<p className="text-neutral-400 font-mono text-xs uppercase text-center py-1">
									— {msg.text} —
								</p>
							) : (
								<div
									className={`flex gap-3 ${msg.username === username ? 'flex-row-reverse' : 'flex-row'}`}
								>
									<div
										className={`max-w-[70%] ${msg.username === username ? 'items-end' : 'items-start'} flex flex-col gap-1`}
									>
										<span className="font-head text-xs uppercase text-neutral-500">
											{msg.username === username ? 'you' : msg.username}
											<span className="ml-2 font-mono text-[10px]">{msg.timestamp}</span>
										</span>
										<div
											className={`border-4 border-black px-4 py-2 shadow-[4px_4px_0px_0px_#000] ${msg.username === username ? 'bg-[#ffc900]' : 'bg-white'}`}
										>
											<p className="font-mono font-bold text-sm">{msg.text}</p>
										</div>
									</div>
								</div>
							)}
						</div>
					))}
					<div ref={bottomRef} />
				</div>

				<div className="border-t-4 border-black p-4 flex gap-3 bg-[#f4f4f0]">
					<input
						type="text"
						value={input}
						onChange={(e) => setInput(e.target.value)}
						onKeyDown={(e) => e.key === 'Enter' && handleSend()}
						placeholder="Type a message..."
						className="flex-1 bg-white border-4 border-black px-4 py-3 font-mono font-bold text-sm focus:outline-none shadow-[4px_4px_0px_0px_#000] focus:shadow-none focus:translate-x-1 focus:translate-y-1 transition-all placeholder:text-neutral-300"
						autoFocus
					/>
					<button
						onClick={handleSend}
						disabled={!input.trim()}
						className="bg-black text-white border-4 border-black px-6 py-3 font-head uppercase hover:bg-neutral-800 transition-all shadow-[4px_4px_0px_0px_#555] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-40 cursor-pointer"
					>
						Send
					</button>
				</div>
			</div>

			<div className="w-48 border-l-4 border-black flex flex-col bg-[#f4f4f0]">
				<div className="p-3 border-b-4 border-black bg-black">
					<span className="font-head text-xs text-white uppercase tracking-widest">
						Online — {onlineUsers.length}
					</span>
				</div>
				<div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
					{onlineUsers.map((user) => (
						<div
							key={user}
							className="flex items-center gap-2"
						>
							<div
								className={`w-2 h-2 border-2 border-black ${user === username ? 'bg-[#ffc900]' : 'bg-[#23a094]'}`}
							/>
							<span className="font-mono text-xs font-bold uppercase truncate">
								{user === username ? `${user} (you)` : user}
							</span>
						</div>
					))}
				</div>
				<div className="p-3 border-t-4 border-black">
					<button
						onClick={onLogout}
						className="w-full bg-white border-4 border-black px-3 py-2 font-head text-xs uppercase hover:bg-black hover:text-white transition-all shadow-[4px_4px_0px_0px_#000] active:translate-x-1 active:translate-y-1 active:shadow-none cursor-pointer"
					>
						Logout
					</button>
				</div>
			</div>
		</div>
	);
}
