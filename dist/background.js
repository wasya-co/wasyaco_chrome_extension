var CHAT_WS_URL = "ws://127.0.0.1:3001";

async function openSidePanel(tab) {
	if (!tab?.windowId) {
		const [activeTab] = await chrome.tabs.query({ active: true, currentWindow: true });
		tab = activeTab;
	}
	if (!tab?.windowId) return;

	await chrome.sidePanel.open({ windowId: tab.windowId });
}

chrome.action.onClicked.addListener((tab) => {
	openSidePanel(tab).catch((error) => console.error(error));
});

chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
	if (!request || request.type !== "CHAT_SEND" || typeof request.text !== "string") {
		return;
	}
	var text = request.text;
	var ws = new WebSocket(CHAT_WS_URL);
	var finished = false;
	function done(payload) {
		if (finished) return;
		finished = true;
		sendResponse(payload);
		try {
			ws.close();
		} catch (e) {}
	}
	ws.onopen = function () {
		try {
			ws.send(text);
			done({ ok: true });
		} catch (e) {
			done({ ok: false, error: String(e && e.message ? e.message : e) });
		}
	};
	ws.onerror = function () {
		done({ ok: false, error: "WebSocket connection failed" });
	};
	return true;
});
